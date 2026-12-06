import type { User } from '../types';

/** "Anna Kowalska" -> "AK" */
export function initialsOf(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  return parts
    .slice(0, 2)
    .map((p) => p[0].toUpperCase())
    .join('');
}

export function roleLabel(role: User['role']): string {
  return role === 'admin' ? 'Administrator' : 'Członek zespołu';
}