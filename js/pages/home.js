/**
 * PACE Website — Home Page Module
 */
import { fetchExecutiveMembers } from '../data/members.js';
import { fetchEvents } from '../data/events.js';
import { renderMemberCard } from '../components/memberCard.js';

export async function initHomePage() {
  const focusAreas = [
    { title: "Software Development", description: "Build web, mobile, and desktop applications with modern tools and best practices." },
    { title: "Electronics", description: "Design circuits, analyze signals, and bring hardware ideas to life on the bench." },
    { title: "Embedded Systems", description: "Program microcontrollers and integrate sensors for real-world control systems." },
    { title: "Robotics", description: "Combine mechanics, electronics, and software to create intelligent machines." },
    { title: "Artificial Intelligence", description: "Explore machine learning, computer vision, and data-driven engineering." },
    { title: "IoT & Innovation", description: "Connect devices, collect data, and prototype solutions for everyday challenges." },
  ];

  const focusGrid = document.getElementById("focusAreasGrid");
  if (focusGrid) {
    focusGrid.innerHTML = focusAreas.map(area => `
      <article class="feature-card reveal">
        <h3 class="feature-card-title">${area.title}</h3>
        <p class="feature-card-text">${area.description}</p>
      </article>
    `).join('');
  }

  const clubPillarsGrid = document.getElementById("homeProjectsGrid");
  if (clubPillarsGrid) {
    const clubPillars = [
      { title: "Hands-on Learning", description: "Workshops and guided build sessions that turn theory into practical engineering skills." },
      { title: "Team Collaboration", description: "Student-led groups that share knowledge, solve problems, and support one another." },
      { title: "Leadership Growth", description: "Club roles and event ownership that help members build responsibility and confidence." },
    ];

    clubPillarsGrid.innerHTML = clubPillars.map(pillar => `
      <article class="feature-card reveal">
        <h3 class="feature-card-title">${pillar.title}</h3>
        <p class="feature-card-text">${pillar.description}</p>
      </article>
    `).join('');
  }

  // Render Executive Members preview on home page
  const membersGrid = document.getElementById("membersGrid");
  if (membersGrid) {
    try {
      const execMembers = await fetchExecutiveMembers();
      membersGrid.innerHTML = execMembers.map(m => renderMemberCard(m)).join('');
    } catch (err) {
      console.error("Error loading executive members for home page:", err);
    }
  }

  // Interactive subtle circuit node animation handler if applicable
  const circuit = document.querySelector(".interactive-circuit");
  if (circuit) {
    circuit.addEventListener("mouseenter", () => {
      circuit.style.transform = "scale(1.02)";
      circuit.style.transition = "transform 0.3s ease";
    });
    circuit.addEventListener("mouseleave", () => {
      circuit.style.transform = "scale(1)";
    });
  }
}
