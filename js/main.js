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
            ${p.githubRepo ? `<a href="${p.githubRepo}" target="_blank" class="project-link">View on GitHub →</a>` : ''}
        </div>
    `).join('');
}

function loadTimeline() {
    const container = document.getElementById('timeline-container');
    if (!container) return;

    container.innerHTML = '<p style="color:var(--muted)">Loading timeline...</p>';

    fetch('https://api.github.com/users/Poopheadchicken/events/public')
        .then(response => response.json())
        .then(events => {
            // Get push events from GitHub
            const githubEntries = events
                .filter(e => e.type === 'PushEvent')
                .map(e => ({
                    date: e.created_at,
                    title: e.repo.name.split('/')[1],
                    description: e.payload.commits[0]?.message || 'Pushed code',
                    source: 'github'
                }));

            // Convert manual entries to same format
            const manualEntries = timelineData.map(t => ({
                date: t.date,
                title: t.title,
                description: t.description,
                source: 'manual'
            }));

            // Merge and sort by date, newest first
            const all = [...manualEntries, ...githubEntries]
                .sort((a, b) => new Date(b.date) - new Date(a.date));

            // Remove duplicates by title + date
            const seen = new Set();
            const unique = all.filter(item => {
                const key = item.title + item.date.slice(0, 10);
                if (seen.has(key)) return false;
                seen.add(key);
                return true;
            });

            container.innerHTML = unique.map(t => `
                <div class="timeline-item">
                    <div class="tl-date">${formatDate(t.date)}</div>
                    <div class="tl-title">${t.title}</div>
                    <p class="tl-desc">${t.description}</p>
                </div>
            `).join('');
        })
        .catch(() => {
            // If GitHub fails, just show manual entries
            container.innerHTML = timelineData
                .sort((a, b) => new Date(b.date) - new Date(a.date))
                .map(t => `
                    <div class="timeline-item">
                        <div class="tl-date">${formatDate(t.date)}</div>
                        <div class="tl-title">${t.title}</div>
                        <p class="tl-desc">${t.description}</p>
                    </div>
                `).join('');
        });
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

function loadGithub() {
    const container = document.getElementById('github-grid');
    if (!container) return;

    container.innerHTML = '<p style="padding:2rem;color:var(--muted)">Loading repositories...</p>';

    fetch('https://api.github.com/users/Poopheadchicken/repos')
        .then(response => response.json())
        .then(repos => {
            if (!repos.length) {
                container.innerHTML = '<p style="padding:2rem;color:var(--muted)">No public repositories found.</p>';
                return;
            }
            container.innerHTML = repos.map(repo => `
                <div class="project-card">
                    <span class="project-card-status s-completed">GitHub</span>
                    <div class="project-title">${repo.name}</div>
                    <p class="project-desc">${repo.description || 'No description provided'}</p>
                    <div class="tech-list">
                        ${repo.language ? `<span class="tech-tag">${repo.language}</span>` : ''}
                    </div>
                    <div class="project-date">Updated: ${formatDate(repo.updated_at)}</div>
                    <a href="${repo.html_url}" target="_blank" class="project-link">View on GitHub →</a>
                </div>
            `).join('');
        })
        .catch(() => {
            container.innerHTML = '<p style="padding:2rem;color:var(--muted)">Could not load repositories.</p>';
        });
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

document.addEventListener('DOMContentLoaded', () => {
    loadProjects();
    loadTimeline();
    loadSkills();
    loadGithub();
    setupFilters();
});
