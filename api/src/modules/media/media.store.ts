import { mkdir, readFile, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { isFileName, type MediaStore } from './media.types';

/** Photos in one folder on the server. Only names this module makes are touched, so no path can leave the folder. */
export class DiskMediaStore implements MediaStore {
  constructor(private readonly folder: string) {}

  private pathOf(name: string): string {
    if (!isFileName(name)) throw new Error('Not a media file name');
    return join(this.folder, name);
  }

  async write(name: string, data: Buffer): Promise<void> {
    await mkdir(this.folder, { recursive: true });
    await writeFile(this.pathOf(name), data);
  }

  async read(name: string): Promise<Buffer | null> {
    if (!isFileName(name)) return null;
    try {
      return await readFile(this.pathOf(name));
    } catch (error) {
      if ((error as NodeJS.ErrnoException).code === 'ENOENT') return null;
      throw error;
    }
  }

  async remove(name: string): Promise<void> {
    await rm(this.pathOf(name), { force: true });
  }
}

export class MemoryMediaStore implements MediaStore {
  private readonly files = new Map<string, Buffer>();

  async write(name: string, data: Buffer): Promise<void> {
    this.files.set(name, data);
  }

  async read(name: string): Promise<Buffer | null> {
    return this.files.get(name) ?? null;
  }

  async remove(name: string): Promise<void> {
    this.files.delete(name);
  }
}
