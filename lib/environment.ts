// 環境設定モジュール
import * as cdk from 'aws-cdk-lib/core';

const ENV_STAGES = ["dev", "stg", "prod"] as const;

export type EnvStage = (typeof ENV_STAGES)[number];

interface AppConfig {
  envName: EnvStage;
}

export interface TodoAppStackProps extends cdk.StackProps {
  config: AppConfig;
}

export function getEnvStage(value: unknown): EnvStage {
  if (typeof value !== "string") return "dev";
  if (!ENV_STAGES.includes(value as EnvStage)) return "dev";

  return value as EnvStage;
}
