"use client";

/**
 * Render an article element to a PDF and trigger download.
 * Uses html2canvas-pro (handles modern CSS like oklch better than html2canvas)
 * + jsPDF, both loaded on demand to keep the homepage bundle small.
 */

const STRIP_SELECTORS = [
  ".post__back",
  ".post__toolbar",
  ".post__share-bottom",
  ".post__tags",
  ".toc",
];

async function renderArticleToPdf(article: HTMLElement, slug: string): Promise<void> {
  const [{ default: jsPDF }, html2canvasMod] = await Promise.all([
    import("jspdf"),
    import("html2canvas-pro"),
  ]);
  const html2canvas = html2canvasMod.default;

  // Clone if the node is already on the page so the visible article never flashes.
  // If it was built from a parsed string (detached), use it directly.
  const isAttached = document.body.contains(article);
  const node = isAttached ? (article.cloneNode(true) as HTMLElement) : article;

  const width = isAttached
    ? article.getBoundingClientRect().width
    : Math.min(window.innerWidth - 32, 1100);

  const sandbox = document.createElement("div");
  sandbox.style.cssText = [
    "position: fixed",
    "left: -100000px",
    "top: 0",
    `width: ${width}px`,
    "pointer-events: none",
    "background: #ffffff",
    "z-index: -1",
  ].join("; ");

  node.classList.add("pdf-capture");
  STRIP_SELECTORS.forEach((sel) => {
    node.querySelectorAll<HTMLElement>(sel).forEach((el) => el.remove());
  });

  sandbox.appendChild(node);
  document.body.appendChild(sandbox);

  try {
    const canvas = await html2canvas(node, {
      backgroundColor: "#ffffff",
      scale: 2,
      useCORS: true,
      logging: false,
      windowWidth: node.scrollWidth,
      windowHeight: node.scrollHeight,
    });

    const imgData = canvas.toDataURL("image/jpeg", 0.95);
    const pdf = new jsPDF({ orientation: "p", unit: "mm", format: "a4" });

    const pageWidth = pdf.internal.pageSize.getWidth();
    const pageHeight = pdf.internal.pageSize.getHeight();

    const imgWidth = pageWidth;
    const imgHeight = (canvas.height * imgWidth) / canvas.width;

    let heightLeft = imgHeight;
    let position = 0;

    pdf.addImage(imgData, "JPEG", 0, position, imgWidth, imgHeight);
    heightLeft -= pageHeight;

    while (heightLeft > 0) {
      position = heightLeft - imgHeight;
      pdf.addPage();
      pdf.addImage(imgData, "JPEG", 0, position, imgWidth, imgHeight);
      heightLeft -= pageHeight;
    }

    pdf.save(`${slug || "matchgenes-nugget"}.pdf`);
  } catch (err) {
    console.error("[pdf] generation failed:", err);
  } finally {
    sandbox.remove();
  }
}

/** Capture the article currently on the page (the nugget detail route). */
export async function downloadCurrentArticleAsPdf(slug: string): Promise<void> {
  const article = document.querySelector<HTMLElement>("article.post");
  if (!article) {
    console.warn("[pdf] no article element on page");
    return;
  }
  return renderArticleToPdf(article, slug);
}

/**
 * Fetch the nugget detail page server-side, extract its article element,
 * and render it to PDF - without navigating the user away. Used from the
 * homepage card "Download PDF" button.
 */
export async function downloadNuggetBySlug(slug: string): Promise<void> {
  try {
    const res = await fetch(`/nuggets/${encodeURIComponent(slug)}`, {
      credentials: "same-origin",
    });
    if (!res.ok) {
      console.warn("[pdf] failed to fetch nugget page", res.status);
      return;
    }
    const html = await res.text();
    const doc = new DOMParser().parseFromString(html, "text/html");
    const fetched = doc.querySelector<HTMLElement>("article.post");
    if (!fetched) {
      console.warn("[pdf] no article element in fetched page");
      return;
    }
    const imported = document.importNode(fetched, true) as HTMLElement;
    return renderArticleToPdf(imported, slug);
  } catch (err) {
    console.error("[pdf] download failed:", err);
  }
}
