import {
  addDoc,
  collection,
  deleteDoc,
  doc,
  getDocs,
  orderBy,
  query,
  serverTimestamp,
  Timestamp,
  updateDoc,
  writeBatch,
} from 'firebase/firestore';
import { FirebaseError } from 'firebase/app';
import { db } from '@/config/firebase.js';

export interface Category {
  id: string;
  name: string;
  order: number;
}

export interface DngFile {
  name: string;
  url: string;
}

export interface PresetPack {
  id: string;
  title: string;
  category: string;
  before_image_url: string;
  after_image_url: string;
  dng_files: DngFile[];
  is_free: boolean;
  color_tags: string[];
  downloads_count: number;
  created_at: Date | null;
}

export interface CreatePresetPackInput {
  title: string;
  category: string;
  before_image_url: string;
  after_image_url: string;
  dng_files: DngFile[];
  is_free: boolean;
  color_tags: string[];
}

function requireDb() {
  if (!db) {
    throw new Error('Firebase Firestore is not configured. Check your environment settings.');
  }
  return db;
}

export function formatFirestoreError(error: unknown): string {
  if (error instanceof FirebaseError) {
    switch (error.code) {
      case 'permission-denied':
        return 'Permission denied by Firestore rules. Confirm your Firestore security rules allow signed-in access to categories and preset_packs.';
      case 'unavailable':
        return 'Firestore is temporarily unreachable. Check your internet connection and try again.';
      case 'failed-precondition':
        return 'Firestore requires an index or database setup. Check your Firebase Console.';
      case 'not-found':
        return 'The requested document no longer exists.';
      default:
        return error.message || 'A Firestore error occurred.';
    }
  }
  return error instanceof Error ? error.message : 'An unexpected error occurred.';
}

export async function fetchCategories(): Promise<Category[]> {
  const firestore = requireDb();
  const q = query(collection(firestore, 'categories'), orderBy('order', 'asc'));
  const snapshot = await getDocs(q);
  return snapshot.docs.map((snap, index) => {
    const data = snap.data();
    return {
      id: snap.id,
      name: typeof data.name === 'string' ? data.name : '',
      order: typeof data.order === 'number' ? data.order : index,
    };
  });
}

export async function createCategory(name: string, order: number): Promise<string> {
  const firestore = requireDb();
  const trimmed = name.trim();
  if (!trimmed) throw new Error('Category name is required.');
  const ref = await addDoc(collection(firestore, 'categories'), {
    name: trimmed,
    order,
  });
  return ref.id;
}

export async function updateCategoryName(id: string, name: string): Promise<void> {
  const firestore = requireDb();
  const trimmed = name.trim();
  if (!trimmed) throw new Error('Category name cannot be empty.');
  await updateDoc(doc(firestore, 'categories', id), { name: trimmed });
}

export async function reorderCategories(orderedIds: string[]): Promise<void> {
  const firestore = requireDb();
  const batch = writeBatch(firestore);
  orderedIds.forEach((id, index) => {
    batch.update(doc(firestore, 'categories', id), { order: index });
  });
  await batch.commit();
}

export async function deleteCategory(id: string): Promise<void> {
  const firestore = requireDb();
  await deleteDoc(doc(firestore, 'categories', id));
}

export async function fetchPresetPacks(): Promise<PresetPack[]> {
  const firestore = requireDb();
  const snapshot = await getDocs(collection(firestore, 'preset_packs'));
  const items: PresetPack[] = snapshot.docs.map((snap) => {
    const data = snap.data();
    const rawCreated = data.created_at;
    let createdAt: Date | null = null;
    if (rawCreated instanceof Timestamp) {
      createdAt = rawCreated.toDate();
    } else if (rawCreated && typeof rawCreated.toDate === 'function') {
      createdAt = rawCreated.toDate();
    }

    const rawFiles = Array.isArray(data.dng_files) ? data.dng_files : [];
    const dngFiles: DngFile[] = rawFiles
      .filter((f): f is Record<string, unknown> => Boolean(f && typeof f === 'object'))
      .map((f) => ({
        name: typeof f.name === 'string' ? f.name : 'preset.dng',
        url: typeof f.url === 'string' ? f.url : '',
      }));

    const rawTags = Array.isArray(data.color_tags) ? data.color_tags : [];
    const colorTags = rawTags.filter((t): t is string => typeof t === 'string');

    return {
      id: snap.id,
      title: typeof data.title === 'string' ? data.title : 'Untitled Pack',
      category: typeof data.category === 'string' ? data.category : '',
      before_image_url: typeof data.before_image_url === 'string' ? data.before_image_url : '',
      after_image_url: typeof data.after_image_url === 'string' ? data.after_image_url : '',
      dng_files: dngFiles,
      is_free: Boolean(data.is_free),
      color_tags: colorTags,
      downloads_count: typeof data.downloads_count === 'number' ? data.downloads_count : 0,
      created_at: createdAt,
    };
  });

  // Sort newest first; packs without created_at go last
  items.sort((a, b) => {
    const ta = a.created_at ? a.created_at.getTime() : 0;
    const tb = b.created_at ? b.created_at.getTime() : 0;
    return tb - ta;
  });

  return items;
}

export async function createPresetPack(input: CreatePresetPackInput): Promise<string> {
  const firestore = requireDb();
  const ref = await addDoc(collection(firestore, 'preset_packs'), {
    title: input.title.trim(),
    category: input.category,
    before_image_url: input.before_image_url,
    after_image_url: input.after_image_url,
    dng_files: input.dng_files,
    is_free: input.is_free,
    color_tags: input.color_tags,
    downloads_count: 0,
    created_at: serverTimestamp(),
  });
  return ref.id;
}

export async function togglePresetPackFree(id: string, isFree: boolean): Promise<void> {
  const firestore = requireDb();
  await updateDoc(doc(firestore, 'preset_packs', id), { is_free: isFree });
}

export interface UpdatePresetPackInput {
  title: string;
  category: string;
  color_tags: string[];
  is_free: boolean;
}

export async function updatePresetPack(id: string, input: UpdatePresetPackInput): Promise<void> {
  const firestore = requireDb();
  const trimmedTitle = input.title.trim();
  if (!trimmedTitle) throw new Error('Pack title cannot be empty.');
  await updateDoc(doc(firestore, 'preset_packs', id), {
    title: trimmedTitle,
    category: input.category,
    color_tags: input.color_tags,
    is_free: input.is_free,
  });
}

export async function deletePresetPack(id: string): Promise<void> {
  const firestore = requireDb();
  await deleteDoc(doc(firestore, 'preset_packs', id));
}
