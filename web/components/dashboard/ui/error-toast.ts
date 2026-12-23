import { toast } from 'sonner';
import { ApiError } from '@/lib/dashboard/api';

/** Says what went wrong in the screen's own words when it knows the code, and plainly when it does not. */
export const toastError = (error: unknown, words: Readonly<Record<string, string>>, fallback: string): void => {
  toast.error((error instanceof ApiError && words[error.code]) || fallback);
};
