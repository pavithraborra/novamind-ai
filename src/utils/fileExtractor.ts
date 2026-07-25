import mammoth from 'mammoth';

/**
 * Clean raw text from binary garbage, ZIP header symbols, XML tags, etc.
 */
export function cleanExtractedText(raw: string): string {
  if (!raw) return '';

  return raw
    // Remove XML / HTML tags
    .replace(/<[^>]+>/g, ' ')
    // Remove ZIP / DOCX artifacts like [Content_Types].xml, word/document.xml
    .replace(/\[Content_Types\]\.xml/gi, '')
    .replace(/word\/[a-z0-9_.]+/gi, '')
    .replace(/_rels\/[a-z0-9_.]+/gi, '')
    .replace(/theme\/[a-z0-9_.]+/gi, '')
    // Remove non-printable control characters & null bytes
    .replace(/[\x00-\x08\x0B\x0C\x0E-\x1F\x7F-\x9F\uFFFD\u0000]/g, ' ')
    // Remove repeated non-alphanumeric noise strings like #p000*0000000
    .replace(/[#$%\^&*+=<>\\/|~]{2,}/g, ' ')
    // Normalize spaces
    .replace(/\s+/g, ' ')
    .trim();
}

/**
 * Extract clean plain text from Uploaded File (Word .docx, text, csv, etc.)
 */
export async function extractTextFromFile(file: File): Promise<string> {
  const fileName = file.name.toLowerCase();

  try {
    // 1. Handle Word (.docx) files using mammoth
    if (fileName.endsWith('.docx') || file.type === 'application/vnd.openxmlformats-officedocument.wordprocessingml.document') {
      const arrayBuffer = await file.arrayBuffer();
      const result = await mammoth.extractRawText({ arrayBuffer });
      const cleaned = cleanExtractedText(result.value);
      if (cleaned.length > 10) return cleaned;
    }

    // 2. Text / CSV / JSON / MD / Code files
    if (
      fileName.endsWith('.txt') ||
      fileName.endsWith('.csv') ||
      fileName.endsWith('.json') ||
      fileName.endsWith('.md') ||
      fileName.endsWith('.html') ||
      fileName.endsWith('.js') ||
      fileName.endsWith('.ts') ||
      file.type.startsWith('text/')
    ) {
      const text = await file.text();
      return cleanExtractedText(text);
    }

    // 3. Fallback for PDF or other binary files: read text and strip binary noise
    const rawText = await file.text();
    const cleaned = cleanExtractedText(rawText);

    if (cleaned.length > 20) {
      return cleaned;
    }

    // Default readable name fallback if binary cannot be parsed
    return `Document: ${file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ')}`;
  } catch (err) {
    console.warn('File extraction error:', err);
    return `Document: ${file.name.replace(/\.[^/.]+$/, '').replace(/[-_]/g, ' ')}`;
  }
}
