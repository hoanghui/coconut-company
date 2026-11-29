export function AdminLogo() {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
      <svg width="36" height="36" viewBox="0 0 32 32" aria-hidden="true">
        <rect width="32" height="32" rx="9" fill="#1d4079" />
        <path d="M16 6c5 3 7 8 4 13-1 2-3 4-4 7-1-3-3-5-4-7-3-5-1-10 4-13Z" fill="#f8e8d4" />
      </svg>
      <span style={{ fontWeight: 700, fontSize: 20, color: '#1d4079' }}>Tiến Phước Tài</span>
    </div>
  )
}
