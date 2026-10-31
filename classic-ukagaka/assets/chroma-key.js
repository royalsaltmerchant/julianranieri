document.querySelectorAll('img[data-chroma-key]').forEach((image) => {
  const removeKey = () => {
    const key = image.dataset.chromaKey.match(/^#([\da-f]{6})$/i)?.[1];
    if (!key) return;
    const red = Number.parseInt(key.slice(0, 2), 16);
    const green = Number.parseInt(key.slice(2, 4), 16);
    const blue = Number.parseInt(key.slice(4, 6), 16);
    const canvas = document.createElement('canvas');
    canvas.width = image.naturalWidth;
    canvas.height = image.naturalHeight;
    const context = canvas.getContext('2d');
    context.drawImage(image, 0, 0);
    const pixels = context.getImageData(0, 0, canvas.width, canvas.height);
    for (let index = 0; index < pixels.data.length; index += 4) {
      if (pixels.data[index] === red && pixels.data[index + 1] === green && pixels.data[index + 2] === blue) pixels.data[index + 3] = 0;
    }
    context.putImageData(pixels, 0, 0);
    image.replaceWith(canvas);
  };
  if (image.complete) removeKey(); else image.addEventListener('load', removeKey, { once: true });
});
