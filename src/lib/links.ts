import { SERVICES, SECTORS } from '../config/site';

export function serviceBySlug(slug: string) {
  return SERVICES.find((s) => s.slug === slug);
}

export function sectorBySlug(slug: string) {
  return SECTORS.find((s) => s.slug === slug);
}

export function serviceHref(slug: string) {
  return `/${slug}`;
}

export function sectorHref(slug: string) {
  return `/sektor/${slug}`;
}

export function serviceTitle(slug: string) {
  return serviceBySlug(slug)?.title ?? slug;
}

export function sectorTitle(slug: string) {
  return sectorBySlug(slug)?.title ?? slug;
}
