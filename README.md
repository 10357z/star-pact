<div align="center">

# ✦ 星轨契约 · Star Pact

> 一片夜空，一场不流血的博弈。
> 放置星卡、连接星座、完成秘密星契——在有限星尘里拼出属于你的星轨。

[![在线试玩](https://img.shields.io/badge/在线试玩-GitHub%20Pages-6d5efc?style=for-the-badge)](https://10357z.github.io/star-pact/)
[![技术栈](https://img.shields.io/badge/Vue3%20·%20Three.js%20·%20TS-7b8bd0?style=flat-square)](https://github.com/10357z/star-pact)
[![许可](https://img.shields.io/badge/课程作业-原创实现-8a7fc0?style=flat-square)](https://github.com/10357z/star-pact)

</div>

---

## 🌌 在线试玩

> **正式地址**：[https://10357z.github.io/star-pact/](https://10357z.github.io/star-pact/)

打开即玩，无需安装、无需登录。进度自动保存在浏览器本地。

| 项目 | 地址 |
|---|---|
| 在线试玩（GitHub Pages） | https://10357z.github.io/star-pact/ |
| 源码仓库（GitHub） | https://github.com/10357z/star-pact |
| 源码仓库（Gitee） | https://gitee.com/zp2006/star_pact |

> 说明：早期 Netlify 地址因额度问题已停用，请以 GitHub Pages 地址为准。

---

## ✧ 玩法简要

你是「观星者」，与 AI 在同一片星盘上放置星卡，让相邻星石沿接口连成星座，靠**共鸣值**与**秘密星契任务**取胜——不吞噬、不掉血，冲突来自空间争夺与星尘取舍。

- **回合结构**：每回合 1 次主行动（放星卡）+ 可选 1 次星术行动 + 1 次免费弃抽。
- **星尘经济**：开局 3，每回合 +2，上限 8。
- **星卡三属性**：色相（曦光金 / 潮汐青 / 幽影紫）、光度（1~3，既是费用也是权重）、四向接口（上下左右开闭）。只有相邻两卡朝向彼此的接口**都开**才连通。
- **共鸣计分**：`score2 = Σ光度 × (星数 + 1) × (全同色 ? 2 : 1)`，显示时除以 2。大块 + 同色 + 高光度最优，异色混连有时收益为负，形成风险取舍。
- **星术五类**：折射 / 牵引 / 辉耀 / 封锁 / 星桥，只作用于己方星卡或空格，无合法目标时置灰且不消耗行动。
- **胜负条件**：率先完成本关规定数量的星契任务即胜；回合耗尽则比共鸣值，同分比任务数。
- **三关 AI**：4×4 贪心 → 5×5 一步预判 + 封锁格 → 5×5 加权随机模拟 + 星尘暴。

完整规则见 [`docs/GDD.md`](docs/GDD.md)。

---

## 🛠️ 技术栈

| 层次 | 技术 |
|---|---|
| 框架 | Vue 3 Composition API + Pinia |
| 构建 | Vite 6 + TypeScript strict |
| 渲染 | Three.js（WebGL1 / GLSL ES 1.0 着色器） |
| 音效 | Web Audio API 振荡器实时合成（零音频文件） |
| 存储 | localStorage（存档 / 读档 / 关卡解锁 / 设置） |
| 随机 | mulberry32 种子随机，GameState 保存 seed 与 rngCursor |

**着色器效果**：FBM 星空星云、星卡 Fresnel 虹彩全息材质、星座滚动流光连线、落子 GPU 粒子爆发、落位缩放补间——全部 GLSL ES 1.0 手写，无外部纹理资源。

---

## 🚀 本地启动

```bash
npm install
npm run dev        # 开发服务器 http://localhost:5173
npm run build      # 严格类型检查 + 生产构建到 dist/
npm run preview    # 预览生产构建
npm run typecheck  # 仅类型检查
```

> `core/` 与 `ai/` 不导入 three / vue，可在 Node 中直接运行；渲染层只读 GameState 快照。

---

## 📜 版本迭代记录

| 版本 | 主题 | 要点 |
|---|---|---|
| v1.0 | 首个可玩版本 | 纯 TS 规则引擎、三档 AI、14 星卡 / 6 星术 / 3 关卡、Three.js 着色器、Pinia + localStorage，文档与评分映射齐备 |
| v1.2 ~ v1.3 | 主菜单重做 | 三段式布局、星云星盘素材、深蓝紫星空、续玩按钮、星环遗迹、弹层与星尘特效 |
| v1.4 ~ v1.5 | 手牌区改版 | 卡牌玻璃拟态、弧形牌阵与星轨连线、星空底纹、星尘点击；修复线上点击失效与选中无法取消 |
| v1.6 | 对局 HUD 重排 | 玻璃拟态信息面板、合法落点高亮、结算弹窗；棋盘放大、手牌收紧，彻底解决最后一排遮挡 |
| v1.7 / v1.7.1 | 出牌反馈与美术 | 飞卡 → 星环 → 飘字反馈链；厚实柔化星环、衬线外发光飘字、格内脉动高亮、三色星核 |
| v1.8 | 局势反馈 | 对手回合暗紫滤镜、卡牌详情弹窗、任务完成星爆、共鸣三级反馈 |
| v1.9 / v1.9.1 | 关卡页星域化 | 星区节点三态、SVG 明暗虚线星轨、最佳成绩金徽、顶部返回；未解锁卡淡入终态修正 |
| v2.0 | 收尾增强 | Web Audio 合成音效、玩法说明 / 关于弹层、设置页玻璃拟态 |

逐版本详情见 [`CHANGELOG.md`](CHANGELOG.md)。

---

## 📷 截图占位

`docs/screenshots/` 中的三张作业截图待现场拍摄后放入，README 与评分信息表已引用对应路径：

| 截图 | 内容 | 位置 |
|---|---|---|
| 对局截图 | 手牌 + 棋盘 + HUD 同框 | [`docs/screenshots/01-gameplay.png`](docs/screenshots/01-gameplay.png)（待补） |
| 着色器特效特写 | 卡面 Fresnel 边缘光 / 流光连线 | [`docs/screenshots/02-shaders.png`](docs/screenshots/02-shaders.png)（待补） |
| git log 提交记录 | 终端提交历史 | [`docs/screenshots/03-git-log.png`](docs/screenshots/03-git-log.png)（待补） |

拍摄指引见 [`docs/评分信息表.md`](docs/评分信息表.md) 第四节。

---

## 🗂️ 目录结构

```text
star-pact/
├─ docs/                 GDD、评分信息表、微信适配、性能/美术优化记录、screenshots/
├─ public/assets/        菜单星云、星盘、遗物素材
├─ src/
│  ├─ core/              types/config/rng/board/connectivity/tasks/rules/game（纯 TS）
│  ├─ ai/                greedy / lookahead / sim（纯 TS）
│  ├─ data/              cards / levels
│  ├─ render/            scene / board3d / tween / particles + materials / shaders
│  ├─ state/             Pinia store + localStorage persist
│  └─ ui/                views / components / audio / styles / App.vue
├─ index.html  vite.config.ts  tsconfig.json  package.json  .gitignore
```

---

## 📚 文档索引

- [GDD 精简设计文档](docs/GDD.md)
- [性能优化记录](docs/性能优化记录.md)
- [美术优化记录](docs/美术优化记录.md)
- [课程作业评分信息表](docs/评分信息表.md)
- [微信小游戏 WebView 适配说明](docs/微信适配说明.md)
- [版本更新日志 CHANGELOG](CHANGELOG.md)

---

<div align="center">

*以星为子，以轨为约。愿每一次落子，都点亮一片夜空。*

</div>
