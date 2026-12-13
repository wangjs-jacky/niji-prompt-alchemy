import { GalleryItem } from '../data/samples';

export interface ApiSettings {
  baseUrl: string;
  apiKey: string;
  model: string;
  responseFormat: 'url' | 'b64_json';
  maxConcurrency: 1 | 2 | 3;
}

export const DEFAULT_API_SETTINGS: ApiSettings = {
  baseUrl: 'https://api.bblabu.chat/v1/images/generations',
  apiKey: '',
  model: 'mj2-midjourney',
  responseFormat: 'url',
  maxConcurrency: 2,
};

const SETTINGS_KEY = 'niji_alchemy_api_settings_v1';
const FAVS_KEY = 'niji_alchemy_favs_v1';
const THEME_KEY = 'niji_alchemy_theme_v1';

export function loadSettings(): ApiSettings {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return DEFAULT_API_SETTINGS;
    const parsed = JSON.parse(raw);
    return {
      ...DEFAULT_API_SETTINGS,
      ...parsed,
      maxConcurrency: ([1, 2, 3].includes(parsed.maxConcurrency) ? parsed.maxConcurrency : 2) as 1 | 2 | 3,
      responseFormat: parsed.responseFormat === 'b64_json' ? 'b64_json' : 'url',
    };
  } catch {
    return DEFAULT_API_SETTINGS;
  }
}

export function saveSettings(s: ApiSettings): void {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(s));
}

export function loadFavorites(): string[] {
  try {
    const raw = localStorage.getItem(FAVS_KEY);
    return raw ? JSON.parse(raw) : ['sample-blaster-01', 'sample-bag-04', 'sample-neck-01'];
  } catch {
    return ['sample-blaster-01', 'sample-bag-04', 'sample-neck-01'];
  }
}

export function saveFavorites(ids: string[]): void {
  localStorage.setItem(FAVS_KEY, JSON.stringify(ids));
}

export function loadTheme(): 'light' | 'dark' {
  try {
    return localStorage.getItem(THEME_KEY) === 'dark' ? 'dark' : 'light';
  } catch {
    return 'light';
  }
}

export function saveTheme(t: 'light' | 'dark'): void {
  localStorage.setItem(THEME_KEY, t);
}

// IndexedDB for user-generated images (handles large data URLs & persists across reloads)
const DB_NAME = 'niji_alchemy_gallery_db';
const STORE_NAME = 'generated_items';

function openDB(): Promise<IDBDatabase> {
  return new Promise((resolve, reject) => {
    const req = indexedDB.open(DB_NAME, 1);
    req.onupgradeneeded = () => {
      const db = req.result;
      if (!db.objectStoreNames.contains(STORE_NAME)) {
        db.createObjectStore(STORE_NAME, { keyPath: 'id' });
      }
    };
    req.onsuccess = () => resolve(req.result);
    req.onerror = () => reject(req.error);
  });
}

export async function loadGeneratedItems(): Promise<GalleryItem[]> {
  try {
    const db = await openDB();
    return await new Promise((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readonly');
      const store = tx.objectStore(STORE_NAME);
      const req = store.getAll();
      req.onsuccess = () => {
        const list = (req.result || []) as GalleryItem[];
        resolve(list.sort((a, b) => b.createdAt - a.createdAt));
      };
      req.onerror = () => reject(req.error);
    });
  } catch {
    return [];
  }
}

export async function putGeneratedItems(items: GalleryItem[]): Promise<void> {
  try {
    const db = await openDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      const store = tx.objectStore(STORE_NAME);
      for (const item of items) store.put(item);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // Graceful degradation if storage quota exceeded
  }
}

export async function deleteGeneratedItem(id: string): Promise<void> {
  try {
    const db = await openDB();
    await new Promise<void>((resolve, reject) => {
      const tx = db.transaction(STORE_NAME, 'readwrite');
      tx.objectStore(STORE_NAME).delete(id);
      tx.oncomplete = () => resolve();
      tx.onerror = () => reject(tx.error);
    });
  } catch {
    // ignore
  }
}
