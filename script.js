/* =====================================
   NAGALAKSHMI GARLAPATI PORTFOLIO
   INTERACTIVE FEATURES
===================================== */


/* MOBILE NAVIGATION */

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");
const navItems = document.querySelectorAll(".nav-link");

menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
});

navItems.forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
    });
});


/* ACTIVE NAVIGATION */

const sections = document.querySelectorAll("main section[id]");

function updateActiveNavigation() {

    let currentSection = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;
        const sectionBottom = sectionTop + section.offsetHeight;

        if (
            window.scrollY >= sectionTop &&
            window.scrollY < sectionBottom
        ) {
            currentSection = section.getAttribute("id");
        }

    });

    navItems.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === `#${currentSection}`) {
            link.classList.add("active");
        }

    });

}

window.addEventListener("scroll", updateActiveNavigation);


/* DARK AND LIGHT THEME */

const themeToggle = document.getElementById("themeToggle");

const savedTheme = localStorage.getItem("portfolioTheme");

if (savedTheme === "light") {
    document.body.classList.add("light-theme");
    themeToggle.textContent = "☾";
}

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("light-theme");

    const isLight = document.body.classList.contains("light-theme");

    themeToggle.textContent = isLight ? "☾" : "☼";

    localStorage.setItem(
        "portfolioTheme",
        isLight ? "light" : "dark"
    );

});


/* TYPING EFFECT */

const typingText = document.getElementById("typingText");

const roles = [
    "Computer Science Graduate",
    "Quantum Technology Learner",
    "AI Enthusiast",
    "Aspiring Technology Researcher"
];

let roleIndex = 0;
let characterIndex = 0;
let deleting = false;

function typeRole() {

    const currentRole = roles[roleIndex];

    if (!deleting) {

        typingText.textContent =
            currentRole.substring(0, characterIndex + 1);

        characterIndex++;

        if (characterIndex === currentRole.length) {
            deleting = true;
            setTimeout(typeRole, 1500);
            return;
        }

    } else {

        typingText.textContent =
            currentRole.substring(0, characterIndex - 1);

        characterIndex--;

        if (characterIndex === 0) {
            deleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
        }

    }

    setTimeout(typeRole, deleting ? 45 : 85);

}

typeRole();


/* SKILL FILTER */

const skillFilters = document.querySelectorAll(".filter-btn");
const skillCards = document.querySelectorAll(".skill-card");

skillFilters.forEach(button => {

    button.addEventListener("click", () => {

        skillFilters.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        const filter = button.dataset.filter;

        skillCards.forEach(card => {

            const category = card.dataset.category;

            if (filter === "all" || category === filter) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }

        });

    });

});


/* PROJECT FILTER */

const projectFilters = document.querySelectorAll(".project-filter");
const projectCards = document.querySelectorAll(".project-card");

projectFilters.forEach(button => {

    button.addEventListener("click", () => {

        projectFilters.forEach(btn => btn.classList.remove("active"));

        button.classList.add("active");

        const filter = button.dataset.projectFilter;

        projectCards.forEach(card => {

            const category = card.dataset.projectCategory;

            if (filter === "all" || category === filter) {
                card.classList.remove("hidden");
            } else {
                card.classList.add("hidden");
            }

        });

    });

});


/* PROJECT DETAILS MODAL */

const projectModal = document.getElementById("projectModal");
const modalClose = document.getElementById("modalClose");

const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalStack = document.getElementById("modalStack");
const modalPurpose = document.getElementById("modalPurpose");

const detailButtons = document.querySelectorAll(".details-btn");

detailButtons.forEach(button => {

    button.addEventListener("click", () => {

        modalTitle.textContent = button.dataset.title;
        modalDescription.textContent = button.dataset.description;
        modalStack.textContent = button.dataset.stack;
        modalPurpose.textContent = button.dataset.purpose;

        projectModal.classList.add("open");

        document.body.style.overflow = "hidden";

    });

});


function closeProjectModal() {

    projectModal.classList.remove("open");

    document.body.style.overflow = "";

}

modalClose.addEventListener("click", closeProjectModal);

projectModal.addEventListener("click", event => {

    if (event.target === projectModal) {
        closeProjectModal();
    }

});

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeProjectModal();
    }

});


/* SCROLL REVEAL ANIMATION */

const revealElements = document.querySelectorAll(".reveal");

const revealObserver = new IntersectionObserver((entries, observer) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("visible");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});

revealElements.forEach(element => {
    revealObserver.observe(element);
});


/* SCROLL PROGRESS */

const scrollProgress = document.getElementById("scrollProgress");

window.addEventListener("scroll", () => {

    const scrollTop = window.scrollY;

    const documentHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress = documentHeight > 0
        ? (scrollTop / documentHeight) * 100
        : 0;

    scrollProgress.style.width = `${progress}%`;

});


/* CURRENT YEAR */

document.getElementById("currentYear").textContent =
    new Date().getFullYear();


/* INITIAL NAVIGATION UPDATE */

updateActiveNavigation();