import { isBrowser } from '@revoke.cash/core/utils';
import type { IndexableType, IndexableTypeArrayReadonly, Table } from 'dexie';
import { CacheError, type ICache } from '../ICache';

export default abstract class AbstractDexieCache<T, K extends IndexableType> implements ICache<T, K> {
  table: Table<T> | null = null;
  private initPromise: Promise<void> | null = null;

  isInitialized(): boolean {
    return this.table !== null;
  }

  async initialize(): Promise<void> {
    // Ensure we only initialize once, even with concurrent calls
    if (this.isInitialized()) return;
    if (this.initPromise) return this.initPromise;
    if (!isBrowser()) throw new Error('DexieCache is only available in browser environment');

    // This is where the dynamic import happens
    this.initPromise = this.initializeDatabaseTable().then((table) => {
      this.table = table;
    });

    return this.initPromise;
  }

  abstract initializeDatabaseTable(): Promise<Table<T>>;

  private async getTable(): Promise<Table<T>> {
    await this.initialize();
    if (!this.table) throw new Error('DexieCache not properly initialized');
    return this.table;
  }

  async get(key: K): Promise<T | undefined> {
    const [item] = await this.getMany([key]);
    return item;
  }

  async getMany(keys: K[]): Promise<T[]> {
    if (keys.length === 0) return [];
    const table = await this.getTable();

    try {
      const items = await table.bulkGet(keys);
      return items.filter((item): item is T => item !== undefined);
    } catch {
      throw new CacheError('Could not get data from cache');
    }
  }

  async put(key: K, data: T): Promise<void> {
    await this.putMany([[key, data]]);
  }

  async putMany(entries: Array<[K, T]>): Promise<void> {
    if (entries.length === 0) return;
    const table = await this.getTable();
    const items = entries.map(([, data]) => data);

    try {
      // Dexie rejects an explicit keys argument when the table uses an inbound primary key path.
      if (table.schema.primKey.keyPath) {
        await table.bulkPut(items);
      } else {
        const keys = entries.map(([key]) => key);
        await table.bulkPut(items, keys as unknown as IndexableTypeArrayReadonly);
      }
    } catch {
      throw new CacheError('Could not put data into cache');
    }
  }
}
