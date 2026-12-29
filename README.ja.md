# GenMagic Plugin・MCP・動画生成AI API クイックスタート（日本語）

1つのOpenAI互換APIキーとプリペイド残高で、**Veo 3.1・Seedance 2.6・Wan 3.0・Muse Video 2・Kling 4.5・Nano Banana 3・Lyria 4** などの最新モデルを **月額不要・秒単位従量課金** で実行できます。

- 日本語のリアルタイム秒単価一覧: https://genmagic.co/ja/video-api-pricing?utm_source=github&utm_medium=readme&utm_campaign=ja-tw-dev-2027
- 無料APIキー取得（$0.50 テスト枠・カード不要）: https://genmagic.co/get-api-key?utm_source=github&utm_medium=readme&utm_campaign=ja-tw-dev-2027
- 日本語トップ（動画・画像・音楽・音声）: https://genmagic.co/ja?utm_source=github&utm_medium=readme&utm_campaign=ja-tw-dev-2027

## OpenAI SDK からの呼び出し

```ts
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.GENMAGIC_API_KEY,
  baseURL: "https://genmagic.co/api/v1",
});

const job = await client.videos.createAndPoll({
  model: "google/veo-3.1-lite",
  prompt: "Rainy Tokyo street at night, slow dolly forward, 35mm cinema",
  seconds: "6",
});
```

## Remotion・バッチ動画生成（`remotion-genmagic` v1.1.0）

```bash
npm install remotion-genmagic
npx remotion-genmagic quote google/veo-3.1-lite 6 3
```

## Claude Code / Cursor 向けリモートMCP

```json
{
  "mcpServers": {
    "genmagic": {
      "url": "https://genmagic.co/api/mcp"
    }
  }
}
```

## 料金・お支払い（日本円JPY・チーム共有対応）

- 最小 **$5** の都度チャージ（有効期限なし）から開始可能
- Stripe Checkout経由で **日本円（JPY）・クレジットカード・Apple Pay** に対応、法人インボイス・領収書を自動発行
- 1つのチャージ残高を **最大25名の無料チームシート** へ共有可能
- 失敗したレンダリングは **$0**（自動返還）
