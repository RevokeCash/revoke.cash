export interface ICache<T, K = any> {
  get(key: K): Promise<T | undefined>;
  getMany(keys: K[]): Promise<T[]>;
  put(key: K, data: T): Promise<void>;
  putMany(entries: Array<[K, T]>): Promise<void>;
  isInitialized(): boolean;
  initialize(): Promise<void>;
}

export class CacheError extends Error {
  constructor(message: string) {
    super(message);
    this.name = 'CacheError';
  }
}
