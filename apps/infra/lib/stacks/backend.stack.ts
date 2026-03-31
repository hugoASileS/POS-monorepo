import * as cdk from 'aws-cdk-lib';
import * as ec2 from 'aws-cdk-lib/aws-ec2';
import * as iam from 'aws-cdk-lib/aws-iam';
import * as secretsmanager from 'aws-cdk-lib/aws-secretsmanager';
import { Construct } from 'constructs';

interface PosBackendStackProps extends cdk.StackProps {
  vpc: ec2.Vpc;
  apiSecurityGroup: ec2.SecurityGroup;
  dbEndpoint: string;
  dbSecret: secretsmanager.Secret;
}

export class PosBackendStack extends cdk.Stack {
  public readonly apiPublicIp: string;

  constructor(scope: Construct, id: string, props: PosBackendStackProps) {
    super(scope, id, props);

    // IAM role para la instancia EC2
    const role = new iam.Role(this, 'ApiInstanceRole', {
      assumedBy: new iam.ServicePrincipal('ec2.amazonaws.com'),
      managedPolicies: [
        iam.ManagedPolicy.fromAwsManagedPolicyName(
          'AmazonSSMManagedInstanceCore'
        ),
      ],
    });

    // Permitir leer el secret de BD
    props.dbSecret.grantRead(role);

    // User data — instala Node.js, PM2 y despliega la API
    const userData = ec2.UserData.forLinux();
    userData.addCommands(
      '#!/bin/bash',
      'yum update -y',
      'curl -fsSL https://rpm.nodesource.com/setup_20.x | bash -',
      'yum install -y nodejs git',
      'npm install -g pm2',
      // Variables de entorno desde Secrets Manager
      `DB_HOST="${props.dbEndpoint}"`,
      'export NODE_ENV=production',
      // El código se despliega vía CI/CD o AWS CodeDeploy
      'mkdir -p /opt/pos-api',
      'echo "Backend listo para deployment"'
    );

    // EC2 para el backend
    const apiInstance = new ec2.Instance(this, 'ApiInstance', {
      vpc: props.vpc,
      vpcSubnets: { subnetType: ec2.SubnetType.PUBLIC },
      instanceType: new ec2.InstanceType(
        this.node.tryGetContext('instanceType') ?? 't3.medium'
      ),
      machineImage: ec2.MachineImage.latestAmazonLinux2023(),
      securityGroup: props.apiSecurityGroup,
      role,
      userData,
      blockDevices: [
        {
          deviceName: '/dev/xvda',
          volume: ec2.BlockDeviceVolume.ebs(30, { encrypted: true }),
        },
      ],
    });

    this.apiPublicIp = apiInstance.instancePublicIp;

    new cdk.CfnOutput(this, 'ApiPublicIp', {
      value: this.apiPublicIp,
      exportName: 'PosApiPublicIp',
    });
    new cdk.CfnOutput(this, 'ApiUrl', {
      value: `http://${this.apiPublicIp}:3000/api`,
      description: 'URL del API REST (configurar DNS/HTTPS en producción)',
    });
  }
}
