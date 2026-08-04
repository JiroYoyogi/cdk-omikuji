#!/usr/bin/env node
import * as cdk from 'aws-cdk-lib/core';
import { CdkTodoAppStack } from '#lib/cdk-todo-app-stack';
import { TodoAppStackProps, getEnvStage } from '#lib/environment';

const envName = getEnvStage(process.env.npm_config_stage)

const account =
  process.env.CDK_ACCOUNT ??
  process.env.CDK_DEFAULT_ACCOUNT;

const region =
  process.env.CDK_REGION ??
  process.env.CDK_DEFAULT_REGION;

if (!account || !region) {
  throw new Error(
    '環境変数 CDK_ACCOUNT と CDK_REGION を設定してください',
  );
}

const devProfile: TodoAppStackProps = {
  env: {
    account,
    region
  },
  config: {
    envName
  }
}

const app = new cdk.App();
new CdkTodoAppStack(app, `CdkHelloStack-${envName}`, devProfile);
