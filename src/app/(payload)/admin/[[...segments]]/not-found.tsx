import { NotFoundPage } from '@payloadcms/next/views';
import type { Metadata } from 'next';
import config from '@payload-config';
import { importMap } from '../importMap';

export async function generateMetadata(): Promise<Metadata> {
  return { title: 'Not Found — Dimenlux Admin' };
}

export default function NotFound() {
  return NotFoundPage({
    config,
    importMap,
    params: Promise.resolve({ segments: ['not-found'] }),
    searchParams: Promise.resolve({}),
  });
}
