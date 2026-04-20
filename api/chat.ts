import type { VercelRequest, VercelResponse } from '@vercel/node';

export default async function handler(
  req: VercelRequest,
  res: VercelResponse
) {
  // 处理跨域 (CORS) - 允许本地开发和部署后的前端调用
  res.setHeader('Access-Control-Allow-Credentials', 'true');
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET,OPTIONS,PATCH,DELETE,POST,PUT');
  res.setHeader(
    'Access-Control-Allow-Headers',
    'X-CSRF-Token, X-Requested-With, Accept, Accept-Version, Content-Length, Content-MD5, Content-Type, Date, X-Api-Version'
  );

  // OPTIONS 请求直接返回 200 (CORS 预检)
  if (req.method === 'OPTIONS') {
    res.status(200).end();
    return;
  }

  // 确保是 POST 请求
  if (req.method !== 'POST') {
    return res.status(405).json({ error: 'Method not allowed, use POST' });
  }

  try {
    const { topic, cardList } = req.body;

    // 从 Vercel 的环境变量中读取配置
    // 注意：这里的环境变量名去掉了 VITE_ 前缀，因为它们现在运行在 Node.js 后端，不需要暴露给前端
    const endpoint = process.env.LLM_ENDPOINT || 'https://dashscope.aliyuncs.com/compatible-mode/v1';
    const apiKey = process.env.LLM_API_KEY;
    const model = process.env.LLM_MODEL || 'qvq-max-2025-03-25';

    if (!apiKey) {
      console.error('Missing API Key in environment variables');
      return res.status(500).json({ error: 'Server configuration error: Missing API Key' });
    }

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
      `3) 每段 3-6 句。不要说谜语，不要用抽象的散文诗！必须直接指出具体的人、事、物或现实处境，给出能落地执行的判断。\n` +
      `4) 不要使用任何 Markdown 强调符号，比如星号(*) 或粗体符号\n` +
      `5) 保证结果的公平公正，好坏必须直言不讳，不要端水\n` +
      `6) 建议段必须给出1-2个极其具体的行动指令（例如：立刻停止某项投资、主动开启对话等），不要空泛\n` +
      `7) 必须在整段解读的最后一行，单独加上落款：“好运——LH”\n`;

    console.log(`Sending request to LLM for topic: ${topic}`);

    const response = await fetch(url, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        Authorization: `Bearer ${apiKey}`
      },
      body: JSON.stringify({
        model,
        temperature: 0.7,
        messages: [
          { role: 'system', content: 'You are a tarot reader.' },
          { role: 'user', content: prompt }
        ]
      })
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error(`LLM API Error: ${response.status} ${response.statusText}`, errorText);
      return res.status(response.status).json({ 
        error: `LLM request failed: ${response.statusText}`,
        details: errorText
      });
    }

    const data = await response.json();
    const content = data?.choices?.[0]?.message?.content;
    
    if (typeof content === 'string' && content.trim()) {
      return res.status(200).json({ content: content.trim() });
    } else {
      console.error('Unexpected LLM response format:', data);
      return res.status(500).json({ error: 'Unexpected response format from LLM' });
    }

  } catch (error) {
    console.error('Serverless function error:', error);
    return res.status(500).json({ 
      error: 'Internal server error', 
      message: error instanceof Error ? error.message : String(error) 
    });
  }
}
