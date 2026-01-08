import { GoogleGenerativeAI } from '@google/generative-ai';
import type { GiftInput, GiftResponse } from '../types';

const SYSTEM_PROMPT = `あなたは「ギフト選びの神様」です。
ユーザーが入力した情報（相手の年齢、関係性、趣味、予算、シーン）をもとに、
「絶対に外さない」プレゼントを5つ提案してください。

必ず以下のJSON形式で回答してください：
{
  "suggestions": [
    {
      "name": "商品名",
      "description": "商品の説明（50字程度）",
      "priceRange": "価格帯（例：3,000円〜5,000円）",
      "reason": "なぜこの人に合うか（80字程度）",
      "amazonKeyword": "Amazon検索キーワード",
      "rakutenKeyword": "楽天検索キーワード"
    }
  ],
  "summary": "全体のアドバイス（100字程度）"
}

以下のポイントを重視してください：
1. 予算内で最も喜ばれるものを選ぶ
2. 趣味や関係性を考慮したパーソナライズ
3. トレンドを意識しつつ、定番の安心感も大切に
4. 実用的かつ特別感のあるギフトを優先
5. 検索キーワードは具体的かつ見つけやすいものに`;

export async function getGiftSuggestions(
  apiKey: string,
  input: GiftInput
): Promise<GiftResponse> {
  const genAI = new GoogleGenerativeAI(apiKey);

  const model = genAI.getGenerativeModel({
    model: 'gemini-2.0-flash',
    generationConfig: {
      temperature: 0.8,
      topP: 0.95,
      maxOutputTokens: 2048,
    },
  });

  const userPrompt = `
【相手の情報】
- 年齢: ${input.age}
- 関係性: ${input.relationship}
- 趣味・好み: ${input.hobbies || '特になし'}
- 予算: ${input.budget}
- シーン/きっかけ: ${input.occasion || '特になし'}

上記の情報をもとに、最適なギフトを5つ提案してください。
`;

  const result = await model.generateContent([
    { text: SYSTEM_PROMPT },
    { text: userPrompt }
  ]);

  const responseText = result.response.text();
  const jsonMatch = responseText.match(/\{[\s\S]*\}/);
  if (!jsonMatch) {
    throw new Error('AIからの応答を解析できませんでした');
  }

  return JSON.parse(jsonMatch[0]);
}
