// ========================================
// MOBILE MENU TOGGLE
// ========================================
document.addEventListener('DOMContentLoaded', function() {
    const menuToggle = document.querySelector('.menu-toggle');
    const navLinks = document.querySelector('.nav-links');

    if (menuToggle) {
        menuToggle.addEventListener('click', function() {
            navLinks.classList.toggle('active');
        });

        // Close menu when clicking on a link
        const links = navLinks.querySelectorAll('a');
        links.forEach(link => {
            link.addEventListener('click', () => {
                navLinks.classList.remove('active');
            });
        });
    }

    // Initialize testimonial slider
    initTestimonialSlider();

    // Initialize scroll animations
    initScrollAnimations();

    // Initialize modal functionality
    initModals();
});

// ========================================
// TESTIMONIAL SLIDER
// ========================================
function initTestimonialSlider() {
    const testimonials = document.querySelectorAll('.testimonial-card');
    const dots = document.querySelectorAll('.dot');
    let currentSlide = 0;

    if (testimonials.length === 0) return;

    function showSlide(index) {
        testimonials.forEach(testimonial => {
            testimonial.classList.remove('active');
        });
        dots.forEach(dot => {
            dot.classList.remove('active');
        });

        testimonials[index].classList.add('active');
        if (dots[index]) {
            dots[index].classList.add('active');
        }
    }

    // Auto slide
    setInterval(() => {
        currentSlide = (currentSlide + 1) % testimonials.length;
        showSlide(currentSlide);
    }, 5000);

    // Dot click
    dots.forEach((dot, index) => {
        dot.addEventListener('click', () => {
            currentSlide = index;
            showSlide(currentSlide);
        });
    });

    // Show first slide
    showSlide(0);
}

// ========================================
// SCROLL ANIMATIONS
// ========================================
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -100px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    // Observe all cards and sections
    const elements = document.querySelectorAll('.project-card, .facility-card, .value-card, .benefit-card');
    elements.forEach(el => observer.observe(el));
}

// ========================================
// MODAL FUNCTIONALITY
// ========================================
function initModals() {
    const modals = document.querySelectorAll('.modal');
    const closeButtons = document.querySelectorAll('.close-modal');

    closeButtons.forEach(button => {
        button.addEventListener('click', function() {
            const modal = this.closest('.modal');
            modal.classList.remove('active');
        });
    });

    // Close modal when clicking outside
    modals.forEach(modal => {
        modal.addEventListener('click', function(e) {
            if (e.target === this) {
                this.classList.remove('active');
            }
        });
    });
}

// ========================================
// OPEN INQUIRE MODAL
// ========================================
function openInquireModal(plotNo, projectName) {
    const modal = document.getElementById('inquireModal');
    const plotInput = document.getElementById('plotNo');
    
    if (modal && plotInput) {
        plotInput.value = `${projectName} - Plot ${plotNo}`;
        modal.classList.add('active');
    }
}

// ========================================
// FORM SUBMISSIONS
// ========================================
function handleInquireForm(event) {
    event.preventDefault();
    
    const formData = {
        name: document.getElementById('inquireName').value,
        phone: document.getElementById('inquirePhone').value,
        email: document.getElementById('inquireEmail').value,
        plotNo: document.getElementById('plotNo').value,
        message: document.getElementById('inquireMessage').value
    };

    console.log('Inquiry Form Data:', formData);
    
    // Show success message
    alert('Thank you for your inquiry! We will contact you soon.');
    
    // Close modal and reset form
    document.getElementById('inquireModal').classList.remove('active');
    event.target.reset();
}

function handleAgentRegistration(event) {
    event.preventDefault();
    
    const formData = {
        name: document.getElementById('agentName').value,
        phone: document.getElementById('agentPhone').value,
        email: document.getElementById('agentEmail').value,
        city: document.getElementById('agentCity').value,
        experience: document.getElementById('agentExperience').value,
        message: document.getElementById('agentMessage').value
    };

    console.log('Agent Registration Data:', formData);
    
    // Show success message
    alert('Thank you for registering! We will review your application and contact you soon.');
    
    // Reset form
    event.target.reset();
}

function handleContactForm(event) {
    event.preventDefault();
    
    const formData = {
        name: document.getElementById('contactName').value,
        email: document.getElementById('contactEmail').value,
        phone: document.getElementById('contactPhone').value,
        subject: document.getElementById('contactSubject').value,
        message: document.getElementById('contactMessage').value
    };

    console.log('Contact Form Data:', formData);
    
    // Show success message
    alert('Thank you for contacting us! We will get back to you soon.');
    
    // Reset form
    event.target.reset();
}

// ========================================
// LOAD PROJECTS FROM JSON
// ========================================
async function loadProjects(limit = null) {
    try {
        const response = await fetch('data/projects.json');
        const projects = await response.json();
        
        const projectsToShow = limit ? projects.slice(0, limit) : projects;
        return projectsToShow;
    } catch (error) {
        console.error('Error loading projects:', error);
        return [];
    }
}

// ========================================
// LOAD PLOTS FOR A PROJECT
// ========================================
async function loadPlots(projectId) {
    try {
        const response = await fetch('data/plots.json');
        const allPlots = await response.json();
        
        // Filter plots by project ID
        const projectPlots = allPlots.filter(plot => plot.projectId === projectId);
        return projectPlots;
    } catch (error) {
        console.error('Error loading plots:', error);
        return [];
    }
}

// ========================================
// DISPLAY PROJECTS ON HOME PAGE
// ========================================
async function displayHomeProjects() {
    const container = document.getElementById('homeProjectsGrid');
    if (!container) return;

    const projects = await loadProjects(6);
    
    container.innerHTML = projects.map(project => `
        <div class="project-card" onclick="window.location.href='project-detail.html?id=${project.id}'">
            <img src="${project.image}" alt="${project.name}" class="project-image">
            <div class="project-info">
                <h3>${project.name}</h3>
                <p class="project-location">📍 ${project.location}</p>
                <p>${project.description}</p>
            </div>
        </div>
    `).join('');
}

// ========================================
// DISPLAY ALL PROJECTS
// ========================================
async function displayAllProjects() {
    const container = document.getElementById('allProjectsGrid');
    if (!container) return;

    const projects = await loadProjects();
    
    container.innerHTML = projects.map(project => `
        <div class="project-card" onclick="window.location.href='project-detail.html?id=${project.id}'">
            <img src="${project.image}" alt="${project.name}" class="project-image">
            <div class="project-info">
                <h3>${project.name}</h3>
                <p class="project-location">📍 ${project.location}</p>
                <p>${project.description}</p>
            </div>
        </div>
    `).join('');
}

// ========================================
// DISPLAY PROJECT DETAILS AND PLOTS
// ========================================
async function displayProjectDetails() {
    const urlParams = new URLSearchParams(window.location.search);
    const projectId = parseInt(urlParams.get('id'));
    
    if (!projectId) {
        window.location.href = 'projects.html';
        return;
    }

    const projects = await loadProjects();
    const project = projects.find(p => p.id === projectId);
    
    if (!project) {
        window.location.href = 'projects.html';
        return;
    }

    // Update page title and details
    document.getElementById('projectName').textContent = project.name;
    document.getElementById('projectLocation').textContent = project.location;
    document.getElementById('projectDescription').textContent = project.fullDescription || project.description;

    // Load and display plots
    const plots = await loadPlots(projectId);
    const plotsTableBody = document.getElementById('plotsTableBody');
    
    if (plotsTableBody) {
        plotsTableBody.innerHTML = plots.map(plot => `
            <tr>
                <td>${plot.plotNo}</td>
                <td>${plot.dimensions}</td>
                <td>${plot.area}</td>
                <td>${plot.facing}</td>
                <td>₹${plot.price.toLocaleString('en-IN')}</td>
                <td>
                    <span class="status-badge ${plot.status === 'Available' ? 'status-available' : 'status-sold'}">
                        ${plot.status}
                    </span>
                </td>
                <td>
                    ${plot.status === 'Available' ? 
                        `<button class="inquire-btn" onclick="openInquireModal('${plot.plotNo}', '${project.name}')">Inquire</button>` : 
                        '-'}
                </td>
            </tr>
        `).join('');
    }
}

// ========================================
// SMOOTH SCROLL
// ========================================
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});
