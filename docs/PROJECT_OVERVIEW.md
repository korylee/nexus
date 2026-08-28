# 项目概览

> 分层约定：本文件与 ARCHITECTURE / DOMAIN_MODEL / CAPABILITY_PRIORITIES / REPO_MAP / DEV_GUIDE 为慢变层，只记录稳定事实与决策；进度与当前任务只在 `CURRENT_PLAN.md` 一处记录，完成即删条目。

## 1. 项目定位

- Diagen 是一个基于 SolidJS 的图编辑内核与 UI 组合库。
- 当前主目标已从"补齐基础交互"转向"补齐真正决定可用性的核心编辑能力"，优先级参考 `draw.io / ProcessOn` 的能力差距。
- `.processon/` 仅作为历史参考资料，不属于运行时代码和当前知识库主线。
- 项目当前未对外发布，因此不以兼容旧设计为目标，而以最佳结构设计为目标。

## 2. 技术栈

- TypeScript strict
- SolidJS
- pnpm workspace
- Turbo
- Vite playground
- Vitest

## 3. 包职责

- `@diagen/core`：Diagram 模型、designer 状态、history、edit、selection、group、clipboard、tool、view、schema
- `@diagen/renderer`：Renderer 组件、canvas 渲染与预览、interaction machine、overlay、坐标换算、滚动服务
- 浏览器能力封装（keyboard、event listener、scroll、observer 等）由第一方外部包 `@s-primitives/web`、`@s-primitives/shared` 提供，不在本仓库内
- `@diagen/shared`：通用类型、对象工具、几何工具、uid、事件器
- `@diagen/icons`：SVG 图标与生成产物
- `@diagen/components`：纯基础 UI 构件
- `@diagen/ui`：toolbar、sidebar、editor 壳层、context menu、actions、默认值配置

## 4. 阶段与路线指引

本文件不记录进度与阶段状态：

- 长期能力优先级与对标差距：`docs/CAPABILITY_PRIORITIES.md`
- 当前执行阶段的任务清单（唯一进度记录处）：`docs/CURRENT_PLAN.md`
- 长期范围外（不做）：协作编辑、评论/批注、服务端同步、多文档管理、非 JSON 导出格式

## 5. 设计约束

- 项目未发布，不做向后兼容承诺
- 文档协议调整时，同步修改测试、playground 和 UI 接线
- 正式导入导出默认围绕 `Diagram` 本身
- 分页语义归 `core`，分页 UI 归应用层
- 宿主本地恢复信息由宿主快照层承载

## 6. 运行入口

- playground：`playgrounds/vite`
- core 工厂：`packages/core/src/designer/create.ts`
- renderer 入口：`packages/renderer/src/scene/Renderer.tsx`
- UI 编辑器壳层：`packages/ui/src/editor/Editor.tsx`
- 默认值入口：`packages/ui/src/defaults.ts`（`resolveDiagenDefaults`）
- 预览入口：`packages/renderer/src/canvas/preview/`

---

最后更新：2026-08-26
