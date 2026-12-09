import { PackagePlus, Layers, Tags } from 'lucide-react';
import { NotBuilt } from '@/components/not-built';

export function AddPresetPage() {
  return <NotBuilt icon={PackagePlus} step="Step 4 · Upcoming" title="Add Preset Pack"
    intro="Where a new pack gets its name, story, category and before/after proof before going live."
    depends="Categories + Cloudinary uploads"
    scope={['Pack title, description, price and category selection', 'Before/after image upload to Cloudinary with previews', '.xmp / .dng preset file upload and validation', 'Draft or publish on save, written to Firestore']} />;
}

export function PresetsPage() {
  return <NotBuilt icon={Layers} step="Step 5 · Upcoming" title="Manage Presets"
    intro="Your full catalog in one dense, searchable table with quick edits."
    depends="Add Preset Pack"
    scope={['Search and filter by category or status', 'Edit pack details and replace images', 'Toggle published / draft, archive packs', 'Delete with confirmation']} />;
}

export function CategoriesPage() {
  return <NotBuilt icon={Tags} step="Step 3 · Next up" title="Categories"
    intro="The shelves your looks live on — moody film, golden hour, editorial, and whatever you define."
    depends="Firebase (Firestore)"
    scope={['Create, rename and delete categories', 'Custom ordering for the storefront', 'Pack counts per category', 'Guard against deleting categories still in use']} />;
}
