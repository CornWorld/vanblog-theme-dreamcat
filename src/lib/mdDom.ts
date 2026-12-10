/**
 * 平台 markdown 管线产物 → DreamCat DOM 形态(字符串后处理)。
 *
 * 平台 rehype-code-block 把 .code-header(lang + 复制按钮)塞进了 <pre> 内部。
 * HTML 解析遇到 <pre> 内的 <div> 会强制闭合 pre,浏览器侧 DOM 与 SSR 字符串
 * 不一致,按钮/语言标签会掉出代码块。与旗舰主题同解法:解析前把 header 外移,
 * 包一层 <div class="dc-code">。
 *
 * 平台管线已经给标题输出 class="markdown-heading"、data-id 和末尾的永久链接
 * (rehype-enhance),这里不再重复补——早先版本会给 <h2 class="md-heading" ...>
 * 再拼一份 class/data-id,得到重复属性。标题点击/TOC 都改按平台类名走
 * (PostEffects.astro 委托 .markdown-heading[data-id],toc.ts 按 id 抓)。
 *
 * 复制按钮与平台一致用真 <button>(键盘 Enter/空格可触发,读屏有名称),
 * 委托选择器保持平台约定(.code-copy-btn)。没写语言的代码块平台把
 * data-language 标成 "plaintext"(以前是空),工具条显示成 TEXT。
 */
export function dreamcatDom(html: string): string {
  return html.replace(
    /<pre class="code-block-wrapper"([^>]*)\sdata-language="([^"]*)"[^>]*>(?:<div class="code-header"[\s\S]*?<\/div>)?([\s\S]*?)<\/pre>/g,
    (_m, attrs: string, lang: string, body: string) =>
      `<div class="dc-code"><div class="dc-code-header"><span class="dc-code-lang">${lang === "plaintext" ? "TEXT" : lang}</span><button type="button" class="code-copy-btn" aria-label="复制代码" title="复制代码">复制</button></div><pre${attrs} data-language="${lang}">${body}</pre></div>`,
  );
}
