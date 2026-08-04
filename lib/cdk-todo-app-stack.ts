import { Stack, CfnOutput } from 'aws-cdk-lib'
import { Construct } from 'constructs';
import { TodoAppStackProps } from '#lib/environment';

import { HelloApiConstruct } from '#lib/constructs/hello-api';
import { AuthenticationConstruct } from '#lib/constructs/authentication';

import { AppBucketConstruct } from './constructs/app-bucket';
import { AppDistributionConstruct } from '#lib/constructs/distribution';

export class CdkTodoAppStack extends Stack {

  constructor(scope: Construct, id: string, props?: TodoAppStackProps) {
    super(scope, id, props);

    const envName = props?.config.envName ?? "dev";

    const authentication = new AuthenticationConstruct(this, "Authentication", { envName });

    const helloApi = new HelloApiConstruct(this, "HelloApi", {
      userPool: authentication.userPool, envName
    });

    const appBucket = new AppBucketConstruct(this, "Bucket");

    const appDistribution = new AppDistributionConstruct(this, "Distribution", {
      bucket: appBucket.bucket, api: helloApi.api,
    })

    new CfnOutput(this, 'DistributionUrl', {
      value: `https://${appDistribution.distribution.distributionDomainName}`,
    });

    new CfnOutput(this, 'UserPoolId', {
      value: authentication.userPool.userPoolId,
    });

    new CfnOutput(this, 'UserPoolClientId', {
      value: authentication.userPoolClient.userPoolClientId,
    });
  }
}
