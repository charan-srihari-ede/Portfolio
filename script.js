// Load Profile

async function loadProfile() {

    const response = await fetch('./data/profile.json');

    const data = await response.json();

    document.getElementById('name').innerText = data.name;

    document.getElementById('company').innerText = data.company;

    document.getElementById('intro').innerText = data.intro;

    document.getElementById('bio').innerText = data.bio;

    document.getElementById('email').innerText = data.email;

    document.getElementById('mobile').innerText = data.mobile;

    document.getElementById('resume-link').href = data.resume;

    document.getElementById('download-resume').href = data.resume;

    const skillsContainer = document.getElementById('skills-container');

    data.skills.forEach(skill => {

        const div = document.createElement('div');

        div.className = 'skill-tag';

        div.innerText = skill;

        skillsContainer.appendChild(div);
    });

    const educationContainer = document.getElementById('education-container');

    data.education.forEach(item => {

        const div = document.createElement('div');

        div.innerHTML = `
            <h4>${item.college}</h4>
            <p style="font-size: smaller; font-style: italic; ">${item.degree}</p>
            <p style="font-size: small; ">${item.year}</p>
            <br>
        `;

        educationContainer.appendChild(div);
    });
}

// Load Experience

async function loadExperience() {

    const response = await fetch('./data/experience.json');
    const data = await response.json();
    const container = document.getElementById('experience-container');

    function calculateDuration(durationStr) {

    const [start, end] = durationStr.split(' - ');

    const monthsMap = {
        Jan: 0, Feb: 1, Mar: 2, Apr: 3,
        May: 4, Jun: 5, Jul: 6, Aug: 7,
        Sep: 8, Oct: 9, Nov: 10, Dec: 11
    };

    function parseMonthYear(str) {
        const [month, year] = str.trim().split(' ');
        return {
            month: monthsMap[month],
            year: parseInt(year)
        };
    }

    const startObj = parseMonthYear(start);

    const endObj = end.toLowerCase() === 'present'
        ? {
            month: new Date().getMonth(),
            year: new Date().getFullYear()
        }
        : parseMonthYear(end);

    // +1 for inclusive month counting
    let totalMonths =
        (endObj.year - startObj.year) * 12 +
        (endObj.month - startObj.month) + 1;

    const years = Math.floor(totalMonths / 12);
    const months = totalMonths % 12;

    let result = '';

    if (years > 0) {
        result += `${years} year${years > 1 ? 's' : ''}`;
    }

    if (months > 0) {
        if (result) result += ', ';
        result += `${months} month${months > 1 ? 's' : ''}`;
    }

    return result || '0 months';
}

    data.forEach(exp => {

        const experienceDuration = calculateDuration(exp.duration);

        const div = document.createElement('div');

        div.innerHTML = `
            <h4>${exp.company}
            <span style="font-size: small; color: gray;">
                    (${experienceDuration})
                </span></h4>
            <p style="font-size: smaller; font-style: italic; font-weight: 550">
                📍${exp.role}
            </p>
            <p style="font-size: small;">📅 ${exp.duration}</p>
            <p style="font-size: small;">${exp.description}</p>
            <br>
        `;

        container.appendChild(div);
    });
}

// Load Projects

async function loadProjects() {

    const response = await fetch('./data/projects.json');

    const data = await response.json();

    const container = document.getElementById('projects-container');

    data.forEach(project => {

        const card = document.createElement('div');

        card.className = 'project-card';

        card.innerHTML = `

            <img src="${project.image}" alt="project">

            <div class="project-overlay">
                <h3>${project.title}</h3>
                <p style="font-size:smaller;">${project.description}</p>
                <a href="${project.link}" target="_blank">
                    View Project
                </a>
            </div>
        `;

        container.appendChild(card);
    });
}

// Load Certificates

async function loadCertificates() {

    const response =
        await fetch('./data/certificates.json');

    const data =
        await response.json();

    const container =
        document.getElementById(
            'certificates-container'
        );

    const modal =
        document.getElementById(
            'certificateModal'
        );

    const modalImage =
        document.getElementById(
            'modalImage'
        );

    const closeBtn =
        document.querySelector('.close');

    let scale = 1;

    data.forEach(cert => {

        const card =
            document.createElement('div');

        card.className =
            'certificate-card';

        card.innerHTML = `

            <div class="certificate-content">

                <h3>
                    ${cert.name}
                </h3>
                <br>
                <p style="font-style:italic;font-size:smaller;">
                    Offered by
                    ${cert.platform}
                </p>

            </div>

            <div class="certificate-hover">

                <img
                    src="${cert.certificate}"
                    alt="${cert.name}"
                >

            </div>

        `;

        // Open Modal

        card.addEventListener(
            'click',
            () => {

                modal.style.display = 'flex';

                modalImage.src =
                    cert.certificate;

                scale = 1;

                modalImage.style.transform =
                    `scale(${scale})`;
            }
        );

        container.appendChild(card);
    });

    // Close Modal

    closeBtn.onclick = () => {

        modal.style.display = 'none';
    };

    // Close On Background Click

    modal.onclick = (e) => {

        if (e.target === modal) {

            modal.style.display =
                'none';
        }
    };

    // Zoom In

    document.getElementById(
        'zoomIn'
    ).onclick = () => {

        scale += 0.2;

        modalImage.style.transform =
            `scale(${scale})`;
    };

    // Zoom Out

    document.getElementById(
        'zoomOut'
    ).onclick = () => {

        if (scale > 0.4) {

            scale -= 0.2;

            modalImage.style.transform =
                `scale(${scale})`;
        }
    };
}

// Close Modal

const closeBtn = document.querySelector('.close');

closeBtn.onclick = function () {

    document.getElementById('certificateModal').style.display = 'none';
};

// Typing Effect

const typingText = [
    'SmartComm Developer',
    'GhostDraft Developer',
    'CCM Developer'
];

let count = 0;
let index = 0;
let currentText = '';
let letter = '';

(function type() {

    if (count === typingText.length) {
        count = 0;
    }

    currentText = typingText[count];

    letter = currentText.slice(0, ++index);

    document.getElementById('typing').textContent = letter;

    if (letter.length === currentText.length) {

        count++;

        index = 0;

        setTimeout(type, 1500);

    } else {

        setTimeout(type, 100);
    }
})();

// Responsive Navbar

const menuToggle = document.getElementById('menu-toggle');

const navLinks = document.getElementById('nav-links');

menuToggle.addEventListener('click', () => {

    navLinks.classList.toggle('active');

    const icon = menuToggle.querySelector('i');

    if (navLinks.classList.contains('active')) {

        icon.classList.remove('fa-bars');
        icon.classList.add('fa-xmark');

    } else {

        icon.classList.remove('fa-xmark');
        icon.classList.add('fa-bars');
    }
});

// Active Navbar Section Highlight

const sections = document.querySelectorAll('section');
const navItems = document.querySelectorAll('nav a');

window.addEventListener('scroll', () => {

    let current = '';

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionHeight = section.clientHeight;

        if (pageYOffset >= sectionTop) {
            current = section.getAttribute('id');
        }
    });

    navItems.forEach(link => {

        link.classList.remove('active');

        if (link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Dark Light Mode

const themeSwitch =
    document.getElementById('theme-switch');

themeSwitch.addEventListener('change', () => {

    document.body.classList.toggle('light-mode');

    const toggleCircle =
        document.querySelector('.toggle-circle');

    updateParticlesTheme();
});


// Update Particle Colors Based On Theme

function updateParticlesTheme() {

    const isLightMode =
        document.body.classList.contains('light-mode');

    if (isLightMode) {

        pJSDom[0].pJS.particles.color.value = '#26343f';;

        pJSDom[0].pJS.particles.line_linked.color ='#26343f';

        pJSDom[0].pJS.particles.opacity.value = 2;

    } else {

        pJSDom[0].pJS.particles.color.value = '#628970';
        pJSDom[0].pJS.particles.line_linked.color = '#628970';

        pJSDom[0].pJS.particles.opacity.value = 0.25;
    }

    pJSDom[0].pJS.fn.particlesRefresh();
}

// Professional Particle Background
particlesJS('particles-js', {

    particles: {

        number: {
            value: 80,
            density: {
                enable: true,
                value_area: 350
            }
        },

        color: {
              color: '#628970',
        },

        shape: {
            type: 'circle'
        },

        opacity: {
            value: 0.25,
            random: false
        },

        size: {
            value: 3,
            random: true
        },

        line_linked: {
            enable: false,
            distance: 100,
            color: '#628970',
            opacity: 1,
            width: 1
        },

        move: {
            enable: true,
            speed: 1,
            direction: 'none',
            random: true,
            straight: false,
            out_mode: 'out',
            bounce: false
        }
    },

    interactivity: {
        detect_on: 'canvas',

        events: {
            onhover: {
                enable: true
            },

            onclick: {
                enable: false
            },

            resize: true
        }
    },

    retina_detect: true
});

// Initialize

loadProfile();
loadExperience();
loadProjects();
loadCertificates();