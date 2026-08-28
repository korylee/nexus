# 仓库结构速览

## 1. 根目录
- `docs/`：当前知识库
- `packages/`：各业务包
- `playgrounds/vite/`：当前唯一正式联调入口
- `.processon/`：历史参考资料
- `turbo.json`、`vitest.config.ts`、`tsdown.config.ts`：构建与测试配置

## 2. 核心包

### `packages/core`
- `src/model/`
  - `diagram.ts`
  - `page.ts`
  - `shape.ts`
  - `linker.ts`
  - `types.ts`
- `src/designer/`
  - `create.ts`
  - `types.ts`
  - `managers/`
    - `element/`
    - `edit/`
    - `selection.ts`
    - `history.ts`
    - `group.ts`
    - `clipboard.ts`
    - `tool.ts`
    - `view/`（`index.ts`、`navigation.ts`、`bounds.ts`、`autoGrow.ts`、`linkerLayout.ts`）
- `src/schema/`
  - `Schema.ts`
  - `defaults.ts`（默认样式常量与基础 shape 路径定义）
  - `basic.ts`
  - `types.ts`
- `src/transform/`：变换计算
- `src/route/`：路由计算
- `src/expression/`：表达式编译与求值
- `src/constants.ts`：枚举常量与 DEFAULTS

### `packages/renderer`
- `src/scene/Renderer.tsx`：渲染与交互主入口
- `src/scene/`
  - `Renderer.test.ts`：集成测试
  - `Renderer.scss`
  - `controls/textEditor/`：文本编辑控件
  - `events/`：事件处理
  - `linker/`：连线相关工具
  - `overlays/`：覆盖层组件（框选、guide、选中态、连线控件）
  - `pointer/`：指针交互状态机与各类交互实现
  - `services/`：coordinate、scroll 等服务层
- `src/canvas/`
  - `CanvasRenderer.tsx`：Canvas 渲染组件
  - `element/`：ShapeCanvas、LinkerCanvas
  - `render/`：渲染原语（`shape.ts`、`linker.ts`、`primitives.ts`、`layout.ts`）
  - `preview/`：预览系统（`CanvasPreview.tsx`、`ShapePreviewCanvas.tsx`、`LinkerPreviewCanvas.tsx`、`previewRoute.ts`、`previewStyle.ts`）
- `src/context/`：Context providers
- `src/defaults.ts`：renderer 默认值（interaction + zoom）
- `src/.test/createRendererTestHarness.ts`：renderer 集成测试夹具

### `packages/ui`
- `src/editor/Editor.tsx`
- `src/editor/contextMenu/`：右键菜单组件、bridge、类型定义
- `src/toolbar/`：toolbar 组件与 bridge
- `src/sidebar/`：sidebar 组件、bridge、shape library bridge、搜索、创建模式、CanvasPreview 接入
- `src/inspector/`：属性面板组件、bridge 与字段控件
- `src/actions/createActions.ts`：UI 动作注册
- `src/defaults.ts`：UI 默认值（toolbar / contextMenu / sidebar / iconRegistry）与 `resolveDiagenDefaults`
- `src/config/`：ConfigProvider、DesignerProvider
- `src/preview/`：TooltipCanvasPreview
- `src/iconRegistry/`：图标注册与渲染

## 3. 关键文件索引
- designer 工厂：`packages/core/src/designer/create.ts`
- history：`packages/core/src/designer/managers/history.ts`
- clipboard：`packages/core/src/designer/managers/clipboard.ts`
- group：`packages/core/src/designer/managers/group.ts`
- tool：`packages/core/src/designer/managers/tool.ts`
- view manager：`packages/core/src/designer/managers/view/index.ts`
- view navigation：`packages/core/src/designer/managers/view/navigation.ts`
- Schema：`packages/core/src/schema/Schema.ts`
- Schema defaults：`packages/core/src/schema/defaults.ts`
- renderer：`packages/renderer/src/scene/Renderer.tsx`
- pointer interaction：`packages/renderer/src/scene/pointer/index.ts`
- coordinate service：`packages/renderer/src/scene/services/createCoordinateService.ts`
- scroll service：`packages/renderer/src/scene/services/createScrollService.ts`
- canvas 渲染原语：`packages/renderer/src/canvas/render/`
- canvas 预览：`packages/renderer/src/canvas/preview/CanvasPreview.tsx`
- renderer 默认值：`packages/renderer/src/defaults.ts`
- actions：`packages/ui/src/actions/createActions.ts`
- UI 默认值：`packages/ui/src/defaults.ts`
- toolbar bridge：`packages/ui/src/toolbar/createToolbarBridge.ts`
- context menu bridge：`packages/ui/src/editor/contextMenu/createContextMenuBridge.ts`
- sidebar bridge：`packages/ui/src/sidebar/createSidebarBridge.tsx`
- renderer 集成测试：`packages/renderer/src/scene/Renderer.test.ts`
- playground 入口：`playgrounds/vite/src/App.tsx`

历史路径变更记录不再在此维护，需要时查 git 历史。

---

最后更新：2026-08-26
