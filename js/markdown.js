import { marked } from "https://cdn.jsdelivr.net/npm/marked/lib/marked.esm.js";
import DOMPurify from "https://cdn.jsdelivr.net/npm/dompurify/+esm";

marked.setOptions({
    gfm: true,
    breaks: true
});

export function renderMarkdown() {
    document.querySelectorAll(".markdown").forEach(element => {
        const markdown = element.textContent.trim();

        element.innerHTML = DOMPurify.sanitize(
            marked.parse(markdown)
        );
    });
}