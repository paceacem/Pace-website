/**
 * PACE Data Layer — Members Module
 */

export async function fetchMembers() {
  const members = globalThis.PACE_DATA?.members;
  if (!Array.isArray(members)) throw new Error('Member data has not been loaded');
  return members;
}

export async function fetchExecutiveMembers() {
  const members = await fetchMembers();
  return members.filter(m => m.category === 'executive');
}
