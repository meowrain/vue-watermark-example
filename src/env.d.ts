/// <reference types="vite/client" />

import type watermark from './directives/watermark';

declare module 'vue' {
  export interface GlobalDirectives {
    watermark: typeof watermark;
  }
}

export {};
