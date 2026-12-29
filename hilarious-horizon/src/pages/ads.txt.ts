import type { APIRoute } from 'astro';
import { site } from '../config/site';

// Google checks this file before it pays for ads on the domain.
export const GET: APIRoute = () => {
  const { client } = site.adsense;
  return new Response(
    client ? `google.com, ${client.replace(/^ca-/, '')}, DIRECT, f08c47fec0942fa0\n` : '# No ad sellers yet\n'
  );
};
