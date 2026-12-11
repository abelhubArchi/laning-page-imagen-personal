// Genera static/og.png (1200x630) a partir de static/og.svg
import sharp from 'sharp';
await sharp('static/og.svg').png().toFile('static/og.png');
console.log('static/og.png generado');
