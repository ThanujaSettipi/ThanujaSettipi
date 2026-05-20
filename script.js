// script.js

// =========================
// DARK / LIGHT MODE
// =========================

const themeToggle = document.getElementById("theme-toggle");

themeToggle.addEventListener("click", () => {

    document.body.classList.toggle("dark");

    // Save Theme

    if(document.body.classList.contains("dark")){

        localStorage.setItem("theme","dark");

        themeToggle.innerHTML =
        `<i class="fa-solid fa-sun"></i>`;

    }

    else{

        localStorage.setItem("theme","light");

        themeToggle.innerHTML =
        `<i class="fa-solid fa-moon"></i>`;

    }

});

// Load Saved Theme

window.addEventListener("load", () => {

    const savedTheme = localStorage.getItem("theme");

    if(savedTheme === "dark"){

        document.body.classList.add("dark");

        themeToggle.innerHTML =
        `<i class="fa-solid fa-sun"></i>`;

    }

});

// =========================
// TYPING EFFECT
// =========================

const typingText = document.getElementById("typing-text");

if(typingText){

    const words = [

        "B.Tech CSE AIML Student",
        "Frontend Developer",
        "AI & ML Learner",
        "Creative Thinker",
        "Tech Enthusiast"

    ];

    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function typeEffect(){

        const currentWord = words[wordIndex];

        if(isDeleting){

            typingText.textContent =
            currentWord.substring(0,charIndex--);

        }

        else{

            typingText.textContent =
            currentWord.substring(0,charIndex++);

        }

        let speed = isDeleting ? 60 : 120;

        // Word Complete

        if(!isDeleting && charIndex === currentWord.length){

            speed = 1500;
            isDeleting = true;

        }

        // Word Deleted

        else if(isDeleting && charIndex === 0){

            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;

        }

        setTimeout(typeEffect,speed);

    }

    typeEffect();

}

// =========================
// SCROLL REVEAL ANIMATION
// =========================

const revealElements = document.querySelectorAll(

    ".intro-card, .about-card, .skills-card, .project-card, .certificate-card, .experience-card, .achievement-card, .hackathon-card, .future-card, .growth-card, .idea-card, .benefit-card, .future-goal-card, .extra-card, .learning-card"

);

function revealOnScroll(){

    revealElements.forEach((element) => {

        const windowHeight = window.innerHeight;
        const revealTop = element.getBoundingClientRect().top;
        const revealPoint = 100;

        if(revealTop < windowHeight - revealPoint){

            element.classList.add("active-reveal");

        }

    });

}

window.addEventListener("scroll", revealOnScroll);

// =========================
// ACTIVE REVEAL STYLE
// =========================

const style = document.createElement("style");

style.innerHTML = `

.active-reveal{

    animation:fadeUp 0.8s ease forwards;

}

@keyframes fadeUp{

    from{

        opacity:0;
        transform:translateY(40px);

    }

    to{

        opacity:1;
        transform:translateY(0);

    }

}

`;

document.head.appendChild(style);

// =========================
// CONTACT FORM
// =========================

const contactForm = document.querySelector(".contact-form");

if(contactForm){

    contactForm.addEventListener("submit",(e)=>{

        e.preventDefault();

        alert(
            "Message sent successfully!"
        );

        contactForm.reset();

    });

}

// =========================
// NAVBAR SHADOW ON SCROLL
// =========================

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll",()=>{

    if(window.scrollY > 50){

        navbar.style.boxShadow =
        "0 10px 30px rgba(0,0,0,0.08)";

    }

    else{

        navbar.style.boxShadow = "none";

    }

});

// =========================
// SMOOTH BUTTON HOVER
// =========================

const buttons = document.querySelectorAll(

    ".primary-btn, .secondary-btn"

);

buttons.forEach((button)=>{

    button.addEventListener("mouseenter",()=>{

        button.style.transform =
        "translateY(-5px) scale(1.03)";

    });

    button.addEventListener("mouseleave",()=>{

        button.style.transform =
        "translateY(0px) scale(1)";

    });

});

// =========================
// FLOATING BLUR ANIMATION
// =========================

const blur1 = document.querySelector(".blur1");
const blur2 = document.querySelector(".blur2");

window.addEventListener("mousemove",(e)=>{

    let x = e.clientX / 50;
    let y = e.clientY / 50;

    blur1.style.transform =
    `translate(${x}px, ${y}px)`;

    blur2.style.transform =
    `translate(-${x}px, -${y}px)`;

});