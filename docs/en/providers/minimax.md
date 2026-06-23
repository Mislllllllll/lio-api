# MiniMax — Provider Guide

**Website**: [platform.minimaxi.com](https://platform.minimaxi.com)  
**API Base URL**: `https://api.minimax.chat`  
**Channel Type**: MiniMax  
**Status**: Fully supported

---

## Overview

**MiniMax** is a Shanghai-based AI company known for building high-quality foundation models and **voice/video generation** capabilities. Their **MiniMax-M2** series competes strongly in text quality, while their **speech models** (speech-2.5-hd, speech-02) and **Hailuo Video** are considered among the best AI voice and video generation tools available. MiniMax also offers **image generation** models.

**Key Differentiators:**
- Excellent voice synthesis (TTS) models — rivaling ElevenLabs quality
- Hailuo Video for text-to-video generation
- MiniMax-M2.5/M2.7 are strong general-purpose chat models
- Image generation (image-01)
- Multimodal capabilities in a single provider

---

## Supported Models

| Model ID | Type | Description |
|----------|------|-------------|
| `MiniMax-M2.7` | Chat | Latest flagship model |
| `MiniMax-M2.7-highspeed` | Chat | Fast M2.7 variant |
| `MiniMax-M2.5` | Chat | Previous flagship, still excellent |
| `MiniMax-M2.5-highspeed` | Chat | Fast M2.5 variant |
| `MiniMax-M2.1` | Chat | Balanced model |
| `MiniMax-M2` | Chat | Original M2 model |
| `abab6.5-chat` | Chat | Legacy model |
| `abab6.5s-chat` | Chat | Fast legacy model |
| `speech-2.5-hd-preview` | TTS | High-definition voice synthesis |
| `speech-2.5-turbo-preview` | TTS | Fast voice synthesis |
| `speech-02-hd` | TTS | Production HD voice |
| `speech-01-hd` | TTS | Original HD voice |
| `image-01` | Image | Image generation |
| `image-01-live` | Image | Real-time image generation |

---

## Configuration

### 1. Get Your API Key
- Register at [platform.minimaxi.com](https://platform.minimaxi.com)
- Go to API Key management
- Create a new API key
- MiniMax typically requires a **Group ID** and **API Key** pair

### 2. Add Channel in LIO API
- Open the LIO API dashboard
- Go to **Channels → Add Channel**
- Set **Type** to `MiniMax`
- Enter your credentials
- Save

### 3. Create Token and Use

---

## Usage Examples

### Chat

```bash
curl http://localhost:3000/v1/chat/completions \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer sk-your-new-api-token" \
  -d '{
    "model": "MiniMax-M2.5",
    "messages": [
      {"role": "user", "content": "Write a short story about AI."}
    ]
  }'
```

### Text-to-Speech

```bash
curl http://localhost:3000/v1/audio/speech \
  -H "Content-Type: application/json" \
  -H "Authorization: Bearer sk-your-new-api-token" \
  -d '{
    "model": "speech-2.5-hd-preview",
    "input": "Hello! This is a MiniMax voice synthesis demo.",
    "voice": "male-qn-qingse"
  }'
```

---

## Tips

- MiniMax's speech models are excellent for TTS applications — try them as an ElevenLabs alternative
- `MiniMax-M2.5-highspeed` offers great speed for chatbot applications
- The `image-01` model generates good quality images for Asian and global aesthetics
- MiniMax has competitive English and Chinese performance

---

> **Back to [Provider Index](../index.md)**
