#!/usr/bin/env node
import 'source-map-support/register';
import * as cdk from 'aws-cdk-lib';
import { PosNetworkStack } from '../lib/stacks/network.stack';
import { PosDataStack } from '../lib/stacks/data.stack';
import { PosBackendStack } from '../lib/stacks/backend.stack';
import { PosFrontendStack } from '../lib/stacks/frontend.stack';

const app = new cdk.App();

const env = {
  account: process.env['AWS_ACCOUNT_ID'] ?? process.env['CDK_DEFAULT_ACCOUNT'],
  region: process.env['AWS_REGION'] ?? process.env['CDK_DEFAULT_REGION'] ?? 'us-east-1',
};

// 1. Red (VPC, Subnets, Security Groups)
const networkStack = new PosNetworkStack(app, 'PosNetworkStack', { env });

// 2. Datos (RDS PostgreSQL)
const dataStack = new PosDataStack(app, 'PosDataStack', {
  env,
  vpc: networkStack.vpc,
  dbSecurityGroup: networkStack.dbSecurityGroup,
});
dataStack.addDependency(networkStack);

// 3. Backend (EC2 NestJS API)
const backendStack = new PosBackendStack(app, 'PosBackendStack', {
  env,
  vpc: networkStack.vpc,
  apiSecurityGroup: networkStack.apiSecurityGroup,
  dbEndpoint: dataStack.dbEndpoint,
  dbSecret: dataStack.dbSecret,
});
backendStack.addDependency(dataStack);

// 4. Frontend (EC2 / S3+CloudFront por vertical)
new PosFrontendStack(app, 'PosFrontendStack', {
  env,
  vpc: networkStack.vpc,
  webSecurityGroup: networkStack.webSecurityGroup,
});

app.synth();
