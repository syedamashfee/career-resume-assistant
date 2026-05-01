import mammoth from "mammoth";

const supportedMimeTypes = new Set([
  "text/plain",
  "text/markdown",
  "application/pdf",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
]);

function normalizeResumeText(text: string) {
  return text
    .replace(/\r\n/g, "\n")
    .replace(/\n{3,}/g, "\n\n")
    .trim();
}

async function parsePdf(file: File) {
  const pdfjs = await import("pdfjs-dist/legacy/build/pdf.mjs");
  const arrayBuffer = await file.arrayBuffer();
  const pdf = await pdfjs.getDocument({
    data: new Uint8Array(arrayBuffer),
  }).promise;

  const pages: string[] = [];

  for (let pageIndex = 1; pageIndex <= pdf.numPages; pageIndex += 1) {
    const page = await pdf.getPage(pageIndex);
    const content = await page.getTextContent();
    const text = content.items
      .map((item) => ("str" in item ? item.str : ""))
      .join(" ");
    pages.push(text);
  }

  return normalizeResumeText(pages.join("\n\n"));
}

async function parseDocx(file: File) {
  const { value } = await mammoth.extractRawText({
    arrayBuffer: await file.arrayBuffer(),
  });

  return normalizeResumeText(value);
}

export async function extractTextFromResume(file: File) {
  const extension = file.name.split(".").pop()?.toLowerCase();
  const isSupportedExtension = ["txt", "md", "pdf", "docx"].includes(
    extension ?? "",
  );

  if (!supportedMimeTypes.has(file.type) && !isSupportedExtension) {
    throw new Error("Unsupported file type. Use PDF, DOCX, TXT, or MD.");
  }

  if (extension === "pdf" || file.type === "application/pdf") {
    return parsePdf(file);
  }

  if (
    extension === "docx" ||
    file.type ===
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
  ) {
    return parseDocx(file);
  }

  return normalizeResumeText(await file.text());
}
