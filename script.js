//================ FILTER =================//

const filterBtns = document.querySelectorAll(".filter-btn");
const galleryItems = document.querySelectorAll(".gallery-item");

filterBtns.forEach(btn => {

    btn.addEventListener("click", () => {

        // Active button
        filterBtns.forEach(b => b.classList.remove("active"));
        btn.classList.add("active");

        const filter = btn.dataset.filter;

        galleryItems.forEach(item => {

            if (filter === "all" || item.classList.contains(filter)) {

                item.style.display = "";

                setTimeout(() => {
                    item.style.opacity = "1";
                    item.style.transform = "translateY(0) scale(1)";
                }, 20);

            } else {

                item.style.opacity = "0";
                item.style.transform = "translateY(20px) scale(.9)";

                setTimeout(() => {
                    item.style.display = "none";
                }, 250);

            }

        });

    });

});

//================ LIGHTBOX =================//

const lightbox = document.querySelector(".lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const images = document.querySelectorAll(".gallery-item img");

const closeBtn = document.querySelector(".close");
const nextBtn = document.querySelector(".next");
const prevBtn = document.querySelector(".prev");

let currentIndex = 0;

function showImage(index) {

    currentIndex = index;

    lightbox.classList.add("show");

    lightboxImg.src = images[currentIndex].src;

}

images.forEach((img, index) => {

    img.addEventListener("click", () => {

        showImage(index);

    });

});

// Close

if (closeBtn) {

    closeBtn.addEventListener("click", () => {

        lightbox.classList.remove("show");

    });

}

// Click outside

lightbox.addEventListener("click", (e) => {

    if (e.target === lightbox) {

        lightbox.classList.remove("show");

    }

});

// Next

if (nextBtn) {

    nextBtn.addEventListener("click", () => {

        currentIndex++;

        if (currentIndex >= images.length) {

            currentIndex = 0;

        }

        lightboxImg.src = images[currentIndex].src;

    });

}

// Previous

if (prevBtn) {

    prevBtn.addEventListener("click", () => {

        currentIndex--;

        if (currentIndex < 0) {

            currentIndex = images.length - 1;

        }

        lightboxImg.src = images[currentIndex].src;

    });

}

// Keyboard

document.addEventListener("keydown", (e) => {

    if (!lightbox.classList.contains("show")) return;

    if (e.key === "Escape") {

        lightbox.classList.remove("show");

    }

    if (e.key === "ArrowRight" && nextBtn) {

        nextBtn.click();

    }

    if (e.key === "ArrowLeft" && prevBtn) {

        prevBtn.click();

    }

});

//================ SCROLL TOP =================//

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topBtn.classList.add("show");

    } else {

        topBtn.classList.remove("show");

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

//================ REVEAL =================//

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

        }

    });

}, {
    threshold: 0.15
});

galleryItems.forEach(item => {

    observer.observe(item);

});
/*================ 3D CARD EFFECT ================*/

const galleryCards = document.querySelectorAll(".gallery-item");

galleryCards.forEach(card => {

    card.addEventListener("mousemove", (e) => {

        const rect = card.getBoundingClientRect();

        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;

        const rotateY = ((x / rect.width) - 0.5) * 16;
        const rotateX = ((0.5 - y / rect.height)) * 16;

        card.style.transform = `
            perspective(1000px)
            rotateX(${rotateX}deg)
            rotateY(${rotateY}deg)
            translateY(-10px)
            scale(1.03)
        `;

    });

    card.addEventListener("mouseleave", () => {

        card.style.transform = `
            perspective(1000px)
            rotateX(0)
            rotateY(0)
            translateY(0)
            scale(1)
        `;

    });

});
// cursor glow
const glow=document.querySelector(".cursor-glow");

document.addEventListener("mousemove",(e)=>{

    glow.style.left=e.clientX+"px";
    glow.style.top=e.clientY+"px";

});

galleryCards.forEach(card=>{

    const shine=document.createElement("span");

    card.appendChild(shine);

    card.addEventListener("mouseenter",()=>{

        shine.animate([

            {
                transform:"translateX(-120%)"
            },

            {
                transform:"translateX(120%)"
            }

        ],{

            duration:700

        });

    });

});