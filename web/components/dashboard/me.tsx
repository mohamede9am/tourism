'use client';

import { createContext, useContext, type ReactNode } from 'react';
import type { Me } from '@/lib/dashboard/team/types';
import { allows, type Need } from './nav';

const Context = createContext<Me | null>(null);

export function MeProvider({ me, children }: { me: Me; children: ReactNode }) {
  return <Context.Provider value={me}>{children}</Context.Provider>;
}

/** The person signed in, with what their role may read and change. */
export const useMe = (): Me => {
  const me = useContext(Context);
  if (!me) throw new Error('useMe must be used inside the signed-in area');
  return me;
};

/** Whether to show something. The API refuses it anyway; this only saves the person a dead end. */
export const useCan = (): ((need: Need) => boolean) => {
  const me = useMe();
  return (need) => allows(me, need);
};
