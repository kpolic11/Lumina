import { jsPDF } from 'jspdf';
import html2canvas from 'html2canvas';
import { Chapter } from '../data/photographyContent';

export interface GeneratePdfOptions {
  chapter: Chapter;
  onProgress?: (status: string) => void;
}

/**
 * Converts an image URL to a base64 Data URL safely handling CORS
 */
export async function loadImageAsBase64(url: string): Promise<string | null> {
  return new Promise((resolve) => {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    img.onload = () => {
      try {
        const canvas = document.createElement('canvas');
        canvas.width = img.naturalWidth || img.width;
        canvas.height = img.naturalHeight || img.height;
        const ctx = canvas.getContext('2d');
        if (!ctx) {
          resolve(null);
          return;
        }
        ctx.drawImage(img, 0, 0);
        const dataUrl = canvas.toDataURL('image/jpeg', 0.9);
        resolve(dataUrl);
      } catch (err) {
        console.warn('Could not export canvas to dataUrl (CORS):', err);
        resolve(null);
      }
    };
    img.onerror = () => {
      console.warn('Failed to load image for PDF:', url);
      resolve(null);
    };
    img.src = url;
  });
}

/**
 * Generates an elegant, printable A4 PDF for a given photography chapter
 * using jsPDF and html2canvas.
 */
export async function generateChapterPdf({ chapter, onProgress }: GeneratePdfOptions): Promise<void> {
  onProgress?.('Προετοιμασία εκτυπώσιμου εγγράφου...');

  // 1. Preload image as base64 to prevent html2canvas taint/CORS issues
  onProgress?.('Επεξεργασία εικόνας κεφαλαίου...');
  const base64Image = await loadImageAsBase64(chapter.imageUrl);

  // 2. Build a dedicated offscreen A4-width print template element
  // A4 ratio: 210mm x 297mm. At 96 DPI, 210mm ≈ 794px width.
  const printContainer = document.createElement('div');
  printContainer.style.position = 'fixed';
  printContainer.style.left = '-9999px';
  printContainer.style.top = '0';
  printContainer.style.width = '794px';
  printContainer.style.backgroundColor = '#ffffff';
  printContainer.style.color = '#1c1917';
  printContainer.style.fontFamily = "'Plus Jakarta Sans', system-ui, -apple-system, sans-serif";
  printContainer.style.padding = '48px 56px';
  printContainer.style.boxSizing = 'border-box';
  printContainer.style.zIndex = '-9999';

  // Build HTML Content
  printContainer.innerHTML = `
    <div style="border-bottom: 2px solid #e7e5e4; padding-bottom: 16px; margin-bottom: 24px; display: flex; justify-content: space-between; align-items: flex-end;">
      <div>
        <div style="display: flex; align-items: center; gap: 8px;">
          <span style="background-color: #d97706; color: #ffffff; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 1px; padding: 3px 8px; border-radius: 4px;">
            LUMINA • 1826–2026
          </span>
          <span style="font-size: 12px; color: #78716c; font-family: monospace;">
            ${chapter.era}
          </span>
        </div>
        <div style="font-size: 11px; color: #a8a29e; margin-top: 4px;">
          Η Ιστορία & η Τέχνη της Φωτογραφίας
        </div>
      </div>
      <div style="text-align: right; font-family: monospace; font-size: 13px; font-weight: 700; color: #d97706;">
        ΚΕΦΑΛΑΙΟ 0${chapter.number}
      </div>
    </div>

    <!-- Title & Subtitle -->
    <div style="margin-bottom: 24px;">
      <h1 style="font-family: 'Cinzel', serif, Georgia; font-size: 26px; font-weight: 800; color: #1c1917; margin: 0 0 6px 0; line-height: 1.25;">
        ${chapter.title}
      </h1>
      <p style="font-family: 'Newsreader', Georgia, serif; font-style: italic; font-size: 16px; color: #b45309; margin: 0; line-height: 1.4;">
        ${chapter.subtitle}
      </p>
    </div>

    <!-- Featured Image -->
    ${
      base64Image
        ? `
      <div style="margin-bottom: 24px; border-radius: 8px; overflow: hidden; border: 1px solid #e7e5e4; background-color: #f5f5f4;">
        <img src="${base64Image}" alt="${chapter.title}" style="width: 100%; height: auto; max-height: 340px; object-fit: cover; display: block;" />
        <div style="padding: 8px 12px; font-size: 11px; font-style: italic; color: #78716c; text-align: center; background-color: #fafaf9; border-top: 1px solid #e7e5e4;">
          ${chapter.imageCaption}
        </div>
      </div>
    `
        : ''
    }

    <!-- Key Quote (if present) -->
    ${
      chapter.keyQuote
        ? `
      <div style="margin: 20px 0; padding: 14px 20px; background-color: #fef3c7; border-left: 4px solid #d97706; border-radius: 6px;">
        <blockquote style="margin: 0; font-family: 'Newsreader', Georgia, serif; font-style: italic; font-size: 14px; color: #78350f; line-height: 1.5;">
          «${chapter.keyQuote.text}»
        </blockquote>
        <div style="margin-top: 6px; font-size: 11px; font-weight: 700; color: #92400e; font-family: monospace;">
          — ${chapter.keyQuote.author}
        </div>
      </div>
    `
        : ''
    }

    <!-- Article Narrative Text -->
    <div style="font-family: 'Newsreader', Georgia, serif; font-size: 14px; line-height: 1.7; color: #292524;">
      ${chapter.fullText
        .map(
          (para, idx) => `
        <p style="margin: 0 0 14px 0; text-align: justify; ${
          idx === 0
            ? 'font-size: 14.5px;'
            : ''
        }">
          ${para}
        </p>
      `
        )
        .join('')}
    </div>

    <!-- Badges Section: Concepts & Figures -->
    <div style="margin-top: 28px; padding-top: 16px; border-top: 1px solid #e7e5e4; font-size: 11px;">
      <div style="margin-bottom: 8px; display: flex; flex-wrap: wrap; align-items: center; gap: 6px;">
        <strong style="color: #44403c;">Βασικές Έννοιες:</strong>
        ${chapter.keyConcepts
          .map(
            (c) => `
          <span style="background-color: #f5f5f4; color: #44403c; border: 1px solid #e7e5e4; padding: 2px 7px; border-radius: 4px;">
            ${c}
          </span>
        `
          )
          .join('')}
      </div>
      <div style="display: flex; flex-wrap: wrap; align-items: center; gap: 6px;">
        <strong style="color: #44403c;">Ιστορικά Πρόσωπα:</strong>
        ${chapter.historicalFigures
          .map(
            (f) => `
          <span style="background-color: #fef3c7; color: #92400e; border: 1px solid #fde68a; padding: 2px 7px; border-radius: 4px;">
            ${f}
          </span>
        `
          )
          .join('')}
      </div>
    </div>

    <!-- Footer -->
    <div style="margin-top: 32px; padding-top: 12px; border-top: 1px solid #e7e5e4; display: flex; justify-content: space-between; align-items: center; font-size: 10px; color: #a8a29e; font-family: monospace;">
      <span>Lumina: Η Ιστορία & η Τέχνη της Φωτογραφίας</span>
      <span>Σελίδα εκτύπωσης • ${new Date().toLocaleDateString('el-GR')}</span>
    </div>
  `;

  document.body.appendChild(printContainer);

  try {
    onProgress?.('Δημιουργία σελίδων PDF...');

    // 3. Render container with html2canvas
    const canvas = await html2canvas(printContainer, {
      scale: 2, // High resolution for crisp print output
      useCORS: true,
      allowTaint: false,
      backgroundColor: '#ffffff',
      logging: false,
    });

    onProgress?.('Σύνθεση εγγράφου jsPDF...');

    // 4. Initialize jsPDF in A4 portrait format (210 x 297 mm)
    const pdf = new jsPDF({
      orientation: 'portrait',
      unit: 'mm',
      format: 'a4',
      compress: true,
    });

    const pdfWidth = pdf.internal.pageSize.getWidth(); // 210 mm
    const pdfHeight = pdf.internal.pageSize.getHeight(); // 297 mm

    // Calculate dimensions
    const canvasWidth = canvas.width;
    const canvasHeight = canvas.height;
    const imgHeightInPdf = (canvasHeight * pdfWidth) / canvasWidth;

    let heightLeft = imgHeightInPdf;
    let position = 0;

    // Convert canvas to image
    const imgData = canvas.toDataURL('image/jpeg', 0.95);

    // First page
    pdf.addImage(imgData, 'JPEG', 0, position, pdfWidth, imgHeightInPdf);
    heightLeft -= pdfHeight;

    // Subsequent pages if article content is long
    while (heightLeft > 0) {
      position = heightLeft - imgHeightInPdf;
      pdf.addPage();
      pdf.addImage(imgData, 'JPEG', 0, position, pdfWidth, imgHeightInPdf);
      heightLeft -= pdfHeight;
    }

    onProgress?.('Λήψη αρχείου PDF...');

    // 5. Trigger download with formatted filename
    const cleanChapterName = chapter.id.replace(/[^a-zA-Z0-9_-]/g, '');
    const filename = `Lumina-Kefalaio-${chapter.number}-${cleanChapterName}.pdf`;
    pdf.save(filename);
  } finally {
    // Clean up temporary DOM element
    if (document.body.contains(printContainer)) {
      document.body.removeChild(printContainer);
    }
  }
}
