import MarkdownIt from "markdown-it";

const md = new MarkdownIt();

export function renderMarkdownToHTML(markdownText) {
  return md.render(markdownText);
}