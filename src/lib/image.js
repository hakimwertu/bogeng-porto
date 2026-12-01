// Kecilkan foto sebelum upload supaya kuota gratis (Supabase 1 GB / IndexedDB) awet.
export async function compressImage(file, { maxSize = 2000, quality = 0.84 } = {}) {
  if (!file.type.startsWith('image/') || file.type === 'image/gif' || file.type === 'image/svg+xml') return file;
  try {
    const bmp = await createImageBitmap(file);
    const scale = Math.min(1, maxSize / Math.max(bmp.width, bmp.height));
    const w = Math.round(bmp.width * scale);
    const h = Math.round(bmp.height * scale);
    const canvas = document.createElement('canvas');
    canvas.width = w;
    canvas.height = h;
    canvas.getContext('2d').drawImage(bmp, 0, 0, w, h);
    const blob = await new Promise((r) => canvas.toBlob(r, 'image/webp', quality));
    if (!blob || blob.size >= file.size) return file;
    const name = file.name.replace(/\.[^.]+$/, '') + '.webp';
    return new File([blob], name, { type: 'image/webp' });
  } catch {
    return file;
  }
}

// Ambil tanggal foto dari metadata file (lastModified) sebagai default.
export function fileDate(file) {
  try {
    return new Date(file.lastModified).toISOString().slice(0, 10);
  } catch {
    return '';
  }
}
