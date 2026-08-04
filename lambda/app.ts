import type {
  APIGatewayProxyEvent,
  APIGatewayProxyResult,
} from 'aws-lambda';

import random from 'random';

const FORTUNES = [
  '大吉',
  '中吉',
  '小吉',
  '吉',
  '末吉',
  '凶',
] as const;

export async function handler (
  event: APIGatewayProxyEvent
): Promise<APIGatewayProxyResult> {

  // ↓ だと "大吉" | "中吉" | "小吉" | "吉" | "末吉" | "凶" | undefined
  // const fortune = random.choice([...FORTUNES]);
  // ↓ undefined は削除したい
  const fortune = random.choice([...FORTUNES]) ?? FORTUNES[0];

  return {
    statusCode: 200,
    headers: {
      'Access-Control-Allow-Origin': '*',
    },
    body: JSON.stringify({
      fortune,
      message: 'Hello from Lambda!!',
      path: event.path,
    }),
  };
}