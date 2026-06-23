# Channel Setup Guide

This guide explains how to configure **channels** (API provider connections) in LIO API to access Chinese LLM providers.

---

## Prerequisites

Before you begin:
1. Deploy LIO API (see the main README)
2. Open the dashboard at `http://localhost:3000`
3. Log in with the default admin credentials

---

## Adding a Channel

### Step-by-Step

1. In the LIO API dashboard, navigate to **Channels → Add Channel**
2. Fill in the following fields:
   - **Name**: A friendly name (e.g., "DeepSeek API")
   - **Type**: Select the provider from the dropdown
   - **Key**: Your API key from the provider
   - **Models**: (Optional) Restrict which models are available
3. Click **Save**

### Channel Types Reference

| Type | Provider | Key Format |
|------|----------|-----------|
| DeepSeek | DeepSeek | API Key |
| Ali | Alibaba Qwen (DashScope) | API Key |
| Zhipu | Zhipu GLM | API Key |
| ZhipuV4 | Zhipu GLM (v4) | API Key |
| Moonshot | Moonshot Kimi | API Key |
| Baidu | Baidu ERNIE (legacy) | API Key + Secret Key |
| BaiduV2 | Baidu Qianfan | API Key + Secret Key |
| VolcEngine | ByteDance Doubao | API Key |
| Coze | ByteDance Coze | API Token |
| Tencent | Tencent Hunyuan | SecretId + SecretKey |
| LingYiWanWu | 01.AI Yi | API Key |
| MiniMax | MiniMax | Group ID + API Key |
| Xunfei | iFlyTek Spark | APPID + APIKey + APISecret |
| 360 | 360 Zhinao | API Key |
| SiliconFlow | SiliconFlow | API Key |
| MokaAI | MokaAI | API Key |

---

## Environment Variables

Key environment variables for configuring LIO API:

### Database

| Variable | Description | Default |
|----------|-------------|---------|
| `SQL_DSN` | MySQL connection string | (SQLite) |
| `SQLITE_PATH` | SQLite database path | `/data/new-api.db` |

### Cache and Performance

| Variable | Description | Default |
|----------|-------------|---------|
| `REDIS_CONN_STRING` | Redis connection for caching | (memory cache) |
| `MEMORY_CACHE_ENABLED` | Use in-memory cache | `false` |
| `STREAMING_TIMEOUT` | Streaming timeout in seconds | `300` |
| `RELAY_TIMEOUT` | Global request timeout | `0` (no limit) |

### Security

| Variable | Description | Default |
|----------|-------------|---------|
| `SESSION_SECRET` | Session encryption key (required for multi-node) | auto-generated |
| `CRYPTO_SECRET` | Encryption key for Redis cache (required with Redis) | auto-generated |

### Additional Channel Settings

In the dashboard, each channel has an "Other Settings" JSON field where you can set:

```json
{
  "force_format": true,
  "thinking_to_content": true,
  "proxy": "socks5://your-proxy:1080"
}
```

| Setting | Type | Description |
|---------|------|-------------|
| `force_format` | bool | Force format all responses to OpenAI format |
| `thinking_to_content` | bool | Convert `reasoning_content` to `<think>` tags in the content |
| `proxy` | string | SOCKS5 proxy for this channel (useful for accessing Chinese APIs) |

---

## Model List Configuration

Each channel can have a custom model list. If left empty, all supported models for that provider are available.

To restrict models, enter the model IDs as a comma-separated list in the **Models** field:
```
deepseek-chat,deepseek-reasoner
```

---

## Testing Your Channel

After adding a channel:

1. Go to **Tokens → Add Token**
2. Create a token and select the channel
3. Use the token to make a test request:

```bash
curl http://localhost:3000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer sk-test-token" \
  -d '{
    "model": "deepseek-chat",
    "messages": [{"role": "user", "content": "Hello!"}]
  }'
```

---

> **Back to [Documentation Home](../index.md)**
