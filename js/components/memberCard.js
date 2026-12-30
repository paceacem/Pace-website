/**
 * PACE Website — Member Card Component Renderer
 */
import { getInitials } from '../utils/helpers.js';

export function renderMemberCard(member) {
  const photo = member.photo
    ? `<img src="${member.photo}" alt="${member.name}" class="member-photo" loading="lazy" onerror="this.hidden = true; this.nextElementSibling.hidden = false;">`
    : '';
  const initials = `<div class="member-image-placeholder"${member.photo ? ' hidden' : ''}>${getInitials(member.name)}</div>`;

  return `
    <div class="member-card">
      <div class="member-photo-wrap">
        ${photo}
        ${initials}
      </div>
      <div class="member-details">
        <h4 class="member-name">${member.name}</h4>
        <span class="member-role">${member.role}</span>
      </div>
    </div>
  `;
}
