import * as cdk from 'aws-cdk-lib';
import * as ec2 from 'aws-cdk-lib/aws-ec2';
import * as rds from 'aws-cdk-lib/aws-rds';
import * as secretsmanager from 'aws-cdk-lib/aws-secretsmanager';
import { Construct } from 'constructs';

interface PosDataStackProps extends cdk.StackProps {
  vpc: ec2.Vpc;
  dbSecurityGroup: ec2.SecurityGroup;
}

export class PosDataStack extends cdk.Stack {
  public readonly dbEndpoint: string;
  public readonly dbSecret: secretsmanager.Secret;

  constructor(scope: Construct, id: string, props: PosDataStackProps) {
    super(scope, id, props);

    // Secret para credenciales de BD
    this.dbSecret = new secretsmanager.Secret(this, 'PosDbSecret', {
      secretName: 'pos/db-credentials',
      generateSecretString: {
        secretStringTemplate: JSON.stringify({ username: 'pos_user' }),
        generateStringKey: 'password',
        excludeCharacters: '/@" ',
      },
    });

    // RDS PostgreSQL (MVP: instancia única)
    const dbInstance = new rds.DatabaseInstance(this, 'PosDb', {
      engine: rds.DatabaseInstanceEngine.postgres({
        version: rds.PostgresEngineVersion.VER_16,
      }),
      instanceType: ec2.InstanceType.of(
        ec2.InstanceClass.T3,
        ec2.InstanceSize.MEDIUM
      ),
      vpc: props.vpc,
      vpcSubnets: { subnetType: ec2.SubnetType.PRIVATE_ISOLATED },
      securityGroups: [props.dbSecurityGroup],
      databaseName: 'pos_db',
      credentials: rds.Credentials.fromSecret(this.dbSecret),
      multiAz: false, // Activar en producción real
      allocatedStorage: 20,
      maxAllocatedStorage: 100,
      storageEncrypted: true,
      deletionProtection: true,
      backupRetention: cdk.Duration.days(7),
      removalPolicy: cdk.RemovalPolicy.SNAPSHOT,
    });

    this.dbEndpoint = dbInstance.instanceEndpoint.hostname;

    // Outputs
    new cdk.CfnOutput(this, 'DbEndpoint', {
      value: this.dbEndpoint,
      exportName: 'PosDbEndpoint',
    });
    new cdk.CfnOutput(this, 'DbSecretArn', {
      value: this.dbSecret.secretArn,
      exportName: 'PosDbSecretArn',
    });
  }
}
