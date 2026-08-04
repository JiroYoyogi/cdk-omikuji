import { Construct } from 'constructs';
import { EnvStage } from '#lib/environment';
import { UserPool, IUserPool, IUserPoolClient } from "aws-cdk-lib/aws-cognito";

interface ConstructProps {
  envName: EnvStage
}

export class AuthenticationConstruct extends Construct {

  public readonly userPool: IUserPool;
  public readonly userPoolClient: IUserPoolClient;

  constructor(scope: Construct, id: string, props: ConstructProps) {
    super(scope, id);

    const envName = props.envName ?? "dev";

    this.userPool = new UserPool(this, "UserPool", {
      // userPoolName: `hello-${envName}`,
      signInAliases: {
        email: true,
      },
      selfSignUpEnabled: true,
    });

    // アプリケションクライアント作成
    this.userPoolClient = this.userPool.addClient("UserPoolClient", {
      // userPoolClientName: `hello-react-${envName}`,
      generateSecret: false,
      authFlows: {
        userSrp: true,
      }
    });

  }
}
