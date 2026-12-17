import type { APIRoute } from 'astro';
import sharp from 'sharp';
import { renderDefaultOgSvg } from '../../lib/og';

export const GET: APIRoute = async () => {
  const svg = renderDefaultOgSvg();
  const jpeg = await sharp(new TextEncoder().encode(svg)).jpeg({ quality: 86 }).toBuffer();

  return new Response(new Uint8Array(jpeg), {
    headers: {
      'Content-Type': 'image/jpeg',
      'Cache-Control': 'public, max-age=86400',
    },
  });
};
