/**
 * </style 逃逸防护(vanblog 主题 src/lib/inlineStyle.ts 同语义,上游
 * 444429a9 packages/website/utils/inlineStyle.ts 的平台对应物)。
 * `<style>` 在 HTML 里是 raw text:`set:html` 直出的 customCss 只要含
 * `</style`(任意大小写、尾随空白/斜杠变体),就会提前闭合 style 元素,
 * 余文作为 HTML 注入页面。把结束标签开头的 `<` 换成 CSS 转义 `\3c `
 * (CSS 规范解析回 `<`,样式语义不变),就无法提前结束元素。
 * 与上游同一正则 `/<(?=\/style[\t\n\f\r />])/gi`,不要改。
 */
export const inlineStyle = (css: string): string => {
  return css.replace(/<(?=\/style[\t\n\f\r />])/gi, "\\3c ");
};
