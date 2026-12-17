/*
 * Prepara una foto para la web: copia de 720 px para la galería
 * y otra de hasta 1400 px para el visor, en WebP (JPEG si el navegador no sabe hacer WebP).
 */

const SMALL = 720;
const LARGE = 1400;

async function decode(file) {
  if (!file.type.startsWith("image/")) throw new Error("Ese archivo no es una imagen. Usa JPG, PNG o WebP.");
  try {
    return await createImageBitmap(file, { imageOrientation: "from-image" });
  } catch {
    throw new Error("No se pudo leer la imagen. Prueba a guardarla como JPG o PNG y súbela otra vez.");
  }
}

/* Reduce a la mitad por pasos para que el resultado no quede pixelado. */
function resize(source, width, height) {
  let current = source;
  let w = source.width;
  let h = source.height;
  while (w / 2 >= width) {
    w = Math.round(w / 2);
    h = Math.round(h / 2);
    current = draw(current, w, h);
  }
  return draw(current, width, height);
}

function draw(source, width, height) {
  const canvas = document.createElement("canvas");
  canvas.width = width;
  canvas.height = height;
  const ctx = canvas.getContext("2d");
  ctx.imageSmoothingEnabled = true;
  ctx.imageSmoothingQuality = "high";
  ctx.drawImage(source, 0, 0, width, height);
  return canvas;
}

function encode(canvas) {
  return new Promise((resolve, reject) => {
    canvas.toBlob((webp) => {
      if (webp && webp.type === "image/webp") return resolve({ blob: webp, ext: "webp" });
      canvas.toBlob((jpg) => (jpg ? resolve({ blob: jpg, ext: "jpg" }) : reject(new Error("El navegador no pudo comprimir la imagen."))), "image/jpeg", 0.86);
    }, "image/webp", 0.84);
  });
}

export async function prepararImagen(file) {
  const bitmap = await decode(file);
  const ratio = bitmap.height / bitmap.width;
  const smallH = Math.round(SMALL * ratio);
  const small = await encode(resize(bitmap, SMALL, smallH));
  const result = { ancho: SMALL, alto: smallH, chico: small, original: { ancho: bitmap.width, alto: bitmap.height } };
  if (bitmap.width > SMALL * 1.15) {
    const w = Math.min(LARGE, bitmap.width);
    result.grande = await encode(resize(bitmap, w, Math.round(w * ratio)));
    result.anchoGrande = w;
  }
  bitmap.close?.();
  return result;
}
