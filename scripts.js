document.addEventListener('DOMContentLoaded', () => {
    // Initial Render
    renderJobs();
    renderPrepHub();
    renderCompanyInsights();
    renderDSASheet();

    // Navigation and Routing
    const navLinks = document.querySelectorAll('.nav-links a');
    const sections = document.querySelectorAll('section');

    navLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href').substring(1);
            
            navLinks.forEach(l => l.classList.remove('active'));
            link.classList.add('active');

            sections.forEach(sec => {
                sec.classList.add('hidden');
                sec.classList.remove('animate-in');
            });

            const targetSec = document.getElementById(targetId);
            if (targetSec) {
                targetSec.classList.remove('hidden');
                targetSec.classList.add('animate-in');
                window.scrollTo({ top: 0, behavior: 'smooth' });
            }
        });
    });

    // Scroll Observer for effects
    const observerOptions = {
        threshold: 0.1
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, observerOptions);

    sections.forEach(section => {
        observer.observe(section);
    });

    // Theme Toggle Logic
    const themeBtn = document.getElementById('theme-toggle');
    themeBtn.addEventListener('click', () => {
        document.body.classList.toggle('light-theme');
        const isLight = document.body.classList.contains('light-theme');
        themeBtn.innerText = isLight ? '🌞' : '🌓';
        localStorage.setItem('theme', isLight ? 'light' : 'dark');
    });

    // Load saved theme
    if (localStorage.getItem('theme') === 'light') {
        document.body.classList.add('light-theme');
        themeBtn.innerText = '🌞';
    }
});

// Renderers
function renderJobs() {
    const jobGrid = document.querySelector('.job-grid');
    if (!jobGrid) return;

    jobGrid.innerHTML = DATA.jobs.map(job => `
        <div class="card">
            <span class="badge">${job.type}</span>
            <h3>${job.title}</h3>
            <p>${job.company} • ${job.location}</p>
            <div class="card-meta">
                <span style="font-weight: 600; color: var(--accent);">${job.salary}</span>
                <button class="btn btn-primary" style="padding: 0.5rem 1rem; border-radius: 8px;">Apply</button>
            </div>
        </div>
    `).join('');
}

function renderPrepHub() {
    const prepContainer = document.querySelector('.prep-container');
    if (!prepContainer) return;

    prepContainer.innerHTML = DATA.prepCategories.map(cat => `
        <div class="card prep-card">
            <div style="font-size: 2rem; margin-bottom: 1rem;">${cat.icon}</div>
            <h3>${cat.title}</h3>
            <p>${cat.description}</p>
            <div class="prep-grid">
                ${cat.topics.map(topic => `
                    <div class="prep-item">
                        <span style="color: var(--primary);">•</span>
                        <span>${topic}</span>
                    </div>
                `).join('')}
            </div>
            <button class="btn btn-outline" style="margin-top: 2rem; width: 100%;">View Note & Problems</button>
        </div>
    `).join('');
}

function renderCompanyInsights() {
    const companyGrid = document.querySelector('.company-grid');
    if (!companyGrid) return;

    companyGrid.innerHTML = DATA.companies.map(company => `
        <div class="card company-card">
            <div class="company-logo ${company.color}">${company.name[0]}</div>
            <h3>${company.name}</h3>
            <p style="font-weight: 600; color: var(--text-primary);">Hiring Process:</p>
            <p>${company.process}</p>
            <p style="font-weight: 600; color: var(--text-primary);">Syllabus:</p>
            <p>${company.syllabus}</p>
            <button class="btn btn-outline" style="margin-top: 1rem;">View Full Guide</button>
        </div>
    `).join('');
}

function renderDSASheet() {
    const dsaBody = document.querySelector('.dsa-table tbody');
    if (!dsaBody) return;

    dsaBody.innerHTML = DATA.dsaSheet.map((item, idx) => `
        <tr>
            <td style="font-weight: 600;">${item.topic}</td>
            <td>
                <div style="display: flex; flex-direction: column; gap: 0.5rem;">
                    ${item.problems.map(prob => `
                        <div style="display: flex; align-items: center; gap: 0.5rem;">
                            <input type="checkbox" style="cursor: pointer;">
                            <a href="#" class="prob-link" style="color: var(--text-secondary); text-decoration: none;">${prob}</a>
                        </div>
                    `).join('')}
                </div>
            </td>
            <td>
                <span class="badge ${item.difficulty.toLowerCase()}" style="background: rgba(${item.difficulty === 'Easy' ? '16, 185, 129' : item.difficulty === 'Medium' ? '245, 158, 11' : '239, 68, 68'}, 0.1); color: ${item.difficulty === 'Easy' ? '#10b981' : item.difficulty === 'Medium' ? '#f59e0b' : '#ef4444'};">
                    ${item.difficulty}
                </span>
            </td>
        </tr>
    `).join('');
}
