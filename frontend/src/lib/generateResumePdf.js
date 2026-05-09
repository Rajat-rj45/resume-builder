import { jsPDF } from "jspdf";

const EXPORT_WIDTH = 794;
const PDF_MARGIN = 8;

function sanitizeFileName(value) {
  return (value || "resume").replace(/[<>:"/\\|?*\x00-\x1F]/g, "").trim() || "resume";
}

function waitForFrame() {
  return new Promise((resolve) => window.requestAnimationFrame(() => resolve()));
}

function createExportNode(sourceElement) {
  const container = document.createElement("div");
  const clone = sourceElement.cloneNode(true);

  container.className = "resume-export-shell";
  container.setAttribute("aria-hidden", "true");
  clone.classList.add("pdf-export-mode");

  container.style.position = "fixed";
  container.style.left = "-10000px";
  container.style.top = "0";
  container.style.width = `${EXPORT_WIDTH}px`;
  container.style.padding = "0";
  container.style.margin = "0";
  container.style.background = "#ffffff";
  container.style.zIndex = "-1";
  container.style.overflow = "visible";

  clone.style.width = `${EXPORT_WIDTH}px`;
  clone.style.maxWidth = `${EXPORT_WIDTH}px`;
  clone.style.margin = "0";
  clone.style.minHeight = "auto";
  clone.style.boxShadow = "none";
  clone.style.borderRadius = "0";
  clone.style.border = "0";
  clone.style.transform = "none";
  clone.style.opacity = "1";

  container.appendChild(clone);
  document.body.appendChild(container);

  return { container, clone };
}

function createPageCanvas(sourceCanvas, offsetY, sliceHeight) {
  const pageCanvas = document.createElement("canvas");
  const context = pageCanvas.getContext("2d");

  pageCanvas.width = sourceCanvas.width;
  pageCanvas.height = sliceHeight;

  context.fillStyle = "#ffffff";
  context.fillRect(0, 0, pageCanvas.width, pageCanvas.height);
  context.drawImage(
    sourceCanvas,
    0,
    offsetY,
    sourceCanvas.width,
    sliceHeight,
    0,
    0,
    sourceCanvas.width,
    sliceHeight
  );

  return pageCanvas;
}

export async function generateResumePdf(resume, sourceElement) {
  if (!sourceElement) {
    throw new Error("Resume preview not found.");
  }

  const { default: html2canvas } = await import("html2canvas");
  const { container, clone } = createExportNode(sourceElement);

  try {
    if (document.fonts?.ready) {
      await document.fonts.ready;
    }

    await waitForFrame();
    await waitForFrame();

    const contentWidth = clone.scrollWidth || EXPORT_WIDTH;
    const contentHeight = clone.scrollHeight || clone.offsetHeight;

    if (!contentWidth || !contentHeight) {
      throw new Error("Resume preview is empty.");
    }

    const canvas = await html2canvas(clone, {
      backgroundColor: "#ffffff",
      scale: Math.max(2, Math.min(window.devicePixelRatio || 1, 3)),
      useCORS: true,
      logging: false,
      width: contentWidth,
      height: contentHeight,
      windowWidth: contentWidth,
      scrollX: 0,
      scrollY: 0
    });

    const pdf = new jsPDF({ orientation: "p", unit: "mm", format: "a4" });
    const pageWidth = pdf.internal.pageSize.getWidth() - PDF_MARGIN * 2;
    const pageHeight = pdf.internal.pageSize.getHeight() - PDF_MARGIN * 2;
    const pageCanvasHeight = Math.floor((pageHeight / pageWidth) * canvas.width);

    let offsetY = 0;
    let pageNumber = 0;

    while (offsetY < canvas.height) {
      const sliceHeight = Math.min(pageCanvasHeight, canvas.height - offsetY);
      const pageCanvas = createPageCanvas(canvas, offsetY, sliceHeight);
      const imageData = pageCanvas.toDataURL("image/png");
      const renderedHeight = (sliceHeight * pageWidth) / canvas.width;

      if (pageNumber > 0) {
        pdf.addPage();
      }

      pdf.addImage(imageData, "PNG", PDF_MARGIN, PDF_MARGIN, pageWidth, renderedHeight, undefined, "FAST");

      offsetY += sliceHeight;
      pageNumber += 1;
    }

    pdf.save(`${sanitizeFileName(resume.personalInfo?.fullName)}.pdf`);
  } finally {
    container.remove();
  }
}
