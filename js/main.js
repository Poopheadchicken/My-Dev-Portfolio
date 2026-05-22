function loadProjects(filter = 'all') {
    const grid = document.getElementById('projects-grid');
    if (!grid) return;

    const items = filter === 'all' ? projectsData : projectsData.filter(p => p.status === filter);
    document.getElementById('project-count').textContent = projectsData.length;
    document.getElementById('update-count').textContent = timelineData.length;

    if (!items.length) {
        grid.innerHTML = '<p style="padding:2rem;color:var(--muted)">No projects in this category yet.</p>';
        return;
    }

    grid.innerHTML = items.map(p => `
        <div class="project-card">
            <span class="project-card-status ${getStatusClass(p.status)}">${p.status}</span>
            <div class="project-title">${p.title}</div>
            <p class="project-desc">${p.description}</p>
            <div class="tech-list">${p.tech.map(t => `<span class="tech-tag">${t}</span>`).join('')}</div>
            <div class="project-date">Started ${formatDate(p.startDate)}</div>
        </div>
    `).join('');
}

function loadTimeline() {
    const container = document.getElementById('timeline-container');
    if (!container) return;
    container.innerHTML = timelineData.map(t => `
        <div class="timeline-item">
            <div class="tl-date">${formatDate(t.date)}</div>
            <div class="tl-title">${t.title}</div>
            <p class="tl-desc">${t.description}</p>
        </div>
    `).join('');
}

function loadSkills() {
    const container = document.getElementById('skills-grid');
    if (!container) return;
    container.innerHTML = skillsData.map(s => `
        <div class="skill-card">
            <span class="skill-icon">${s.icon}</span>
            <div class="skill-name">${s.name}</div>
            <div class="skill-level">${s.level}</div>
        </div>
    `).join('');
}

function setupFilters() {
    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            loadProjects(btn.dataset.filter);
        });
    });
}

function scrollToSection(id) {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' });
}

window.scrollToSection = scrollToSection;


function loadGithub() {
    fetch('https://api.github.com/users/Poopheadchicken/repos')
        .then(response => response.json())
        .then(repos => {
            const container = document.getElementById('github-grid');
            container.innerHTML = repos.map(repo => `
                <div class="project-card">
                    <div class="project-title">${repo.name}</div>
                    <p class="project-desc">${repo.description || 'No description'}</p>
                    <div class="project-date">Updated: ${formatDate(repo.updated_at)}</div>
                    <a href="${repo.html_url}" target="_blank" class="project-link">View on GitHub →</a>
                </div>
            `).join('');
        })
}

document.addEventListener('DOMContentLoaded', () => {
    loadProjects();
    loadTimeline();
    loadSkills();
    setupFilters();
    loadGithub();
});

