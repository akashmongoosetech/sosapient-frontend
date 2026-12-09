/**
 * Lazy loaders for the export-only libraries (jsPDF, jspdf-autotable, xlsx).
 *
 * These three together form the ~726 KB `docs` chunk. They were statically
 * imported by admin tables AND by certificateExport.ts (used by the public
 * /verify page), which put the whole chunk into the modulepreload graph of
 * every route. Loading them on demand inside the export click handlers keeps
 * them out of the initial page load entirely.
 *
 * Modules are cached after the first import so repeated exports don't re-fetch.
 */

let pdfLibs: Promise<{ jsPDF: typeof import('jspdf').default; autoTable: typeof import('jspdf-autotable').default }> | null = null;
let xlsxLib: Promise<typeof import('xlsx')> | null = null;

/** Returns { jsPDF, autoTable } — call at the start of a PDF export handler. */
export function loadPdfLibs() {
  if (!pdfLibs) {
    pdfLibs = Promise.all([import('jspdf'), import('jspdf-autotable')]).then(
      ([jspdf, autotable]) => ({ jsPDF: jspdf.default, autoTable: autotable.default }),
    );
  }
  return pdfLibs;
}

/** Returns the XLSX namespace — call at the start of an Excel export handler. */
export function loadXlsx() {
  if (!xlsxLib) xlsxLib = import('xlsx');
  return xlsxLib;
}
