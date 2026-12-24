'use client';

import { keepPreviousData, useQuery } from '@tanstack/react-query';
import { api, query } from '@/lib/dashboard/api';
import type { MediaItem } from '@/lib/dashboard/content/types';
import type { Page } from '@/lib/dashboard/types';
import { mediaSrc } from './file-url';
import type { GridPhoto } from './photo-grid';

export const useLibrary = (search: string) =>
  useQuery({
    queryKey: ['media', search],
    queryFn: () => api<Page<MediaItem>>(`/media${query({ limit: 100, search })}`),
    placeholderData: keepPreviousData,
  });

export const asGridPhoto = (item: MediaItem, locale: 'ar' | 'en'): GridPhoto => ({
  ref: `library:${item.id}`,
  src: mediaSrc(item.file),
  alt: item.alt[locale],
});
