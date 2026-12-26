import type { APIRoute } from 'astro';
import { local } from '../data/site';
export const GET: APIRoute = ({ site }) =>
  new Response(import.meta.env.PUBLIC_SITE_PREVIEW === 'true'
    ? 'User-agent: *\nDisallow: /\n'
    : 'User-agent: *\nAllow: /\nSitemap: ' + new URL(local('sitemap-index.xml'), site).href + '\n',
    { headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
