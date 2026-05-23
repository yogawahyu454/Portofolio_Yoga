console.log("Portfolio Loaded");

/* ============================================================
   NAVBAR GLOW
   ============================================================ */
window.addEventListener("scroll", () => {
    const navbar = document.querySelector(".navbar");
    navbar.classList.toggle("scrolled", window.scrollY > 20);
});

/* ============================================================
   TYPEWRITER
   ============================================================ */
const words = ["Web Developer", "Frontend Developer", "Website Builder"];
let wi = 0, wj = 0, deleting = false;

function typeEffect() {
    const element = document.getElementById("typewriter");
    if (!element) return;

    if (!deleting && wj < words[wi].length) {
        element.textContent += words[wi][wj++];
    } else if (deleting && wj > 0) {
        element.textContent = element.textContent.slice(0, -1);
        wj--;
    } else {
        deleting = !deleting;
        if (!deleting) wi = (wi + 1) % words.length;
    }
    setTimeout(typeEffect, deleting ? 80 : 120);
}

typeEffect();

/* ============================================================
   TECH ICONS
   ============================================================ */

const techs = [
    { class: "icon-html", svg:`<svg viewBox="0 0 128 128"><path fill="#E44D26" d="M19 0l8 90 37 10 37-10 8-90z"/><path fill="#F16529" d="M64 98l30-8 7-76H64z"/><path fill="#EBEBEB" d="M64 26H39l1 12h24zm0 24H40l1 12h23zm0 24l-21-6-1-8H31l2 21 31 9z"/><path fill="#fff" d="M64 26h25l-1 12H64zm0 24h22l-1 12H64zm0 24v15l22-6 1-9z"/></svg>` },
    { class: "icon-css", svg:`<svg viewBox="0 0 128 128"><path fill="#1572B6" d="M19 0l8 90 37 10 37-10 8-90z"/><path fill="#33A9DC" d="M64 98l30-8 7-76H64z"/><path fill="#EBEBEB" d="M64 26H39l1 12h24zm0 24H40l1 12h23zm0 24l-21-6-1-8H31l2 21 31 9z"/><path fill="#fff" d="M64 26h25l-1 12H64zm0 24h22l-1 12H64zm0 24v15l22-6 1-9z"/></svg>` },
    { class: "icon-js", svg:`<svg viewBox="0 0 128 128"><rect width="128" height="128" fill="#F7DF1E"/><text x="64" y="85" font-size="60" font-weight="800" fill="#000" text-anchor="middle">JS</text></svg>` },
    { class: "icon-bootstrap", svg:`<svg viewBox="0 0 128 128"><rect width="128" height="128" rx="25" fill="#7952B3"/><text x="64" y="82" font-size="60" font-weight="800" fill="#fff" text-anchor="middle">B</text></svg>` },
    { class: "icon-react", svg:`<svg viewBox="0 0 128 128"><circle cx="64" cy="64" r="11" fill="#61DAFB"/><g fill="none" stroke="#61DAFB" stroke-width="7"><ellipse rx="56" ry="22" cx="64" cy="64"/><ellipse rx="56" ry="22" cx="64" cy="64" transform="rotate(60 64 64)"/><ellipse rx="56" ry="22" cx="64" cy="64" transform="rotate(120 64 64)"/></g></svg>` },
    { class: "icon-laravel", svg:`<svg viewBox="0 0 256 256"><path fill="#FF2D20" d="M52 32l52 30v60L52 92V32zm52 30l52-30v60l-52 30V62zm52-30l52 30v60l-52-30V32zm-52 150l52-30v60l-52 30v-60zm52-30l52-30v60l-52 30v-60z"/></svg>` },
    { class: "icon-php", svg:`<svg viewBox="0 0 128 128"><ellipse cx="64" cy="64" rx="55" ry="35" fill="#4F5B93"/><text x="64" y="78" font-size="40" font-weight="900" fill="white" text-anchor="middle">PHP</text></svg>` }
];

/* ============================================================
   ORBIT ICONS
   ============================================================ */

(function createOrbitBubbles() {
    const container = document.getElementById("bubblesContainer");
    if (!container) return;

    const cx = container.offsetWidth / 2;
    const cy = container.offsetHeight / 2;

    techs.forEach((tech) => {
        const bubble = document.createElement("div");
        bubble.classList.add("bubble", tech.class);
        bubble.innerHTML = tech.svg;
        container.appendChild(bubble);

        let angle = Math.random() * Math.PI * 2;
        const radius = 150 + Math.random() * 150;
        const speed = 0.001 + Math.random() * 0.002;

        function animate() {
            angle += speed;
            bubble.style.transform =
                `translate(${cx + Math.cos(angle)*radius}px, ${cy + Math.sin(angle)*radius}px)`;
            requestAnimationFrame(animate);
        }

        animate();
    });
})();

/* ============================================================
   BASIC SLIDER (NO CHANGE)
   ============================================================ */

const certList = [
    { img:"assets/certificates/React.png",     title:"HTML & CSS Mastery", desc:"Strong foundation in HTML + CSS styling." },
    { img:"assets/certificates/Bootstrap.png", title:"JavaScript Programming", desc:"JS basics, DOM, events, logic." },
    { img:"assets/certificates/FullStack.png", title:"Bootstrap Framework", desc:"Bootstrap components & responsive system." },
    { img:"assets/certificates/Basic.png",     title:"Fullstack Laravel", desc:"Laravel routing, Blade, controllers." }
];

function showCertBasic(i) {
    document.getElementById("certImage").src = certList[i].img;
    document.getElementById("certTitle").textContent = certList[i].title;
    document.getElementById("certDesc").textContent = certList[i].desc;
}

let basicIndex = 0;
function nextCertBasic() { basicIndex = (basicIndex+1)%certList.length; showCertBasic(basicIndex); }
function prevCertBasic() { basicIndex = (basicIndex-1+certList.length)%certList.length; showCertBasic(basicIndex); }

/* ============================================================
   STACK-CAROUSEL (MAIN)
   ============================================================ */

const certs = [
    { img:"assets/certificates/React.png",     title:"React JS Certificate", desc:"Successfully completed the Intermediate React JS learning path, deepening my understanding of component-based architecture and state management." },
    { img:"assets/certificates/Bootstrap.png", title:"Bootstrap Certificate", desc:"Learned to implement responsive design and rapid UI development using the Bootstrap Framework." },
    { img:"assets/certificates/FullStack.png", title:"Fullstack Certificate", desc:"Acquired a solid foundation in Fullstack Web Development, covering the essential roadmap for building end-to-end web applications." },
    { img:"assets/certificates/Basic.png",     title:"Basic Web Certificate", desc:"Mastered the core building blocks of the web (HTML, CSS, and JavaScript) to create structured and interactive web pages." }
];

let active = 0;
const carousel = document.getElementById("stackCarousel");

/* ============================================================
   TYPING EFFECT FOR TEXT
   ============================================================ */

function typeText(element, text, speed = 18) {
    element.innerHTML = "";
    let i = 0;

    function type() {
        if (i < text.length) {

            // spasi normal
            if (text[i] === " ") {
                element.innerHTML += " ";
            } else {
                element.innerHTML += text[i];
            }

            i++;
            setTimeout(type, speed);
        }
    }
    type();
}



/* ============================================================
   ANIMATE TEXT (FADE + SLIDE)
   ============================================================ */

function animateText() {
    const title = document.getElementById("certTitle");
    const desc = document.getElementById("certDesc");

    title.classList.remove("show");
    desc.classList.remove("show");

    setTimeout(() => {
        title.classList.add("show");
        desc.classList.add("show");
    }, 50);
}

/* ============================================================
   RENDER STACK CARDS
   ============================================================ */

function renderCards() {
    carousel.innerHTML = "";

    for (let i = 0; i < 3; i++) {
        let index = (active + i) % certs.length;

        const card = document.createElement("div");
        card.classList.add("stack-card", `layer-${i}`);
        card.style.backgroundImage = `url(${certs[index].img})`;

        if (i === 0) {
            enableSwipe(card);

            card.classList.add("appear");
            setTimeout(() => card.classList.remove("appear"), 900);
        }

        carousel.appendChild(card);
    }

    const title = document.getElementById("certTitle");
    const desc = document.getElementById("certDesc");

    setTimeout(() => {
        typeText(title, certs[active].title, 40);
        typeText(desc, certs[active].desc, 18);
    }, 300);
}

/* ============================================================
   SLIDE FUNCTION
   ============================================================ */

function nextSlide(direction = "right") {
    const card = document.querySelector(".layer-0");
    void card.offsetWidth;

    card.classList.add(direction === "left" ? "swipe-left" : "swipe-right");

    setTimeout(() => {
        active = (active + 1) % certs.length;
        renderCards();
    }, 420);
}

/* ============================================================
   SWIPE EVENT
   ============================================================ */

function enableSwipe(card) {
    let startX = 0;

    card.addEventListener("mousedown", e => startX = e.clientX);
    card.addEventListener("mouseup", e => {
        const endX = e.clientX;
        if (endX - startX > 80) nextSlide("left");
        else if (startX - endX > 80) nextSlide("right");
    });

    card.addEventListener("touchstart", e => startX = e.touches[0].clientX);
    card.addEventListener("touchend", e => {
        const endX = e.changedTouches[0].clientX;
        if (endX - startX > 60) nextSlide("left");
        else if (startX - endX > 60) nextSlide("right");
    });
}


renderCards();

/* ===========================================================
   PROJECT DATA (FINAL, WITH 4 IMAGES EACH)
=========================================================== */
const xprojData = [
  {
    title: "Stockify",
    desc: "A smart warehouse management system built for inventory tracking and control.",
    short: "Simple inventory management with real-time stock tracking.",
    github: "https://github.com/yogawahyu454/Stockify.git",
    images: [
      "assets/projects/project1.png",
      "assets/projects/project1-2.png",
      "assets/projects/project1-3.png",
      "assets/projects/project1-4.png"
    ]
  },

  {
    title: "Reseller",
    desc: "A reseller management platform with clean UI and automated tracking.",
    short: "Modern reseller platform with smooth UI.",
    github: "https://github.com/",
    images: [
      "assets/projects/project2.png",
      "assets/projects/project2-2.png",
      "assets/projects/project2-3.png",
      "assets/projects/project2-4.png"
    ]
  },

  {
    title: "E-Commerce UI",
    desc: "A premium storefront UI with elegant transitions.",
    short: "Clean shopping UI focused on usability.",
    github: "https://github.com/",
    images: [
      "assets/projects/project3.jpg",
      "assets/projects/project3-2.jpg",
      "assets/projects/project3-3.jpg",
      "assets/projects/project3-4.jpg"
    ]
  },

  {
    title: "Dashboard Admin",
    desc: "A complete admin dashboard with charts & analytics.",
    short: "Interactive dashboard with analytics.",
    github: "https://github.com/",
    images: [
      "assets/projects/project4.jpg",
      "assets/projects/project4-2.jpg",
      "assets/projects/project4-3.jpg",
      "assets/projects/project4-4.jpg"
    ]
  },

  {
    title: "Chat App UI",
    desc: "A modern messaging UI with smooth animations.",
    short: "Stylish messaging interface with smooth transitions.",
    github: "https://github.com/",
    images: [
      "assets/projects/project5.jpg",
      "assets/projects/project5-2.jpg",
      "assets/projects/project5-3.jpg",
      "assets/projects/project5-4.jpg"
    ]
  }
];

/* ===========================================================
   SELECTOR MODAL
=========================================================== */
const modal = document.getElementById("xproj-modal");
const modalClose = document.getElementById("xproj-close");
const modalTitle = document.getElementById("xproj-modal-title");
const modalDesc = document.getElementById("xproj-modal-desc");
const modalGithub = document.getElementById("xproj-modal-github");
const mainImg = document.getElementById("xproj-main-img");

/* ===========================================================
   RENDER PROJECT CARDS
=========================================================== */
function renderXProjCards() {
    const track = document.querySelector(".xproj-track");
    track.innerHTML = "";

    xprojData.forEach((p, i) => {
        const card = document.createElement("div");
        card.className = "xproj-card";

        card.innerHTML = `
            <img src="${p.images[0]}" class="xproj-img" alt="">
            <h3 class="xproj-name">${p.title}</h3>
            <p class="xproj-shortdesc">${p.short}</p>
            <button class="xproj-btn" data-id="${i}">View Detail</button>
        `;

        track.appendChild(card);
    });

    // clone for infinite loop
    const cloneList = [...track.children].map(c => c.cloneNode(true));
    cloneList.forEach(clone => track.appendChild(clone));
}

renderXProjCards();


/* ===========================================================
   EVENT BUTTON — WORKS EVEN AFTER CLONE
=========================================================== */
document.addEventListener("click", function (e) {
    if (e.target.classList.contains("xproj-btn")) {
        const id = e.target.dataset.id;
        openXProj(id);
    }
});


/* ===========================================================
   OPEN PROJECT MODAL
=========================================================== */
function openXProj(id) {
    const p = xprojData[id];

    modal.style.display = "flex";

    mainImg.src = p.images[0];
    modalTitle.textContent = p.title;
    modalDesc.textContent = p.desc;
    modalGithub.href = p.github;

    document.getElementById("xpimg1").src = p.images[0];
    document.getElementById("xpimg2").src = p.images[1];
    document.getElementById("xpimg3").src = p.images[2];
    document.getElementById("xpimg4").src = p.images[3];

    // --- pasang event klik thumbnail (popup muncul di dalam modal)
    document.querySelectorAll(".xproj-thumb").forEach(thumb => {
        thumb.onclick = () => openMediumImgInside(thumb.src);
    });
}


/* ===========================================================
   GANTI GAMBAR UTAMA
=========================================================== */
function setMainImage(src) {
    mainImg.src = src;
}


/* ===========================================================
   MEDIUM PREVIEW — INSIDE PROJECT MODAL
=========================================================== */
function openMediumImgInside(src) {
    const wrap = document.getElementById("imgPreviewInside");
    const img  = document.getElementById("imgPreviewInsideImg");

    img.src = src;
    wrap.style.display = "flex";
}

// Tombol close
document.getElementById("imgPreviewInsideClose").onclick = function () {
    document.getElementById("imgPreviewInside").style.display = "none";
};


/* ===========================================================
   CLOSE PROJECT MODAL
=========================================================== */
modalClose.onclick = () => modal.style.display = "none";

modal.onclick = (e) => {
    if (e.target.id === "xproj-modal") {
        modal.style.display = "none";
    }
};





/* ===============================
   ABOUT SCROLL ANIMATION
=============================== */
function revealAbout() {
    document.querySelectorAll("[aos]").forEach(el => {
        const rect = el.getBoundingClientRect();
        if (rect.top < window.innerHeight - 80) {
            el.classList.add("aos-show");
        }
    });
}

window.addEventListener("scroll", revealAbout);
window.addEventListener("load", revealAbout);
