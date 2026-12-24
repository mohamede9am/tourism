'use client';

import { useMutation, useQueryClient } from '@tanstack/react-query';
import { ImageUp } from 'lucide-react';
import { useEffect, useState, type DragEvent, type FormEvent } from 'react';
import { toast } from 'sonner';
import { api, query, upload } from '@/lib/dashboard/api';
import type { Choice, MediaItem } from '@/lib/dashboard/content/types';
import { useDash } from '../providers';
import { Button } from '../ui/button';
import { ChoiceList } from '../ui/choice-list';
import { toastError } from '../ui/error-toast';
import { Field, Input } from '../ui/field';
import { mediaSrc } from './file-url';

const ACCEPT = 'image/jpeg,image/png,image/webp,image/avif';

function FileDrop({ file, onFile }: { file: File | null; onFile: (file: File) => void }) {
  const { t } = useDash();
  const [src, setSrc] = useState<string | null>(null);
  useEffect(() => {
    if (!file) return undefined;
    const url = URL.createObjectURL(file);
    setSrc(url);
    return () => URL.revokeObjectURL(url);
  }, [file]);
  const drop = (event: DragEvent) => {
    event.preventDefault();
    const dropped = event.dataTransfer.files[0];
    if (dropped) onFile(dropped);
  };
  return (
    <label
      onDragOver={(event) => event.preventDefault()}
      onDrop={drop}
      className="grid min-h-44 cursor-pointer place-items-center overflow-hidden rounded-2xl border border-dashed border-line bg-canvas text-center text-sm text-muted transition-colors focus-within:border-primary hover:border-primary"
    >
      {src ? (
        <img src={src} alt="" className="max-h-72 w-full object-contain" />
      ) : (
        <span className="grid justify-items-center gap-2 p-6">
          <ImageUp size={26} aria-hidden="true" />
          {t.media.chooseFile}
        </span>
      )}
      <input
        type="file"
        accept={ACCEPT}
        className="sr-only"
        aria-label={t.media.file}
        onChange={(event) => {
          const chosen = event.target.files?.[0];
          if (chosen) onFile(chosen);
        }}
      />
    </label>
  );
}

interface PhotoFormProps {
  /** The photo being edited; undefined for an upload. */
  readonly item: MediaItem | undefined;
  readonly pages: readonly Choice[];
  readonly onDone: () => void;
}

interface Words {
  readonly ar: string;
  readonly en: string;
  readonly origin: string;
}
const wordsOf = (item: MediaItem | undefined): Words =>
  item ? { ...item.alt, origin: item.origin } : { ar: '', en: '', origin: '' };

const useSavePhoto = (item: MediaItem | undefined, onDone: () => void) => {
  const { t } = useDash();
  const client = useQueryClient();
  return useMutation({
    mutationFn: ({ file, words, pages }: { file: File | null; words: Words; pages: readonly string[] }) => {
      const { origin, ...alt } = words;
      if (item) return api(`/media/${item.id}`, { method: 'PATCH', body: { alt, origin, pages } });
      const details = query({ altAr: alt.ar, altEn: alt.en, origin, pages: pages.join(',') });
      return upload(`/media${details}`, file as File);
    },
    onSuccess: async () => {
      await client.invalidateQueries({ queryKey: ['media'] });
      toast.success(t.common.saved);
      onDone();
    },
    onError: (error) => toastError(error, t.media.errors, t.common.failed),
  });
};

/** What the photo shows, in both languages, and where it came from. */
function WordFields({ words, onChange }: { words: Words; onChange: (words: Words) => void }) {
  const { t } = useDash();
  const fields = [
    { name: 'ar', label: t.media.altAr, dir: 'rtl' },
    { name: 'en', label: t.media.altEn, dir: 'ltr' },
  ] as const;
  return (
    <>
      <p className="text-xs text-muted">{t.media.islamic}</p>
      {fields.map(({ name, label, dir }) => (
        <Field key={name} label={label}>
          <Input
            dir={dir}
            required
            minLength={3}
            maxLength={240}
            value={words[name]}
            onChange={(event) => onChange({ ...words, [name]: event.target.value })}
          />
        </Field>
      ))}
      <Field label={t.media.origin}>
        <Input
          maxLength={240}
          value={words.origin}
          onChange={(event) => onChange({ ...words, origin: event.target.value })}
        />
      </Field>
    </>
  );
}

/** Uploads a photo or changes its words. A photo is always described in both languages before it is stored. */
export function PhotoForm({ item, pages, onDone }: PhotoFormProps) {
  const { t } = useDash();
  const [file, setFile] = useState<File | null>(null);
  const [words, setWords] = useState(() => wordsOf(item));
  const [shown, setShown] = useState<string[]>([...(item?.pages ?? [])]);
  const save = useSavePhoto(item, onDone);
  const submit = (event: FormEvent) => {
    event.preventDefault();
    save.mutate({ file, words, pages: shown });
  };
  const action = item ? t.common.save : t.media.upload;
  return (
    <form onSubmit={submit} className="space-y-4">
      {item ? (
        <img src={mediaSrc(item.file)} alt="" className="max-h-64 w-full rounded-2xl object-contain" />
      ) : (
        <FileDrop file={file} onFile={setFile} />
      )}
      <WordFields words={words} onChange={setWords} />
      <ChoiceList label={t.media.pages} choices={pages} value={shown} onChange={setShown} />
      <div className="flex justify-end gap-2 pt-2">
        <Button variant="quiet" onClick={onDone}>
          {t.common.cancel}
        </Button>
        <Button type="submit" disabled={save.isPending || (!item && !file)}>
          {save.isPending ? t.media.uploading : action}
        </Button>
      </div>
    </form>
  );
}
