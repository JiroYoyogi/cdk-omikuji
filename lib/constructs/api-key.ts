import { Construct } from 'constructs';
import { EnvStage } from '#lib/environment';
import {
  IRestApi,
  ApiKey,
  UsagePlan
} from 'aws-cdk-lib/aws-apigateway';

interface ConstructProps {
  api: IRestApi;
  envName: EnvStage
}

export class ApiKeyConstruct extends Construct {

  constructor(scope: Construct, id: string, props: ConstructProps) {
    super(scope, id);


    const envName = props.envName ?? "dev";
    const api = props.api;

    // API Gateway
    // this.api = new RestApi(this, "HelloApi", {
    //   restApiName: `hello-${props?.config.envName}`,
    //   deployOptions: {
    //     stageName: props?.config.envName
    //   },
    //   defaultMethodOptions: {
    //     apiKeyRequired: true ⭐️
    //   },
    //   defaultCorsPreflightOptions: {
    //     allowOrigins: Cors.ALL_ORIGINS,
    //     allowMethods: [ "GET", "POST", "OPTIONS" ]
    //   }
    // });

    // API Key
    const plan = new UsagePlan(this, "UsagePlan",{
      name: `hello-plan-${envName}`,
    });

    const key = new ApiKey(this, "ApiKey", {
      apiKeyName: `hello-key-${envName}`
    });

    plan.addApiKey(key);
    plan.addApiStage({
      stage: api.deploymentStage,
    });

  }
}
