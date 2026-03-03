import { NextResponse } from "next/server";
import { chat } from "@/lib/llm";
import {
  fetchRSSItems,
  NEWS_SOURCES,
  DEEP_DIVE_SOURCES,
  type RSSItem,
} from "@/lib/rss";
import {
  newsSignalPrompt,
  deepDivePrompt,
  vocabPrompt,
  teaserPrompt,
} from "@/lib/prompts";
import { kvSet, kvGet } from "@/lib/kv";

export async function GET() {
  const today = new Date().toISOString().split("T")[0];
  const key = `daily:${today}`;

  try {
    console.log("Step 1: fetching RSS...");
    const [newsItems, deepItems] = await Promise.all([
      fetchRSSItems(NEWS_SOURCES),
      fetchRSSItems(DEEP_DIVE_SOURCES),
    ]);
    console.log("RSS done, news:", newsItems.length, "deep:", deepItems.length);

    const USE_MOCK = false; // 临时测试用
    if (USE_MOCK) {
      const mockData = {
        date: today,
        generatedAt: new Date().toISOString(),
        news: {
          noiseLevel: "high" as const,
          summary: "今天有3件值得看的事",
          items: [
            {
              title: "欧盟追加1500亿欧元国防预算",
              source: "Reuters",
              body: "欧盟委员会宣布将国防开支提升至GDP【3.5%】，德国单独追加【€1500亿】专项债。这是冷战结束后欧洲最大规模军事财政重组。",
            },
            {
              title: "美国2月非农新增15.1万，低于预期",
              source: "Bloomberg",
              body: "失业率升至【4.1%】，6月降息概率从【41%】跳升至【58%】，美债收益率下行【8bp】至4.21%。",
            },
            {
              title: "Llama 4发布，开源最强",
              source: "Meta AI",
              body: "Meta发布Llama 4，多模态原生，在MMLU得分【91.3%】，API完全免费开放。",
            },
          ],
        },
        deepDive: {
          contentType: "interview" as const,
          title: "Jensen Huang on the Next Decade of AI",
          source: "Lex Fridman Podcast",
          duration: "3h 12min",
          tags: ["AI", "地缘政治"],
          oneLiner:
            "未来5年AI算力需求将增长100倍，但摩尔定律已死",
          insights: [
            "到2028年一个AI工厂标配将是10万块GPU，耗电约1GW",
            "芯片出口管制只会让中国加速自研，英伟达每年损失约$12-15亿",
            "具身智能的ChatGPT时刻将在3年内到来，已有1000家机器人公司在用Isaac平台",
          ],
          relevance:
            "如果你在做物流方向，仓储自动化和最后一公里机器人的落地比预期快，成本曲线正在急速下降。",
          worthReading: true,
          link: "https://lexfridman.com",
        },
        vocab: {
          story:
            "The geopolitical landscape had grown tumultuous. Even the most sanguine analysts struggled to remain calm. Trade routes once deemed immutable were rerouted overnight. The CEO's sharp acumen and tenacity proved propitious.",
          storyCN:
            "地缘政治格局变得动荡不安。连最乐观的分析师也难以保持冷静。曾被认为不可改变的贸易路线一夜之间被重新规划。这位CEO敏锐的洞察力和坚韧证明是吉祥的。",
          words: [
            {
              word: "geopolitical",
              phonetic: "/ˌdʒiːoʊpəˈlɪtɪkəl/",
              pos: "adj.",
              meaningCN: "地缘政治的",
              root: "geo（地球）+ political（政治的）",
              example:
                "The startup's expansion was blocked by geopolitical tensions.",
              confusion: "",
            },
            {
              word: "tumultuous",
              phonetic: "/tjuːˈmʌltʃuəs/",
              pos: "adj.",
              meaningCN: "动荡的，喧嚣的",
              root: "tumult（骚乱）+ -uous",
              example:
                "She led through a tumultuous restructuring with remarkable calm.",
              confusion: "",
            },
            {
              word: "sanguine",
              phonetic: "/ˈsæŋɡwɪn/",
              pos: "adj.",
              meaningCN: "乐观的",
              root: "sanguis（拉丁：血）→ 血气旺的人性格乐观",
              example:
                "Few investors remained sanguine after three bad quarters.",
              confusion: "易混淆：sanguinary（血腥的）",
            },
            {
              word: "immutable",
              phonetic: "/ɪˈmjuːtəbl/",
              pos: "adj.",
              meaningCN: "不可改变的",
              root: "im（不）+ mutare（改变）+ -able",
              example:
                "What once seemed immutable laws of trade are being rewritten.",
              confusion: "",
            },
            {
              word: "acumen",
              phonetic: "/ˈækjʊmən/",
              pos: "n.",
              meaningCN: "敏锐，洞察力",
              root: "acuere（拉丁：磨锐）→ 思维锋利",
              example: "Her financial acumen saved the company millions.",
              confusion: "",
            },
          ],
        },
        teaser: {
          question:
            "一个经济学家、物理学家和工程师被困荒岛，发现一罐罐头却没有开罐器。\n\n物理学家：「我来算从哪个角度扔最容易摔开。」\n工程师：「我来找石头做个简易工具。」\n\n经济学家说了什么？",
          answer: "「假设我们有一个开罐器……」",
          knowledge:
            '这个梗来自经济学界的自嘲。经济模型起点往往是"假设市场完全竞争"、"假设人完全理性"——把最难的条件直接假设掉。这种做法叫 Ceteris Paribus（其他条件不变），拉丁语。现实中不可能成立，但模型在假设框架内是自洽的。',
          topic: "经济学假设",
        },
      };

      try {
        await kvSet(key, mockData, 48 * 60 * 60);
      } catch (e) {
        // KV 未配置时直接返回 mock 数据，前端可直接使用
        if (!process.env.KV_REST_API_URL || !process.env.KV_REST_API_TOKEN) {
          return NextResponse.json({
            success: true,
            date: today,
            mock: true,
            data: mockData,
          });
        }
        throw e;
      }
      return NextResponse.json({ success: true, date: today, mock: true });
    }

    const recentDeep = deepItems.filter((item) => {
      const age = Date.now() - new Date(item.pubDate).getTime();
      return age < 7 * 24 * 60 * 60 * 1000;
    });
    const pickedDeep =
      recentDeep[
        Math.floor(Math.random() * Math.min(recentDeep.length, 20))
      ];

    const contentType = pickedDeep
      ? detectContentType(pickedDeep)
      : "essay";

    const [learnedRaw, usedRaw] = await Promise.all([
      kvGet("meta:learnedWords"),
      kvGet("meta:usedTeasers"),
    ]);
    const learnedWords = Array.isArray(learnedRaw) ? learnedRaw : [];
    const usedTeasers = Array.isArray(usedRaw) ? usedRaw : [];

    console.log("Step 2: calling LLM for news...");
    const newsRaw = await chat(newsSignalPrompt(newsItems));
    console.log("news LLM done, length:", newsRaw.length);
    await new Promise((r) => setTimeout(r, 1000));

    console.log("Step 3: calling LLM for deep dive...");
    const deepRaw = pickedDeep
      ? await chat(deepDivePrompt(pickedDeep, contentType))
      : JSON.stringify({
          contentType: "essay",
          title: "暂无深度内容",
          source: "-",
          duration: "-",
          tags: [],
          oneLiner: "今日无精选深度内容",
          insights: [] as string[],
          relevance: "",
          worthReading: false,
          link: "",
        });
    console.log("deep LLM done, length:", deepRaw.length);
    await new Promise((r) => setTimeout(r, 1000));

    console.log("Step 4: calling LLM for vocab...");
    const vocabRaw = await chat(vocabPrompt(learnedWords));
    console.log("vocab LLM done, length:", vocabRaw.length);
    await new Promise((r) => setTimeout(r, 1000));

    console.log("Step 5: calling LLM for teaser...");
    const teaserRaw = await chat(teaserPrompt(usedTeasers));
    console.log("teaser LLM done, length:", teaserRaw.length);

    console.log("Step 6: parsing and saving to KV...");
    const parse = (raw: string) => {
      try {
        const clean = raw.replace(/```json|```/g, "").trim();
        return JSON.parse(clean) as Record<string, unknown>;
      } catch {
        return null;
      }
    };

    const vocabParsed = parse(vocabRaw);
    const vocab =
      vocabParsed &&
      Array.isArray(vocabParsed.words) &&
      vocabParsed.words.length > 0
        ? vocabParsed
        : { story: "", storyCN: "", words: [] };

    const newsParsed = parse(newsRaw);
    const news =
      newsParsed && Array.isArray(newsParsed.items)
        ? newsParsed
        : { noiseLevel: "low", summary: "今日内容加载中", items: [] };

    const deepParsed = parse(deepRaw);
    const deepDive =
      deepParsed && deepParsed.title
        ? deepParsed
        : {
            contentType: "essay",
            title: "今日推荐加载失败",
            source: "",
            duration: "",
            tags: [],
            oneLiner: "",
            insights: [],
            relevance: "",
            worthReading: false,
            link: "",
          };

    const teaserParsed = parse(teaserRaw);
    const teaser =
      teaserParsed && teaserParsed.question
        ? teaserParsed
        : {
            question: "今日谜题加载失败",
            answer: "",
            knowledge: "",
            topic: "",
          };

    const daily = {
      date: today,
      generatedAt: new Date().toISOString(),
      news,
      deepDive,
      vocab,
      teaser,
    };

    try {
      await kvSet(key, daily, 48 * 60 * 60);
      console.log("KV save done, key:", key);
    } catch (e) {
      // KV 未配置时直接返回 data，前端可使用
      if (e instanceof Error && e.message === "KV not configured") {
        return NextResponse.json({ success: true, date: today, data: daily });
      }
      throw e;
    }
    return NextResponse.json({ success: true, date: today });
  } catch (err) {
    console.error("generate-daily full error:", JSON.stringify(err, null, 2));
    console.error("error message:", err instanceof Error ? err.message : String(err));
    console.error("error stack:", err instanceof Error ? err.stack : "");
    return NextResponse.json({ error: String(err) }, { status: 500 });
  }
}

function detectContentType(
  item: RSSItem
): "interview" | "essay" | "podcast" {
  const text = (item.title + item.source + item.description).toLowerCase();
  if (
    text.includes("podcast") ||
    text.includes("episode") ||
    text.includes("interview")
  )
    return "interview";
  if (text.includes("listen") || text.includes("audio")) return "podcast";
  return "essay";
}
