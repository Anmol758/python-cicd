const toggle = document.getElementById('menuToggle');
const links = document.getElementById('navLinks');
toggle.addEventListener('click', () => {
  const open = links.classList.toggle('active');
  toggle.setAttribute('aria-expanded', open);
});
links.querySelectorAll('a').forEach(a => a.addEventListener('click', () => {
  links.classList.remove('active');
  toggle.setAttribute('aria-expanded', 'false');
}));
document.getElementById('year').textContent = new Date().getFullYear();

// Highlight the nav link for the section in view
const navAnchors = [...links.querySelectorAll('a[href^="#"]')];
const io = new IntersectionObserver(entries => {
  entries.forEach(e => {
    if (e.isIntersecting) {
      navAnchors.forEach(a => a.classList.toggle('current', a.getAttribute('href') === '#' + e.target.id));
    }
  });
}, { rootMargin: '-45% 0px -50% 0px' });
document.querySelectorAll('main section[id]').forEach(s => io.observe(s));

// Pull public repositories from GitHub
const USER = 'Anmol758';
const grid = document.getElementById('repoGrid');
const esc = s => String(s ?? '').replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));
fetch(`https://api.github.com/users/${USER}/repos?per_page=100&sort=updated`)
  .then(r => { if (!r.ok) throw new Error(r.status); return r.json(); })
  .then(repos => {
    const list = repos.filter(r => !r.fork).sort((a, b) => b.stargazers_count - a.stargazers_count || new Date(b.pushed_at) - new Date(a.pushed_at)).slice(0, 6);
    if (!list.length) { grid.innerHTML = '<p class="muted">No public repositories yet.</p>'; return; }
    grid.innerHTML = list.map(r => `
      <a class="repo-card" href="${esc(r.html_url)}" target="_blank" rel="noopener noreferrer">
        <h4>${esc(r.name)}</h4>
        <p>${esc(r.description || 'No description added yet.')}</p>
        <div class="repo-meta">${r.language ? `<span>${esc(r.language)}</span>` : ''}<span>★ ${r.stargazers_count}</span><span>Updated ${new Date(r.pushed_at).toLocaleDateString('en-IN', { month: 'short', year: 'numeric' })}</span></div>
      </a>`).join('');
  })
  .catch(() => { grid.innerHTML = '<p class="muted">Repositories could not be loaded right now. Browse them directly on GitHub.</p>'; });

const profileImage = document.getElementById("profileImage");
const imageFallback = document.getElementById("imageFallback");

profileImage.addEventListener("error", function () {
    profileImage.style.display = "none";
    imageFallback.style.display = "flex";
});

profileImage.addEventListener("load", function () {
    profileImage.style.display = "block";
    imageFallback.style.display = "none";
});
