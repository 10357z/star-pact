# 星轨契约 · Star Pact

> Vue 3 + Vite + Three.js + TypeScript 开发的原创策略卡牌游戏。
> 不吞噬、不掉血：在夜空中放置星卡、连接同阵营星座、完成秘密星契任务取胜。

## 玩法说明

- 每回合：1 次主行动（放置星卡）+ 可选 1 次星术行动（分开消耗星尘）+ 1 次免费弃抽。
- 星尘开局 3，每回合 +2，上限 8。
- 星卡有「色相 / 光度 / 四向接口」。只有**同阵营且朝向彼此的接口都开**才连通。
- 共鸣值采用**增量法**：`score2 = Σ光度 × (星数 + 1) × (全同色 ? 2 : 1)`，显示时除以 2，下限 0。
- 率先完成本关规定数量的星契任务即胜；回合耗尽则比共鸣值，同分比任务数。
- 星术（折射 / 牵引 / 辉耀 / 封锁 / 星桥）只能作用于己方星卡或空格，无合法目标时置灰且不消耗行动。
- 三个关卡：4×4 贪心 AI；5×5 一步预判 + 封锁格；5×5 加权随机模拟 + 星尘暴。

详细规则见 [`docs/GDD.md`](docs/GDD.md)。

## 技术栈

| 层次 | 技术 |
|---|---|
| 框架 | Vue 3 Composition API + Pinia |
| 构建 | Vite 6 + TypeScript strict |
| 渲染 | Three.js（WebGL1 / GLSL ES 1.0 着色器） |
| 存储 | localStorage（存档 / 读档 / 关卡解锁） |
| 随机 | mulberry32 种子随机，GameState 保存 seed 与 rngCursor |

## 着色器效果

1. **星空背景**：FBM 噪声星云 + 闪烁星点（全屏 fragment shader，迭代次数为编译期常量）。
2. **星卡全息材质**：Fresnel 边缘光 + 虹彩扫描线 + 噪声纹理（`texture2D` 采样）。
3. **星座流光连线**：连通块之间滚动发光虚线，加色混合。
4. **落子粒子爆发**：GPU Points 生命周期 shader。
5. **落位补间**：缩放弹出动画。

全部为 GLSL ES 1.0 语法，无 `#version 300 es`、无 uniform 控制循环。

## 创新点

- 以「空间拼接 + 接口开闭」代替传统血量对砍，对手卡视为连通阻断。
- 同色 ×2 与异色混连可能导致本次收益为负，形成风险取舍。
- 增量共鸣值 + 秘密任务双胜利路径，AI 只能看到自己的任务。
- 完全确定性的种子随机，存档后随机序列可精确复现，便于演示与调试。

## 运行方式

```bash
npm install
npm run dev        # 开发服务器 http://localhost:5173
npm run build      # 严格类型检查 + 生产构建到 dist/
npm run preview    # 预览生产构建
```

网页试玩：打开 `npm run dev` 输出的链接，或把 `dist/` 部署到任意静态托管。

## 目录结构

```text
star-pact/
├─ docs/                 GDD、评分信息表、微信适配、性能记录
├─ public/               静态资源（预留）
├─ src/
│  ├─ core/              types/config/rng/board/connectivity/tasks/rules/game（纯 TS）
│  ├─ ai/                greedy / lookahead / sim（纯 TS）
│  ├─ data/              cards / levels
│  ├─ render/            scene / board3d / tween / particles
│  │  ├─ materials/      holoCard / flowLine
│  │  └─ shaders/        starfield / holo / flow（6 个 glsl ES 1.0 文件）
│  ├─ state/             Pinia store + localStorage persist
│  └─ ui/                views / components / App.vue
├─ index.html  vite.config.ts  tsconfig.json  package.json  .gitignore
```

`core/` 与 `ai/` 不导入 `three` 或 `vue`，可在 Node 中直接运行；渲染层只读 GameState 快照。

## Git 提交记录

```bash
git log --oneline
```

本次开发按阶段提交：骨架 → core → data → ai → render → state/ui → docs，保留完整记录。
