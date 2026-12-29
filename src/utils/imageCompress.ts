const MAX_DATA_URL_LENGTH = 360000;

export async function compressImageToDataUrl(
  file: File,
  maxWidth = 960,
  initialQuality = 0.78
): Promise<string> {
  if (!file.type.startsWith('image/')) {
    throw new Error('Please choose a PNG, JPG, or WebP image file.');
  }

  const bitmapUrl = URL.createObjectURL(file);
  try {
    const img = await new Promise<HTMLImageElement>((resolve, reject) => {
      const el = new Image();
      el.onload = () => resolve(el);
      el.onerror = () => reject(new Error('Could not read the selected image.'));
      el.src = bitmapUrl;
    });

    const scale = Math.min(1, maxWidth / Math.max(img.width, 1));
    let targetW = Math.max(1, Math.round(img.width * scale));
    let targetH = Math.max(1, Math.round(img.height * scale));
    const canvas = document.createElement('canvas');
    const ctx = canvas.getContext('2d');
    if (!ctx) {
      throw new Error('Canvas image processing is unavailable.');
    }

    let quality = initialQuality;
    let dataUrl = '';

    for (let attempt = 0; attempt < 5; attempt++) {
      canvas.width = targetW;
      canvas.height = targetH;
      ctx.clearRect(0, 0, targetW, targetH);
      ctx.drawImage(img, 0, 0, targetW, targetH);

      dataUrl = canvas.toDataURL('image/webp', quality);
      if (!dataUrl.startsWith('data:image/webp')) {
        dataUrl = canvas.toDataURL('image/jpeg', quality);
      }

      if (dataUrl.length <= MAX_DATA_URL_LENGTH) {
        return dataUrl;
      }

      quality = Math.max(0.42, quality - 0.12);
      targetW = Math.max(320, Math.round(targetW * 0.82));
      targetH = Math.max(200, Math.round(targetH * 0.82));
    }

    throw new Error(
      'Image is still too large after compression. Try a smaller screenshot or paste an image URL.'
    );
  } finally {
    URL.revokeObjectURL(bitmapUrl);
  }
}
