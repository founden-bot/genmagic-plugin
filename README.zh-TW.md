# GenMagic Plugin・MCP・AI 影片生成 API 快速上手（繁體中文）

使用單一 OpenAI 相容 API Key 與預付餘額，免綁月費按秒呼叫 **Veo 3.1、Seedance 2.6、Wan 3.0、Muse Video 2、Kling 4.5、Nano Banana 3、Lyria 4** 等 35+ 款主流影音模型。

- 繁體中文即時每秒價目表: https://genmagic.co/zh-tw/video-api-pricing?utm_source=github&utm_medium=readme&utm_campaign=ja-tw-dev-2027
- 免費取得 API Key（送 $0.50 測試額度，免綁卡）: https://genmagic.co/get-api-key?utm_source=github&utm_medium=readme&utm_campaign=ja-tw-dev-2027
- 繁體中文首頁（影片・圖片・音樂・語音）: https://genmagic.co/zh-tw?utm_source=github&utm_medium=readme&utm_campaign=ja-tw-dev-2027

## 使用 OpenAI SDK 呼叫影片模型

```ts
import OpenAI from "openai";

const client = new OpenAI({
  apiKey: process.env.GENMAGIC_API_KEY,
  baseURL: "https://genmagic.co/api/v1",
});

const job = await client.videos.createAndPoll({
  model: "google/veo-3.1-lite",
  prompt: "Taipei 101 skyline at dusk after rain, slow cinematic aerial dolly",
  seconds: "6",
});
```

## Remotion 與批次影片管線（`remotion-genmagic` v1.1.0）

```bash
npm install remotion-genmagic
npx remotion-genmagic quote google/veo-3.1-lite 6 3
```

## Claude Code / Cursor 遠端 MCP 伺服器

```json
{
  "mcpServers": {
    "genmagic": {
      "url": "https://genmagic.co/api/mcp"
    }
  }
}
```

## 付款方式與團隊共享（支援新台幣 TWD / 港幣 HKD）

- 最低 **$5** 起單次儲值，儲值點數自購買日起 12 個月內有效，無需月費訂閱
- Stripe Checkout 支援 **新台幣（TWD）/ 港幣（HKD）/ 美元（USD）** 信用卡與 Apple Pay，自動寄送可填寫公司抬頭與統編/稅號的發票收據
- 單一餘額免費支援 **最多 25 位團隊成員** 共同使用，生成失敗一律 **$0** 自動退費
