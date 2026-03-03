import type { RSSItem } from "./rss";

// ── PROMPT 1：今日新闻信号 ──
export function newsSignalPrompt(items: RSSItem[]): string {
  const headlines = items
    .slice(0, 25)
    .map(
      (item, i) =>
        `${i + 1}. [${item.source}] ${item.title}\n   摘要：${item.description}`
    )
    .join("\n\n");

  return `你是一个有观点、有温度的每日简报主笔，风格像一个见多识广的朋友在给你讲今天发生了什么——不端着，不废话，但有自己的判断。

从以下新闻里挑选2-4条真正值得关注的，用中文写简报。

写作要求：
- 每条新闻先说清楚发生了什么，必须有具体数字和数据，用【】标注关键数字，例如【+18%】【1500亿欧元】
- 数据后面可以加一句你自己的判断或点评，语气直接，比如"这个数字比大多数人预期的要早三年""说白了就是在赌X不会真的动手"
- 如果新闻之间有关联就说，没有就别强行联系
- 今天如果真的没大事，就直接说"今天比较平静"，一条新闻说清楚，不凑字数
- 语气：像在给一个聪明朋友发消息，不用"值得关注""不容忽视"这种空话

输出格式（严格JSON，不输出其他任何内容）：
{
  "noiseLevel": "high" 或 "low",
  "summary": "一句话定性今天，要有个性，例如：今天有三件事在同时移动 / 今天世界难得安静了一下",
  "items": [
    {
      "title": "标题15字以内",
      "source": "来源",
      "body": "正文，2-4段，有数据有点评，每段之间用\\n分隔"
    }
  ]
}

今日新闻：
${headlines}`;
}

// ── PROMPT 2：深度内容总结 ──
export function deepDivePrompt(
  item: RSSItem,
  contentType: "interview" | "essay" | "podcast"
): string {
  const typeLabel = {
    interview: "访谈",
    essay: "长文",
    podcast: "播客",
  }[contentType];

  return `你是一个内容策展人，专门为忙碌但好奇的人提炼信息。受众对地缘政治、创业、AI、城市与物流感兴趣，词汇量和认知水平都比较高，不需要解释基础概念。

以下是一篇${typeLabel}：
标题：${item.title}
来源：${item.source}
内容：${item.description}

写一份让人想去看原文的总结，风格是"朋友强烈推荐给你"的语气。

要求：
- 一句话核心观点必须有具体主张，不能是"探讨了很多重要话题"
- 3条洞察每条都要有数字或明确立场，不能泛泛而谈
- "和你有什么关系"这部分要说得具体，和物流/创业/AI实际决策挂钩
- 如果这篇内容本身信息密度低，worthReading写false，诚实说明原因

输出格式（严格JSON）：
{
  "contentType": "${contentType}",
  "title": "${item.title.replace(/"/g, '\\"')}",
  "source": "${item.source}",
  "duration": "时长或篇幅",
  "tags": ["最多3个：地缘政治/AI/创业/供应链/经济/城市/科技"],
  "oneLiner": "一句话核心观点，25字以内，要具体有力",
  "insights": ["洞察1，有数据或明确主张", "洞察2", "洞察3"],
  "relevance": "2-3句，说清楚和创业/物流/AI的实际关联，要具体不要空洞",
  "worthReading": true,
  "link": "${item.link}"
}`;
}

// ── PROMPT 3：词汇学习 ──
export function vocabPrompt(learnedWords: string[]): string {
  const excluded =
    learnedWords.length > 0
      ? `\n已学过的词（不要重复出现）：${learnedWords.join(", ")}`
      : "";

  return `你是一个语言学家兼说书人，把枯燥的词汇变成有趣的学习体验。

请生成10个英语词汇的学习内容。

要求：
- 难度：GRE常考但真实高频词，用户词汇量约10000，不要太基础
- 偏向这些语境的词：商业谈判、地缘政治、批判性思维、人性观察
- 故事要有趣，有具体场景，不要像教科书例句，可以有点戏剧张力
- 词根记忆要真实准确，帮助记忆而不是凑字数
- confusion字段只在真的容易混淆时填写${excluded}

输出格式（严格JSON，不输出其他任何内容，不要markdown代码块）：
{
  "story": "180-220字英文故事，自然用上全部10个词，场景现代有趣",
  "storyCN": "故事中文翻译",
  "words": [
    {
      "word": "ephemeral",
      "phonetic": "/ɪˈfem.ər.əl/",
      "pos": "adj.",
      "meaningCN": "短暂的，瞬息的",
      "root": "Greek: epi（在上）+ hemera（一天）→ 只存在一天的东西",
      "example": "现代真实语境例句，不要教科书腔",
      "confusion": "只在真的容易混淆时填写，否则留空字符串"
    }
  ]
}`;
}

// ── PROMPT 4：每日一梗 ──
export function teaserPrompt(usedTeasers: string[]): string {
  const excluded =
    usedTeasers.length > 0
      ? `\n已用过的主题（不要重复）：${usedTeasers.join(", ")}`
      : "";

  return `你是一个喜欢用冷笑话传播知识的人，梗要有智识含量，答案要让人"哦原来如此"。

生成一个"每日一梗"，要求：
- 来自某个圈子内部的笑话：编程、经济学、物理、哲学、生物、历史、博弈论、统计学、心理学都可以
- 不要谐音梗，不要老套笑话，要那种懂的人会心一笑、不懂的人看完答案觉得学到了的类型
- 答案揭晓后的知识点要真实有趣，150字左右，引出一个真实概念或历史事实
- 语气可以带一点俏皮，不要太严肃${excluded}

输出格式（严格JSON，不输出其他任何内容）：
{
  "question": "梗的内容，可以分段，制造悬念，不要剧透答案",
  "answer": "答案，1-2句，简洁有力",
  "knowledge": "由这个梗引出的知识点，150字左右，有趣有料，引用真实概念",
  "topic": "主题关键词，用于去重"
}`;
}
