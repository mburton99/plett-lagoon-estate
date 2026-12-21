// Reads src/data/documents.json and checks it at build time.
// If an entry is wrong (missing file or wrong file name), the build fails with a clear message
// instead of publishing a broken download link.
import { existsSync } from 'node:fs';
import { join } from 'node:path';
import raw from '../data/documents.json';

export interface SiteDocument {
  /** The name shown on the website, and the link text. */
  title: string;
  /** File name inside public/documents/, for example "estate-rules.pdf". */
  /** Leave as null for a placeholder: the name is shown but not linked until the PDF is added. */
  file: string | null;
}

export interface DocumentView extends SiteDocument {
  url: string | null;
}

const DOCS_DIR = join(process.cwd(), 'public', 'documents');

export function getDocuments(): DocumentView[] {
  return (raw as SiteDocument[]).map((doc) => {
    const label = `documents.json entry "${doc.title}"`;
    if (!doc.file) return { ...doc, url: null };
    if (!doc.file.toLowerCase().endsWith('.pdf')) {
      throw new Error(`${label}: "file" must be a .pdf file name, got "${doc.file}".`);
    }
    const path = join(DOCS_DIR, doc.file);
    if (!existsSync(path)) {
      throw new Error(`${label}: public/documents/${doc.file} does not exist. Add the PDF or fix the file name.`);
    }
    return {
      ...doc,
      url: `/documents/${doc.file}`,
    };
  });
}
