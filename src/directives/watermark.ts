// src/directives/watermark.js
import type { DirectiveBinding } from 'vue';

type WatermarkOptions = {
  text?: string;
  fontSize?: string;
  color?: string;
  opacity?: number;
  rotate?: number;
  gapX?: number;
  gapY?: number;
};

type WatermarkEl = HTMLElement & {
  _watermarkObserver?: MutationObserver;
  _watermarkEl?: HTMLDivElement;
};
/**
 * Vue 水印自定义指令
 * 使用：v-watermark="{ text: '水印文本', fontSize: '14px', color: '#ccc' }"
 * 不传参则使用环境变量配置的文本
 */
export default {
  mounted(el: WatermarkEl, binding: DirectiveBinding<WatermarkOptions>) {
    // 获取环境变量配置，优先使用指令传参
    const envText = import.meta.env.VITE_WATER_MARK;
    const bindingValue = binding.value ?? {};
    const text = bindingValue.text ?? envText;
    // 水印开关：文本为空或显式 false 则不渲染
    if (!text || text === 'false') return;

    // 合并默认配置和指令传参
    const options = {
      text, // 默认使用环境变量文本
      fontSize: '24px', // 水印字体大小
      color: '#e5e7eb', // 水印字体颜色（浅灰色不影响内容阅读）
      opacity: 0.6, // 水印透明度
      rotate: -15, // 水印旋转角度（负角度向左倾斜）
      gapX: 80, // 水平间距
      gapY: 60, // 垂直间距
      ...bindingValue
    };

    // 创建canvas绘制水印（canvas生成图片，性能更优，无文字选中问题）
    const createWatermark = () => {
      const canvas = document.createElement('canvas');
      const ctx = canvas.getContext('2d');
      if (!ctx) return '';

      // 配置绘制样式
      ctx.font = `${options.fontSize} Microsoft YaHei`;
      const fontSizeNumber = Number.parseFloat(options.fontSize) || 12;
      const textWidth = ctx.measureText(options.text).width;
      const gapX = Number(options.gapX) || 0;
      const gapY = Number(options.gapY) || 0;
      // 设置canvas尺寸（与水印单个块尺寸一致），并按设备像素比放大防止模糊
      const cssWidth = Math.ceil(textWidth + gapX);
      const cssHeight = Math.ceil(fontSizeNumber + gapY);
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.max(1, Math.ceil(cssWidth * dpr));
      canvas.height = Math.max(1, Math.ceil(cssHeight * dpr));
      ctx.scale(dpr, dpr);

      ctx.fillStyle = options.color;
      ctx.globalAlpha = options.opacity;
      ctx.translate(cssWidth / 2, cssHeight / 2);
      ctx.rotate((Math.PI / 180) * options.rotate); // 转换为弧度
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      // 绘制水印文本（居中显示）
      ctx.fillText(options.text, 0, 0);
      // 转换为base64图片
      return {
        url: canvas.toDataURL('image/png'),
        width: cssWidth,
        height: cssHeight
      };
    };

    // 生成水印图片
    const watermark = createWatermark();
    if (!watermark) return;

    // 创建水印容器（覆盖目标元素，绝对定位）
    const watermarkEl = document.createElement('div');
    watermarkEl.style.cssText = `
      position: absolute;
      top: 0;
      left: 0;
      right: 0;
      bottom: 0;
      z-index: 9999;
      pointer-events: none;
      background-image: url(${watermark.url});
      background-repeat: repeat;
      background-size: ${watermark.width}px ${watermark.height}px;
    `;
    // 给目标元素设置相对定位（保证水印容器绝对定位生效）
    if (window.getComputedStyle(el).position === 'static') {
      el.style.position = 'relative';
    }
    if (el._watermarkEl && el.contains(el._watermarkEl)) {
      el.removeChild(el._watermarkEl);
    }
    // 挂载水印容器
    el.appendChild(watermarkEl);
    el._watermarkEl = watermarkEl;

    // 防删除：监听水印容器是否被移除，移除则重新创建（可选，根据项目需求开启）
    const observer = new MutationObserver((mutations) => {
      mutations.forEach(mutation => {
        const isRemoved = Array.from(mutation.removedNodes).includes(watermarkEl);
        if (isRemoved && el.contains(watermarkEl) === false) {
          el.appendChild(watermarkEl); // 重新挂载
        }
      });
    });
    // 开启监听
    observer.observe(el, { childList: true });
    // 保存观察者实例，便于销毁
    el._watermarkObserver = observer;
  },

  // 指令解绑时销毁资源（防止内存泄漏）
  unmounted(el: WatermarkEl) {
    if (el._watermarkObserver) {
      el._watermarkObserver.disconnect(); // 停止监听
      delete el._watermarkObserver;
    }
    if (el._watermarkEl) {
      if (el.contains(el._watermarkEl)) {
        el.removeChild(el._watermarkEl);
      }
      delete el._watermarkEl;
    }
  }
};
