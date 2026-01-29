# Vue 3 + TypeScript + Vite

This template should help get you started developing with Vue 3 and TypeScript in Vite. The template uses Vue 3 `<script setup>` SFCs, check out the [script setup docs](https://v3.vuejs.org/api/sfc-script-setup.html#sfc-script-setup) to learn more.

Learn more about the recommended Project Setup and IDE Support in the [Vue Docs TypeScript Guide](https://vuejs.org/guide/typescript/overview.html#project-setup).

## Watermark 指令使用说明

水印指令在 `src/directives/watermark.ts` 中实现，注册在 `src/main.ts`。

### 1) 基础用法
在模板里直接使用：

```vue
<div v-watermark>
  ...
</div>
```

指令会优先读取环境变量 `VITE_WATER_MARK` 作为默认水印文本；如果为空或为 `false`，水印不会渲染。

### 2) 通过指令参数自定义内容
传入参数后会覆盖默认值：

```vue
<div v-watermark="{ text: '内部资料', fontSize: '28px', color: '#999' }">
  ...
</div>
```

当 `text` 为空或为字符串 `"false"` 时，会关闭水印。

### 3) 可配置参数

```ts
{
  text?: string;       // 水印文本
  fontSize?: string;   // 字体大小，例如 "24px"
  color?: string;      // 颜色，例如 "#e5e7eb"
  opacity?: number;    // 透明度 0~1
  rotate?: number;     // 旋转角度（度），例如 -15
  gapX?: number;       // 水平间距
  gapY?: number;       // 垂直间距
}
```

默认值在 `src/directives/watermark.ts` 的 `options` 中设置。

### 4) 通过环境变量配置默认水印

在根目录新增 `.env` 或 `.env.development`：

```
VITE_WATER_MARK=内部资料
```

修改环境变量后需要重启开发服务器。

### 5) 让水印覆盖全屏

水印只会覆盖绑定指令的元素区域。若需要全屏，可让容器撑满视口：

```css
#app {
  width: 100%;
  min-height: 100vh;
}

#root-app {
  min-height: 100vh;
}
```
