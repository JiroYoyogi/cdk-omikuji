import { Construct } from 'constructs';
import { IBucket } from 'aws-cdk-lib/aws-s3';
import { RestApi } from 'aws-cdk-lib/aws-apigateway';
import {
  AllowedMethods,
  CachePolicy,
  Distribution,
  OriginRequestPolicy,
  ViewerProtocolPolicy,
} from 'aws-cdk-lib/aws-cloudfront';
import {
  RestApiOrigin,
  S3BucketOrigin,
} from 'aws-cdk-lib/aws-cloudfront-origins';

interface AppDistributionConstructProps {
  bucket: IBucket;
  api: RestApi;
}


export class AppDistributionConstruct extends Construct {
  public readonly distribution: Distribution;

  constructor(
    scope: Construct,
    id: string,
    props: AppDistributionConstructProps,
  ) {
    super(scope, id);

    // OACで署名されたリクエストのみ許可
    // CFにリクエストがある度にSigV4署名 → S3で署名検証
    const bucketOrigin = S3BucketOrigin.withOriginAccessControl(props.bucket);
    const apiOrigin = new RestApiOrigin(props.api);

    this.distribution = new Distribution(this, "Resource", {
      defaultRootObject: "index.html",
      defaultBehavior: {
        origin: bucketOrigin,
        viewerProtocolPolicy: ViewerProtocolPolicy.REDIRECT_TO_HTTPS
      },

      additionalBehaviors: {
        "api/*": {
          origin: apiOrigin,
          viewerProtocolPolicy: ViewerProtocolPolicy.REDIRECT_TO_HTTPS,
          allowedMethods: AllowedMethods.ALLOW_ALL,
          cachePolicy: CachePolicy.CACHING_DISABLED,
          // なぜHOSTヘッダーを削除するのか？
          // ブラウザからCFへのリクエストに付くCF宛という情報がそのままAPIGWに行くとホスト不一致
          originRequestPolicy: OriginRequestPolicy.ALL_VIEWER_EXCEPT_HOST_HEADER,
        }
      }

    });

  }

}