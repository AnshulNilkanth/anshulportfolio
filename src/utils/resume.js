import { PROFILE } from '../data/profile';

/**
 * Attempts to download the real resume PDF from /resume/Anshul_Nilkanth_Resume.pdf.
 * Avoids silently downloading Vite's HTML SPA fallback if the PDF has not been added yet.
 */
export async function downloadResume(onMissing) {
  try {
    const response = await fetch(PROFILE.resumePath, { method: 'HEAD' });
    const contentType = response.headers.get('content-type') || '';

    if (!response.ok || contentType.includes('text/html')) {
      onMissing?.();
      return;
    }

    const link = document.createElement('a');
    link.href = PROFILE.resumePath;
    link.download = PROFILE.resumeFileName;
    document.body.appendChild(link);
    link.click();
    link.remove();
  } catch {
    onMissing?.();
  }
}
