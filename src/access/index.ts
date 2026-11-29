import type { Access, FieldAccess } from 'payload'

type Role = 'admin' | 'editor'

export const isLoggedIn: Access = ({ req }) => Boolean(req.user)

export const isAdmin: Access = ({ req }) =>
  (req.user as { role?: Role } | null)?.role === 'admin'

export const isAdminField: FieldAccess = ({ req }) =>
  (req.user as { role?: Role } | null)?.role === 'admin'

/** Public can read published docs; staff can read everything (incl. drafts). */
export const publishedOrStaff: Access = ({ req }) => {
  if (req.user) return true
  return { _status: { equals: 'published' } }
}
