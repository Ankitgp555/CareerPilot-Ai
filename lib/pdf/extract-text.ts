import { getDocumentProxy, extractText } from "unpdf";

export async function extractResumeText(buffer: Buffer) {
  const pdf = await getDocumentProxy(new Uint8Array(buffer));

  const { text } = await extractText(pdf, {
    mergePages: true,
  });

  return text;
}