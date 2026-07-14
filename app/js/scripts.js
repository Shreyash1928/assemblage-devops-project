/* =====================================================
   Assemblage Infrastructure Showcase
   script.js
   Author : Shreyash Wadkar
===================================================== */

"use strict";

/* ============================================
        DOM ELEMENTS
============================================ */

const navbar = document.querySelector("header");

const navLinks = document.querySelectorAll(".nav-links a");

const sections = document.querySelectorAll("section");

const revealItems = document.querySelectorAll(
    ".about-card,.service-card,.grid-card,.project-card,.stat-card,.section-title"
);

const stats = document.querySelectorAll(".stat-card h2");

const buttons = document.querySelectorAll(".btn-primary,.btn-secondary");

/* ============================================
        STICKY NAVBAR
============================================ */

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        navbar.style.background = "rgba(5,8,22,.95)";
        navbar.style.boxShadow = "0 10px 25px rgba(0,0,0,.4)";
    }

    else {

        navbar.style.background = "rgba(5,8,22,.75)";
        navbar.style.boxShadow = "none";

    }

});


/* ============================================
        ACTIVE NAVIGATION
============================================ */

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 120;

        if (window.scrollY >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    navLinks.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {

            link.classList.add("active");

        }

    });

});


/* ============================================
        REVEAL ON SCROLL
============================================ */

const reveal = () => {

    revealItems.forEach(item => {

        const top = item.getBoundingClientRect().top;

        if (top < window.innerHeight - 120) {

            item.classList.add("active");

        }

    });

};

window.addEventListener("scroll", reveal);

reveal();


/* ============================================
        COUNTER
============================================ */

let started = false;

function runCounter() {

    if (started) return;

    const section = document.querySelector(".stats");

    if (!section) return;

    const top = section.getBoundingClientRect().top;

    if (top < window.innerHeight - 100) {

        started = true;

        stats.forEach(counter => {

            const targetText = counter.innerText;

            const number = parseInt(targetText);

            if (isNaN(number)) return;

            let count = 0;

            const speed = number / 80;

            const update = () => {

                count += speed;

                if (count < number) {

                    counter.innerText = Math.floor(count);

                    requestAnimationFrame(update);

                }

                else {

                    counter.innerText = targetText;

                }

            };

            update();

        });

    }

}

window.addEventListener("scroll", runCounter);


/* ============================================
        SMOOTH SCROLL
============================================ */

navLinks.forEach(link => {

    link.addEventListener("click", e => {

        e.preventDefault();

        const id = link.getAttribute("href");

        const target = document.querySelector(id);

        if (!target) return;

        window.scrollTo({

            top: target.offsetTop - 70,

            behavior: "smooth"

        });

    });

});


/* ============================================
        HERO PARALLAX
============================================ */

window.addEventListener("mousemove", e => {

    const circles = document.querySelectorAll(".circle");

    const x = e.clientX / window.innerWidth;

    const y = e.clientY / window.innerHeight;

    circles.forEach((circle, index) => {

        const speed = (index + 1) * 15;

        circle.style.transform =
            `translate(${x * speed}px,${y * speed}px)`;

    });

});


/* ============================================
        BUTTON RIPPLE
============================================ */

buttons.forEach(button => {

    button.addEventListener("click", function (e) {

        const ripple = document.createElement("span");

        ripple.classList.add("ripple");

        const rect = this.getBoundingClientRect();

        ripple.style.left = e.clientX - rect.left + "px";

        ripple.style.top = e.clientY - rect.top + "px";

        this.appendChild(ripple);

        setTimeout(() => {

            ripple.remove();

        }, 600);

    });

});


/* ============================================
        BACK TO TOP BUTTON
============================================ */

const topBtn = document.createElement("button");

topBtn.innerHTML = "↑";

topBtn.className = "top-btn";

document.body.appendChild(topBtn);

topBtn.style.cssText = `
position:fixed;
bottom:30px;
right:30px;
width:48px;
height:48px;
border:none;
border-radius:50%;
background:#00d4ff;
color:#000;
font-size:20px;
font-weight:bold;
cursor:pointer;
display:none;
z-index:999;
box-shadow:0 10px 25px rgba(0,212,255,.35);
`;

window.addEventListener("scroll", () => {

    if (window.scrollY > 400) {

        topBtn.style.display = "block";

    }

    else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});


/* ============================================
        CONSOLE MESSAGE
============================================ */

console.log(`
=========================================
 Assemblage Infrastructure Showcase

 Developed by:
 Shreyash Wadkar

 HTML
 CSS
 JavaScript
 Docker
 AWS
 Kubernetes
 Terraform
 GitHub Actions

=========================================
`);


/* ============================================
        LOADED
============================================ */

window.addEventListener("load", () => {

    document.body.classList.add("loaded");

});