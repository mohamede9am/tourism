'use client';

import { useQuery } from '@tanstack/react-query';
import { useMemo } from 'react';
import { api } from '@/lib/dashboard/api';
import type { SavedPackage } from '@/lib/dashboard/content/types';
import { sellables, type Sellable } from '@/lib/dashboard/sellable';
import type { CatalogTour, Page } from '@/lib/dashboard/types';
import { useDash } from './providers';

/** Every tour and package in the catalogue. Empty until loaded, and a form that uses it still works while it is. */
export const useSellable = (): readonly Sellable[] => {
  const { locale } = useDash();
  const tours = useQuery({ queryKey: ['tours'], queryFn: () => api<Page<CatalogTour>>('/catalog/tours?limit=100') });
  const packages = useQuery({
    queryKey: ['packages'],
    queryFn: () => api<Page<SavedPackage>>('/packages?limit=100'),
  });
  return useMemo(
    () => sellables(tours.data?.items ?? [], packages.data?.items ?? [], locale),
    [tours.data, packages.data, locale],
  );
};
