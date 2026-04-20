import { TarotCard } from '../store/useTarotStore';

export interface LLMRequest {
  topic: string;
  cards: TarotCard[];
}

export async function getTarotReading(request: LLMRequest): Promise<string> {
  const cardList = request.cards
    .map((c, idx) => `${idx + 1}. ${c.name}（${c.isReversed ? '逆位' : '正位'}）`)
    .join('\n');

  // 判断是否在本地开发环境
  // 如果是本地开发环境，可以直接使用 VITE_ 环境变量直连 LLM（方便调试）
  // 否则（部署到 Vercel 后），调用同源的 /api/chat 接口
  const isLocalDev = import.meta.env.DEV;
  
  if (isLocalDev && import.meta.env.VITE_LLM_API_KEY) {
    console.log('检测到本地开发环境且已配置 VITE_LLM_API_KEY，直接发起本地请求');
    return getLocalDirectReading(request.topic, cardList);
  }

  // 走 Vercel Serverless Function
  const apiUrl = '/api/chat';
  
  try {
    const res = await fetch(apiUrl, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
      },
      body: JSON.stringify({
        topic: request.topic,
        cardList: cardList
      })
    });

    if (!res.ok) {
      const text = await res.text().catch(() => '');
      throw new Error(`服务器请求失败：${res.status} ${res.statusText}${text ? `\n${text}` : ''}`);
    }

    const data = await res.json().catch(() => ({}));
    if (data.content && typeof data.content === 'string') {
      return data.content.trim();
    }

    if (data.error) {
      throw new Error(`服务器错误：${data.error}`);
    }

    throw new Error('服务器响应格式不符合预期');
  } catch (error) {
    console.error('API request failed:', error);
    throw error;
  }
}

// 本地开发时的直连备用方案
async function getLocalDirectReading(topic: string, cardList: string): Promise<string> {
  const endpoint = (import.meta.env.VITE_LLM_ENDPOINT as string | '') ?? '';
  const apiKey = (import.meta.env.VITE_LLM_API_KEY as string | '') ?? '';
  const model = (import.meta.env.VITE_LLM_MODEL as string | '') || '';

  if (!endpoint) throw new Error('缺少环境变量：VITE_LLM_ENDPOINT');
  if (!apiKey) throw new Error('缺少环境变量：VITE_LLM_API_KEY');
  if (!model) throw new Error('缺少环境变量：VITE_LLM_MODEL');

  const url = endpoint.replace(/\/$/, '') + '/chat/completions';

  const prompt =
    `你是一位成熟、犀利、说话一针见血的塔罗占卜师。请基于用户的主题与三张牌给出解读。\n\n` +
    `主题：${topic}\n` +
    `抽到的三张牌（依次代表：过去 / 现在 / 未来）：\n${cardList}\n\n` +
    `针对不同主题的特定逻辑：\n` +
    `- 爱情：要考虑到用户可能是单身（寻找、自我成长）或恋爱中（维系、突破），不要默认有伴侣。\n` +
    `- 事业：给出职场逻辑、人际或决策建议，但不要涉及具体的行业技术细节或行业特定建议。\n` +
    `- 学业：主要面向研究生群体，侧重于科研压力、论文进度、导师关系及学术方向的洞察。\n\n` +
    `输出要求：\n` +
    `1) 用中文输出\n` +
    `2) 分为「总体概览」「过去」「现在」「未来」「建议」五段\n` +
    `3) 每段 2-4 句。不要说谜语，不要用抽象的散文诗！必须直接指出具体的人、事、物或现实处境，给出能落地执行的判断。\n` +
    `4) 不要使用任何 Markdown 强调符号，比如星号(*) 或粗体符号\n`+
    `5) 保证结果的公平公正，好坏必须直言不讳，不要端水\n`+
    `6) 建议段必须给出1-2个极其具体的行动指令（例如：立刻停止某项投资、主动开启对话等），不要空泛\n`+
    `7) 必须在整段解读的最后一行，单独加上落款：“好运——LH”`;

  const res = await fetch(url, {
    method: 'POST',
    headers: {
      'Content-Type': 'application/json',
      Authorization: `Bearer ${apiKey}`
    },
    body: JSON.stringify({
      model,
      temperature: 0.8,
      messages: [
        { role: 'system', content: 'You are a tarot reader.' },
        { role: 'user', content: prompt }
      ]
    })
  });

  if (!res.ok) {
    const text = await res.text().catch(() => '');
    throw new Error(`LLM 请求失败：${res.status} ${res.statusText}${text ? `\n${text}` : ''}`);
  }

  const data = await res.json().catch(() => ({}));
  const content = data?.choices?.[0]?.message?.content;
  if (typeof content === 'string' && content.trim()) return content.trim();

  throw new Error('LLM 响应格式不符合预期');
}
