## コマンド

### アカウントとリージョン

`.env`を作成

```
CDK_ACCOUNT=1234567890
CDK_REGION=ap-northeast-1
```

### デプロイ

```
npm run deploy --stage=dev
```

↓

TS内で次のように取得出来る

```
process.env.npm_config_stage
```

## ローカルでLambdaを動かしたい

### Lambdaのみ

テンプレート作成・TS→JS

```
npx cdk synth
```

TodoHandlerは関数コンストラクタに付けた名前

```
sam local invoke \
  -t cdk.out/CdkTodoAppStack.template.json \
  TodoHandler
```

### API Gateway

```
sam local start-api \
  -t cdk.out/CdkTodoAppStack.template.json \
  --host 127.0.0.1 \
  --port 3000
```