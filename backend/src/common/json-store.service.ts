import { Injectable } from '@nestjs/common';
import { readFileSync, writeFileSync, existsSync, mkdirSync } from 'fs';
import { join } from 'path';

@Injectable()
export class JsonStoreService {
  private readonly dataDir = join(__dirname, '..', '..', 'data');

  read<T>(filename: string): T {
    const filePath = join(this.dataDir, filename);
    if (!existsSync(filePath)) {
      this.write(filename, [] as unknown as T);
    }
    const raw = readFileSync(filePath, 'utf-8');
    return JSON.parse(raw) as T;
  }

  write<T>(filename: string, data: T): void {
    if (!existsSync(this.dataDir)) {
      mkdirSync(this.dataDir, { recursive: true });
    }
    const filePath = join(this.dataDir, filename);
    writeFileSync(filePath, JSON.stringify(data, null, 2), 'utf-8');
  }
}
