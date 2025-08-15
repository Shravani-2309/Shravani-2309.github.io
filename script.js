const year = document.getElementById('year'); if (year) year.textContent = new Date().getFullYear();

// Theme toggle
const btn = document.getElementById('theme-toggle');
const applyTheme = (t) => document.body.classList.toggle('light', t === 'light');
applyTheme(localStorage.getItem('theme') || 'dark');
btn?.addEventListener('click', () => {
  const now = document.body.classList.contains('light') ? 'dark' : 'light';
  applyTheme(now);
  localStorage.setItem('theme', now);
});

// Fetch repos
async function loadRepos() {
  const grid = document.getElementById('repo-grid');
  try {
    const resp = await fetch('https://api.github.com/users/Shravani-2309/repos?sort=updated&per_page=8');
    if (!resp.ok) throw new Error('GitHub API error');
    const repos = await resp.json();
    grid.innerHTML = '';
    repos
      .filter(r => !r.fork)
      .slice(0, 8)
      .forEach(r => {
        const el = document.createElement('a');
        el.className = 'repo';
        el.href = r.html_url;
        el.target = '_blank';
        el.rel = 'noopener';
        el.innerHTML = `
          <h4>${r.name}</h4>
          <p>${r.description ? r.description : ''}</p>
          <p class="small">★ ${r.stargazers_count} · Updated ${new Date(r.updated_at).toLocaleDateString()}</p>
        `;
        grid.appendChild(el);
      });
    if (!grid.children.length) grid.innerHTML = '<div class="small-note">No public repositories yet.</div>';
  } catch (e) {
    grid.innerHTML = '<div class="small-note">Could not load repositories right now.</div>';
  }
}
loadRepos();
