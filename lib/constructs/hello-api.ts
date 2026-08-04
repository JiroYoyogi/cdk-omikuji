import * as path from 'node:path';
import { Construct } from 'constructs';
import { EnvStage } from '#lib/environment';
import { NodejsFunction } from 'aws-cdk-lib/aws-lambda-nodejs';
import { Runtime, IFunction } from 'aws-cdk-lib/aws-lambda';
import {
  AuthorizationType,
  CognitoUserPoolsAuthorizer,
  LambdaIntegration,
  RestApi,
  Cors,
  EndpointType
} from 'aws-cdk-lib/aws-apigateway';
import { IUserPool } from "aws-cdk-lib/aws-cognito";

interface ConstructProps {
  userPool: IUserPool,
  envName: EnvStage
}

export class HelloApiConstruct extends Construct {

  public readonly api: RestApi;
  public readonly function: IFunction;

  constructor(scope: Construct, id: string, props: ConstructProps) {
    super(scope, id);

    const envName = props?.envName ?? "dev";

    this.function = new NodejsFunction(this, "Handler", {
      runtime: Runtime.NODEJS_24_X,
      handler: "handler",
      entry: path.join(__dirname, '../../lambda/app.ts'),
      // functionName: `hello-${envName}`
    });

    // API Gateway Cognito Authorizer
    const authorizer = new CognitoUserPoolsAuthorizer(
      this,
      'CognitoAuthorizer',
      {
        cognitoUserPools: [props.userPool],
      },
    );

    // API Gateway
    this.api = new RestApi(this, "RestApi", {
      // restApiName: `hello-${envName}`,
      //　REST APIだとデフォルトは Edge Optimized 内部的に CloudFront を持つ
      endpointTypes: [EndpointType.REGIONAL], 
      deployOptions: {
        stageName: envName
      },
      defaultMethodOptions: {
        authorizationType: AuthorizationType.COGNITO,
        authorizer,
      },
      defaultCorsPreflightOptions: {
        allowOrigins: Cors.ALL_ORIGINS,
        allowMethods: [ "GET", "OPTIONS" ],
        allowHeaders: ["Content-Type", "Authorization"]
      }
    });

    const integration = new LambdaIntegration(this.function);
    
    const apiResource = this.api.root.addResource('api');
    const messagesResource = apiResource.addResource('messages');
    messagesResource.addMethod('GET', integration);

  }
}
