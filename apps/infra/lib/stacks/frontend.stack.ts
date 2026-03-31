import * as cdk from 'aws-cdk-lib';
import * as ec2 from 'aws-cdk-lib/aws-ec2';
import * as iam from 'aws-cdk-lib/aws-iam';
import { Construct } from 'constructs';

interface PosFrontendStackProps extends cdk.StackProps {
  vpc: ec2.Vpc;
  webSecurityGroup: ec2.SecurityGroup;
}

/**
 * Stack de frontend — despliega una instancia EC2 con Nginx
 * que sirve todos los frontends Angular por vertical en diferentes puertos.
 *
 * Arquitectura de ports:
 *  :4201 → pos-farmacia
 *  :4202 → pos-abarrotes
 *  :4203 → pos-ferreteria
 *  :4204 → pos-comida
 *  :4205 → pos-ropa
 *  :4206 → pos-zapatos
 *
 * En producción se recomienda usar S3 + CloudFront por vertical.
 */
export class PosFrontendStack extends cdk.Stack {
  constructor(scope: Construct, id: string, props: PosFrontendStackProps) {
    super(scope, id, props);

    const role = new iam.Role(this, 'WebInstanceRole', {
      assumedBy: new iam.ServicePrincipal('ec2.amazonaws.com'),
      managedPolicies: [
        iam.ManagedPolicy.fromAwsManagedPolicyName('AmazonSSMManagedInstanceCore'),
      ],
    });

    // Agregar puertos de cada vertical al SG
    const verticalPorts = [4201, 4202, 4203, 4204, 4205, 4206];
    for (const port of verticalPorts) {
      props.webSecurityGroup.addIngressRule(
        ec2.Peer.anyIpv4(),
        ec2.Port.tcp(port),
        `Vertical frontend port ${port}`
      );
    }

    const userData = ec2.UserData.forLinux();
    userData.addCommands(
      '#!/bin/bash',
      'yum update -y',
      'yum install -y nginx',
      'curl -fsSL https://rpm.nodesource.com/setup_20.x | bash -',
      'yum install -y nodejs',
      'npm install -g serve',
      'systemctl enable nginx',
      'systemctl start nginx',
      'echo "Frontend EC2 listo para deployment"'
    );

    const webInstance = new ec2.Instance(this, 'WebInstance', {
      vpc: props.vpc,
      vpcSubnets: { subnetType: ec2.SubnetType.PUBLIC },
      instanceType: new ec2.InstanceType('t3.medium'),
      machineImage: ec2.MachineImage.latestAmazonLinux2023(),
      securityGroup: props.webSecurityGroup,
      role,
      userData,
    });

    new cdk.CfnOutput(this, 'WebPublicIp', {
      value: webInstance.instancePublicIp,
    });
  }
}
