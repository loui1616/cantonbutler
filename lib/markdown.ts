function inline(text: string) {
  const escaped = text.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  const linked = escaped.replace(/\[([^\]]+)\]\(([^)]+)\)/g, (_match, label: string, href: string) => {
    const safe =
      href.startsWith("/") || href.startsWith("https://") || href.startsWith("mailto:") ? href : "#";
    return `<a class="link-quiet" href="${safe}">${label}</a>`;
  });
  return linked.replace(/\*\*([^*]+)\*\*/g, "<strong>$1</strong>");
}

function renderBlock(block: string) {
  const lines = block.split("\n");
  const image = lines.length === 1 ? lines[0].match(/^!\[([^\]]*)\]\((\/photos\/[a-z0-9.-]+\.jpg)\)$/) : null;
  if (image) {
    const alt = image[1].replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/"/g, "&quot;");
    return `<figure><img src="${image[2]}" alt="${alt}" /></figure>`;
  }
  if (lines.length > 0 && lines.every((line) => line.startsWith("## "))) {
    return lines.map((line) => `<h2>${inline(line.slice(3))}</h2>`).join("");
  }
  if (lines.length > 0 && lines.every((line) => line.startsWith("- "))) {
    return `<ul>${lines.map((line) => `<li>${inline(line.slice(2))}</li>`).join("")}</ul>`;
  }
  return `<p>${inline(lines.join(" "))}</p>`;
}

export function markdownToHtml(source: string) {
  return source
    .replace(/\r\n/g, "\n")
    .trim()
    .split(/\n{2,}/)
    .filter(Boolean)
    .map(renderBlock)
    .join("\n");
}
