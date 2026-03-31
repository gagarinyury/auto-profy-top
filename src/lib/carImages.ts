const availableCarImages = new Set<string>([
  '/images/cars/audi-a5-1.webp',
  '/images/cars/audi-a5.webp',
  '/images/cars/bmw-116-1.webp',
  '/images/cars/bmw-216-1.webp',
  '/images/cars/bmw-x1-1.webp',
  '/images/cars/bmw-x1.webp',
  '/images/cars/citroen-ami-1.webp',
  '/images/cars/citroen-ds3-1.webp',
  '/images/cars/citroen-ds3-cab-1.webp',
  '/images/cars/citroen-ds7-1.webp',
  '/images/cars/citroen-jumper-1.webp',
  '/images/cars/citroen-jumper-2.webp',
  '/images/cars/citroen-jumper-3.webp',
  '/images/cars/citroen-jumper.webp',
  '/images/cars/hongqi-h9-1.webp',
  '/images/cars/hongqi-h9.webp',
  '/images/cars/jaguar-fpace-1.webp',
  '/images/cars/jaguar-fpace.webp',
  '/images/cars/land-rover-discovery-1.webp',
  '/images/cars/mercedes-c220-1.webp',
  '/images/cars/mercedes-c220.webp',
  '/images/cars/mercedes-e300-gold-1.webp',
  '/images/cars/mercedes-e300-gold-2.webp',
  '/images/cars/mercedes-e300-gold-3.webp',
  '/images/cars/mercedes-e300-gold.webp',
  '/images/cars/mercedes-g500-1.webp',
  '/images/cars/mercedes-g500.webp',
  '/images/cars/mercedes-slk350-1.webp',
  '/images/cars/mercedes-slk350.webp',
  '/images/cars/mercedes-v300d-1.webp',
  '/images/cars/mercedes-v300d.webp',
  '/images/cars/mini-countryman-1.webp',
  '/images/cars/mini-countryman.webp',
  '/images/cars/peugeot-208-1.webp',
  '/images/cars/peugeot-3008-1.webp',
  '/images/cars/peugeot-3008.webp',
  '/images/cars/porsche-911-1.webp',
  '/images/cars/porsche-911-2.webp',
  '/images/cars/porsche-911-3.webp',
  '/images/cars/porsche-911.webp',
  '/images/cars/range-rover-sport-1.webp',
  '/images/cars/range-rover-sport-2.webp',
  '/images/cars/range-rover-sport-3.webp',
  '/images/cars/range-rover-sport.webp',
  '/images/cars/range-rover-vogue-1.webp',
  '/images/cars/range-rover-vogue.webp',
  '/images/cars/renault-master-1.webp',
  '/images/cars/renault-trafic-1.webp',
  '/images/cars/renault-trafic.webp',
  '/images/cars/scooter-50cc-1.webp',
  '/images/cars/suzuki-sx4-1.webp',
  '/images/cars/volvo-c70-1.webp',
]);

export function withBasePath(assetPath: string) {
  const normalizedPath = assetPath.replace(/^\/+/, '');
  const baseUrl = import.meta.env.BASE_URL || '/';
  const normalizedBaseUrl = baseUrl.endsWith('/') ? baseUrl : `${baseUrl}/`;

  return `${normalizedBaseUrl}${normalizedPath}`;
}

export function optimizeImagePath(imagePath: string) {
  const optimizedPath = imagePath.replace(/\.png$/i, '.webp');

  return withBasePath(optimizedPath);
}

export function resolveCarImages(images: string[]) {
  const optimizedImages = images.map((image) => image.replace(/\.png$/i, '.webp'));
  const fallbackImage = optimizedImages.find((image) => availableCarImages.has(image));

  if (!fallbackImage) {
    return optimizedImages.map(withBasePath);
  }

  return Array.from(
    new Set(
      optimizedImages.map((image) => (
        availableCarImages.has(image) ? image : fallbackImage
      ))
    )
  ).map(withBasePath);
}
