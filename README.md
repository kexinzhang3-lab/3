# 🚀 Daily Signal

> **AI-Powered Daily Intelligence for Curious Minds**  
> 为好奇心而生的 AI 每日智能简报

<div align="center">

![Daily Signal Banner](https://images.unsplash.com/photo-1504711434969-e33886168f5c?w=1200&q=80)

**智能新闻摘要 · 深度内容推荐 · 词汇学习 · 每日挑战**

[![Next.js](https://img.shields.io/badge/Next.js-14-000000?style=for-the-badge&logo=next.js&logoColor=white)](https://nextjs.org/)
[![Vercel KV](https://img.shields.io/badge/Vercel_KV-Redis-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com/kv)
[![LLM](https://img.shields.io/badge/LLM-Powered-10a37f?style=for-the-badge&logo=openai&logoColor=white)](https://openai.com/)
[![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-000000?style=for-the-badge&logo=vercel&logoColor=white)](https://vercel.com)

**[🌐 Live App](https://daily-signal.vercel.app)** &nbsp;|&nbsp; **[📖 English README](README_EN.md)**

</div>

---

## 🎯 What is Daily Signal?

Daily Signal 是一款 **AI 驱动的每日智能简报应用**，为忙碌但充满好奇心的人打造。

每天早上，AI 会自动：

- 📰 **聚合全球科技新闻** — 抓取 RSS 源，精选 2-4 条真正重要的事
- 📚 **推荐深度内容** — 从访谈、长文、播客中挑选值得花时间的内容
- 🔤 **学习英语词汇** — 从今日新闻中提取高频词汇，用故事记忆
- ❓ **每日小挑战** — 用一个有趣的问题，检验你的学习成果

> "不再被信息淹没，而是每天收获真正的洞见。"  
> "Not overwhelmed by information, but gaining real insights every day."

---

## ✨ Core Features 核心功能

| Feature | Description | 说明 |
|---------|-------------|------|
| 📰 **News Signal** | Curated AI news with data points and personal takes | 今日 AI 新闻摘要，有数据有观点 |
| 📚 **Deep Dive** | Curated long-form content (interviews, essays, podcasts) | 深度内容推荐（访谈/长文/播客） |
| 🔤 **Vocab Builder** | 10 words/day from news, with stories and roots | 每日 10 个词，故事+词根助记 |
| ❓ **Daily Teaser** | One fun question to test your knowledge | 每日趣味问答，检验学习成果 |

---

## 🏗️ Architecture 架构

```
┌─────────────────────────────────────────────────────────┐
│                    Daily Signal                          │
├─────────────────────────────────────────────────────────┤
│  Frontend: Next.js 14 + React 18 + Tailwind CSS         │
│  Backend:  Next.js API Routes                           │
│  Database: Vercel KV (Redis)                            │
│  LLM:      OpenAI Compatible API                        │
│  Sources:  RSS Feeds (BBC, Wired, Tech Review, etc.)    │
└─────────────────────────────────────────────────────────┘
```

### Tech Stack 技术栈

| Layer | Technology | 用途 |
|-------|------------|------|
| **Frontend** | Next.js 14, React 18, Tailwind CSS | 移动端优先的单页应用 |
| **State** | localStorage + Vercel KV | 进度追踪 + 内容缓存 |
| **LLM** | OpenAI Compatible API | 生成摘要、深度推荐、词汇、问答 |
| **RSS** | Custom RSS Parser | 自动抓取 10+ 新闻源 |
| **Deployment** | Vercel | 自动部署，一键上线 |

---

## 📊 Data Sources 数据源

### News Sources 新闻源

| Source | Category |
|--------|----------|
| BBC World | General News |
| Al Jazeera | General News |
| Foreign Policy | Geopolitics |
| The Guardian World | General News |
| Wired | Tech |
| The Verge | Tech |
| MIT Technology Review | Tech Deep |
| Marginal Revolution | Economics |
| Works In Progress | Startups |

### Deep Dive Sources 深度内容源

| Source | Type |
|--------|------|
| Lex Fridman Podcast | Podcast |
| Tim Ferriss Podcast | Podcast |
| Econtalk | Podcast |
| 80,000 Hours | Podcast |
| War on the Rocks | Podcast |
| Aeon | Long-form Essays |
| Long Reads | Long-form |

---

## 🚀 Quick Start 快速开始

### Prerequisites 前置条件

- Node.js 18+
- npm 或 pnpm
- Vercel KV (可选，本地测试用内存模式)

### Installation 安装

```bash
# 1. 克隆仓库
git clone https://github.com/kexinzhang3-lab/daily-signal.git
cd daily-signal

# 2. 安装依赖
npm install

# 3. 配置环境变量
cp .env.local.example .env.local
# 编辑 .env.local，填入你的 API keys

# 4. 启动开发服务器
npm run dev
```

### Environment Variables 环境变量

```env
# LLM 配置 (OpenAI 兼容接口)
LLM_BASE_URL=https://api.openai.com/v1
LLM_API_KEY=sk-xxx
LLM_MODEL=gpt-4o

# Vercel KV (可选，本地会用内存模式)
KV_REST_API_URL=https://xxx.kv.vercel-storage.com
KV_REST_API_TOKEN=xxx

# 自动生成密钥 (可选，用于 cron job)
NEXT_PUBLIC_CRON_SECRET=xxx
```

---

## 📁 Project Structure 项目结构

```
daily-signal/
├── app/
│   ├── api/
│   │   ├── generate-daily/     # 生成每日内容
│   │   └── get-today/          # 获取今日内容
│   ├── globals.css             # 全局样式
│   ├── layout.tsx              # 布局
│   └── page.tsx                # 首页
├── components/
│   ├── NewsCard.tsx            # 新闻卡片
│   ├── DeepDiveCard.tsx        # 深度内容卡片
│   ├── VocabCard.tsx           # 词汇卡片
│   ├── TeaserCard.tsx          # 问答卡片
│   └── ProgressBar.tsx         # 进度条
├── lib/
│   ├── llm.ts                  # LLM 调用
│   ├── prompts.ts              # 4 个核心 Prompt
│   ├── rss.ts                  # RSS 解析
│   ├── kv.ts                   # Vercel KV 封装
│   └── hn.ts                   # Hacker News 集成
├── scripts/
└── public/
```

---

## 🎨 Design System 设计系统

| Token | Value | Usage |
|-------|-------|-------|
| `--bg` | `#0a0a0a` | 背景色 |
| `--text` | `#ededed` | 主文字 |
| `--text-dim` | `#888` | 次要文字 |
| `--border` | `#333` | 边框 |
| `--accent` | `#f59e0b` | 强调色 |
| `--success` | `#22c55e` | 完成状态 |
| `--font-heading` | Fredoka One | 标题字体 |
| `--font-body` | Nunito | 正文字体 |

---

## 🔧 How It Works 工作原理

### Daily Generation Pipeline 每日生成流程

```
1. Cron Trigger (每天 8:00 UTC)
           ↓
2. Fetch RSS from 10+ sources
           ↓
3. LLM → Generate News Summary (2-4 items)
           ↓
4. LLM → Curate Deep Dive Content
           ↓
5. LLM → Generate Vocab Stories (10 words)
           ↓
6. LLM → Create Daily Teaser
           ↓
7. Store in Vercel KV (24h TTL)
           ↓
8. Users see fresh content!
```

### User Journey 用户流程

```
Open App
    ↓
Check if today exists in KV
    ↓
[Yes] → Show content immediately
[No] → Show "generating..." → LLM generate → Show
    ↓
User reads News → mark done ✓
User reads Deep Dive → mark done ✓
User learns Vocab → mark done ✓
User answers Teaser → mark done ✓
    ↓
All Done! 🎉 "收工！"
```

---

## 📈 Key Features 关键特性

- ✅ **完全自动化** — 每天自动生成，无需人工干预
- 📱 **移动端优先** — 480px 宽度优化，单手操作
- 🏆 **进度追踪** — localStorage 记录学习进度
- 🔄 **智能缓存** — Vercel KV 存储 24 小时
- 🎯 **个性化提示** — 4 个精心设计的 LLM Prompt
- 🌙 **暗黑模式** — 夜间阅读友好

---

## 🤝 Contributing 贡献

Issues 和 PRs 都欢迎！  
如果你有好的 RSS 源建议，或者想添加新功能， 尽管提！

---

## 📝 License

MIT License — © 2025 Daily Signal

---

<div align="center">

**Built for curious minds. 为好奇心而生。**

**[🌐 Live App](https://daily-signal.vercel.app)**

</div>