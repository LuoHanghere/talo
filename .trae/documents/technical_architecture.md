## 1. 架构设计
由于这是一个目前为本地部署的独立网页应用，主要依赖前端和外部LLM接口。不需要专门的后端。

```mermaid
graph TD
    A["Frontend (React)"] --> B["用户界面 (UI & 动画)"]
    A --> C["状态管理 (Zustand / React Context)"]
    A --> D["LLM 服务模块 (API Client)"]
    D -.-> E["远程 LLM (用户自行设置)"]
```

## 2. 技术说明
- **前端框架**：React@18 + Vite
- **样式方案**：Tailwind CSS @3 + 配合手写的高级CSS动画（3D transforms、光晕效果）。
- **动画库**：Framer Motion (用于复杂状态切换、卡牌平滑进入/退出和翻转交互)。
- **图标**：Lucide React。
- **构建初始化**：Vite 的 React-TS 模板。
- **状态管理**：使用 React Hook 结合简单的状态流（选主题 -> 抽牌 -> 翻牌 -> 结果）。

## 3. 路由定义
采用单页面应用（SPA）内的组件状态切换，而非传统的基于URL的路由，以保证动画的连贯性和全屏沉浸感。
状态机如下：
| 状态/阶段 | 描述 |
|-------|---------|
| `TopicSelection` | 展示5个领域选项（爱情、事业、财运、健康、学业）。 |
| `CardDrawing` | 展示背面朝上的卡牌，用户点击选取3张。 |
| `CardFlipping` | 展示选中的3张卡牌，播放核心的翻面动画。 |
| `ResultReading` | 展现LLM给出的占卜分析结果文本。 |

## 4. API 定义
通过前端直接请求大语言模型API，留出占位符和配置区域供用户自行填入。
接口调用大致结构：
```typescript
interface LLMRequest {
  topic: string;           // 用户选择的领域（如"爱情"）
  cards: {                 // 选取的3张卡牌信息
    name: string;          // 卡牌名称（如"愚者"）
    isReversed: boolean;   // 是否逆位
  }[];
}

interface LLMResponse {
  reading: string;         // 占卜分析文本
}

// 示例服务：调用OpenAI兼容接口
export async function getTarotReading(request: LLMRequest, apiKey: string, endpoint: string): Promise<string> {
  // 实现fetch调用
}
```

## 5. 数据模型
- 塔罗牌数据集：前端硬编码或读取一个包含78张塔罗牌名称、关键字、图片占位符/图片的JSON数组。
- 图片资源：将使用通用或生成的塔罗牌素材（可通过Unsplash/生成图片等方式提供占位），保证正反面清晰。
