'use server';

import { revalidatePath } from 'next/cache';
import { db } from '@/lib/db';
import { requireAuth } from '@/lib/auth';

const GENERIC_ERROR = 'Something went wrong. Please try again.';

/**
 * Founder profiles are the ADMIN users. Either admin may edit either profile and
 * publish/unpublish anyone, so every action here requires only an authenticated
 * ADMIN (not ownership of the row).
 */
export async function getFounders() {
  await requireAuth('ADMIN');
  try {
    return await db.user.findMany({
      where: { role: 'ADMIN' },
      orderBy: [{ displayOrder: 'asc' }, { createdAt: 'asc' }],
    });
  } catch {
    return [];
  }
}

export async function updateFounderProfileAction(id: string, formData: FormData) {
  await requireAuth('ADMIN');

  // Guard against File entries so we never stringify an object.
  const str = (v: FormDataEntryValue | null): string => (typeof v === 'string' ? v.trim() : '');

  const name = str(formData.get('name'));
  const title = str(formData.get('title'));
  const titleAr = str(formData.get('titleAr'));
  const bio = str(formData.get('bio'));
  const bioAr = str(formData.get('bioAr'));
  const avatar = str(formData.get('avatar')) || null;
  const publishedRaw = str(formData.get('published'));
  const published = publishedRaw === 'on' || publishedRaw === 'true';
  const orderRaw = str(formData.get('displayOrder'));
  const displayOrder = /^-?\d+$/.test(orderRaw) ? parseInt(orderRaw, 10) : 0;

  if (!name) return { error: 'Name is required.' };

  try {
    await db.user.update({
      where: { id },
      data: {
        name,
        // Empty → null so the public page shows an honest [PENDING] rather than a
        // blank. Arabic fields fall back to English at read time.
        title: title || null,
        titleAr: titleAr || null,
        bio: bio || null,
        bioAr: bioAr || null,
        avatar,
        published,
        displayOrder,
      },
    });
  } catch {
    return { error: GENERIC_ERROR };
  }

  revalidatePath('/admin/about');
  revalidatePath('/en/about');
  revalidatePath('/ar/about');
  return { success: true };
}
