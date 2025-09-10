document.addEventListener('DOMContentLoaded', () => {
    const docElement = document.documentElement;
    const themeToggle = document.getElementById('theme-toggle');
    const authorIntro = document.querySelector('.author-intro');

    // Theme toggle
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    const savedTheme = localStorage.getItem('theme') || (prefersDark ? 'dark' : 'light');
    docElement.setAttribute('data-theme', savedTheme);
    
    themeToggle.addEventListener('click', () => {
        let newTheme = docElement.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
        docElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
    });

    // Intro fade on scroll
    if (authorIntro) {
        window.addEventListener('scroll', () => {
            const scrollY = window.scrollY;
            const fadeValue = Math.max(0, 1 - (scrollY / 150));
            authorIntro.style.opacity = fadeValue;
            authorIntro.style.pointerEvents = fadeValue > 0.1 ? 'auto' : 'none'; 
        });
    }

    // Section animations
    const sections = document.querySelectorAll('.content-section');
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { root: null, threshold: 0.15 });
    
    sections.forEach(section => observer.observe(section));

    // Smooth scrolling for anchor links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                target.scrollIntoView({
                    behavior: 'smooth'
                });
            }
        });
    });

    // Dashboard functionality
    const coffeeInputs = [
        'winter-coffees', 'spring-coffees', 'summer-coffees', 'autumn-coffees',
        'contest-coffees', 'classic-coffees', 'wildcard-coffees'
    ];

    function updateDashboard() {
        // Get values from inputs
        const winter = parseInt(document.getElementById('winter-coffees').value) || 0;
        const spring = parseInt(document.getElementById('spring-coffees').value) || 0;
        const summer = parseInt(document.getElementById('summer-coffees').value) || 0;
        const autumn = parseInt(document.getElementById('autumn-coffees').value) || 0;
        const contest = parseInt(document.getElementById('contest-coffees').value) || 0;
        const classic = parseInt(document.getElementById('classic-coffees').value) || 0;
        const wildcard = parseInt(document.getElementById('wildcard-coffees').value) || 0;

        // Calculate totals
        const seasonalTotal = winter + spring + summer + autumn;
        const specialTotal = contest + classic + wildcard;
        const overallTotal = seasonalTotal + specialTotal;

        // Update totals
        document.getElementById('seasonal-total').textContent = seasonalTotal;
        document.getElementById('special-total').textContent = specialTotal;
        document.getElementById('overall-total').textContent = overallTotal;
        document.getElementById('season-total-value').textContent = seasonalTotal;

        // Update season bars
        const maxSeason = Math.max(winter, spring, summer, autumn, 1);
        
        document.getElementById('winter-bar').style.width = `${(winter / maxSeason) * 100}%`;
        document.getElementById('spring-bar').style.width = `${(spring / maxSeason) * 100}%`;
        document.getElementById('summer-bar').style.width = `${(summer / maxSeason) * 100}%`;
        document.getElementById('autumn-bar').style.width = `${(autumn / maxSeason) * 100}%`;
        
        document.getElementById('winter-info').textContent = `${winter} café${winter !== 1 ? 's' : ''}`;
        document.getElementById('spring-info').textContent = `${spring} café${spring !== 1 ? 's' : ''}`;
        document.getElementById('summer-info').textContent = `${summer} café${summer !== 1 ? 's' : ''}`;
        document.getElementById('autumn-info').textContent = `${autumn} café${autumn !== 1 ? 's' : ''}`;
    }

    // Add event listeners to inputs
    coffeeInputs.forEach(id => {
        const input = document.getElementById(id);
        if (input) {
            input.addEventListener('input', updateDashboard);
            input.addEventListener('change', updateDashboard);
        }
    });

    // Initialize dashboard
    updateDashboard();
});