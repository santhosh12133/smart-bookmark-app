// Both sides of OAuth must accept only paths within this app.
export function returnPath(value: string | null): string {
  if (!value?.startsWith('/') || value.startsWith('//') || value.includes('\\')) return '/'
  const base = 'https://local.invalid'
  try {
    return new URL(value, base).origin === base ? value : '/'
  } catch {
    return '/'
  }
}
