<script setup lang="ts">
const rows = [
  {
    item: '必做：着色器效果',
    done: '已实现',
    where: 'src/render/shaders/*（6 个 GLSL ES 1.0 文件）',
    commit: 'cae0284 feat(render)',
  },
  {
    item: '必做：完整可交互系统',
    done: '已实现',
    where: 'src/core/* + src/ui/views/GameView.vue + src/state/store.ts',
    commit: 'fa030e7 feat(core)',
  },
  {
    item: '加分：Git 多次提交',
    done: '已实现',
    where: '本地仓库历史（≥8 次规范提交）',
    commit: 'git log --oneline',
  },
  {
    item: '可选：数据存储',
    done: '已实现',
    where: 'src/state/persist.ts（localStorage 存档/读档/解锁）',
    commit: '阶段 7 提交',
  },
  {
    item: '终极：联机对战',
    done: '按最终要求不实现',
    where: 'docs/GDD.md 备注',
    commit: '—',
  },
]
</script>

<template>
  <div class="score-info">
    <div class="card panel">
      <h2>课程作业评分信息</h2>
      <table>
        <thead>
          <tr>
            <th>评分项</th>
            <th>状态</th>
            <th>实现位置</th>
            <th>提交</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="row in rows" :key="row.item">
            <td>{{ row.item }}</td>
            <td :class="row.done === '已实现' ? 'ok' : 'muted'">{{ row.done }}</td>
            <td><code>{{ row.where }}</code></td>
            <td><code>{{ row.commit }}</code></td>
          </tr>
        </tbody>
      </table>
      <h3>作业提交表字段（截图留存）</h3>
      <table>
        <thead>
          <tr>
            <th>项目名称</th><th>是否使用Git</th><th>代码托管平台</th><th>Git仓库链接</th>
            <th>是否制作着色器</th><th>着色器说明</th><th>是否上线</th><th>上线链接</th>
          </tr>
        </thead>
        <tbody>
          <tr>
            <td>星轨契约 Star Pact</td><td>是</td><td>GitHub</td><td>待填写</td>
            <td>是</td><td>FBM 星云 / Fresnel 全息 / 流光连线</td><td>待填写</td><td>待填写</td>
          </tr>
        </tbody>
      </table>
      <p class="note">完整映射与截图见 docs/评分信息表.md。</p>
    </div>
  </div>
</template>

<style scoped>
.score-info {
  width: 100%;
  height: 100%;
  padding: 5vh 18px;
  overflow: auto;
  background: #050818;
}
.card {
  width: min(1080px, 96vw);
  margin: 0 auto;
  padding: 24px;
}
h2 {
  margin: 0 0 18px;
  font-weight: 300;
  letter-spacing: 4px;
  color: var(--gold);
}
h3 {
  margin: 26px 0 12px;
  font-size: 14px;
  color: var(--cyan);
  font-weight: 400;
}
table {
  width: 100%;
  border-collapse: collapse;
  font-size: 11px;
}
th,
td {
  padding: 8px 10px;
  border: 1px solid var(--border);
  text-align: left;
  vertical-align: top;
}
th {
  color: var(--cyan);
  font-weight: 500;
  background: rgba(30, 50, 100, 0.3);
}
code {
  color: var(--muted);
  font-size: 10px;
}
.ok {
  color: #7fe8e0;
}
.muted {
  color: var(--muted);
}
.note {
  margin-top: 14px;
  font-size: 10px;
  color: var(--muted);
}
</style>
