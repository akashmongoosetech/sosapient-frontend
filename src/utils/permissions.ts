import { AuthUser } from '../contexts/AuthContext';

export interface ContentRecord {
  _id?: string;
  id?: string;
  createdBy?: string | { _id: string; id: string; [key: string]: unknown } | null;
  [key: string]: unknown;
}

export interface CurrentUser {
  id?: string;
  _id?: string;
  role?: string;
  [key: string]: unknown;
}

/**
 * Normalize a user id from either `id` or `_id` field.
 */
function normalizeUserId(user: CurrentUser): string | undefined {
  return user.id ?? user._id;
}

/**
 * Normalize a creator id from a content record's `createdBy` field.
 * Handles string, ObjectId-like object, or null/undefined.
 */
function normalizeCreatorId(content: ContentRecord): string | undefined {
  const cb = content.createdBy;
  if (cb == null) return undefined;
  if (typeof cb === 'string') return cb;
  if (typeof cb === 'object') {
    return cb._id ?? cb.id;
  }
  return undefined;
}

/**
 * Admin has full access to all content regardless of ownership.
 * Manager can view all content but only edit/delete their own.
 * User permissions are preserved by the caller.
 */
export function canViewContent(content: ContentRecord, currentUser: CurrentUser): boolean {
  if (!currentUser) return false;
  const role = String(currentUser.role || '').toUpperCase();
  if (role === 'ADMIN') return true;
  if (role === 'MANAGER') return true; // Managers can view all content
  return false; // Users: preserve existing permissions (caller handles)
}

/**
 * Admin can edit any content. Manager can edit only their own.
 */
export function canEditContent(content: ContentRecord, currentUser: CurrentUser): boolean {
  if (!currentUser) return false;
  const role = String(currentUser.role || '').toUpperCase();
  if (role === 'ADMIN') return true;
  if (role === 'MANAGER') {
    const creatorId = normalizeCreatorId(content);
    const userId = normalizeUserId(currentUser);
    if (!creatorId || !userId) return false; // legacy record without ownership -> Manager cannot edit
    return creatorId === userId;
  }
  return false;
}

/**
 * Admin can delete any content. Manager can delete only their own.
 */
export function canDeleteContent(content: ContentRecord, currentUser: CurrentUser): boolean {
  return canEditContent(content, currentUser);
}

/**
 * Admin can create content. Manager can create content.
 */
export function canCreateContent(currentUser: CurrentUser): boolean {
  if (!currentUser) return false;
  const role = String(currentUser.role || '').toUpperCase();
  return role === 'ADMIN' || role === 'MANAGER';
}

/**
 * Display creator information for content records.
 */
export function getCreatorDisplay(content: ContentRecord): {
  name: string | null;
  role: string | null;
} {
  const name =
    (content as { creatorName?: string; createdByName?: string }).creatorName ??
    (content as { creatorName?: string; createdByName?: string }).createdByName ??
    null;
  const role =
    (content as { creatorRole?: string; createdByRole?: string }).creatorRole ??
    (content as { creatorRole?: string; createdByRole?: string }).createdByRole ??
    null;
  return { name, role };
}
