
/* =========================================
   MOBILE MENU
========================================= */

const menuBtn = document.getElementById("menuBtn");
const mobileMenu = document.getElementById("mobileMenu");

if (menuBtn && mobileMenu) {

    menuBtn.addEventListener("click", () => {

        mobileMenu.classList.toggle("show");

    });


    // Close menu when a link is clicked

    const mobileLinks = mobileMenu.querySelectorAll("a");

    mobileLinks.forEach(link => {

        link.addEventListener("click", () => {

            mobileMenu.classList.remove("show");

        });

    });

}


/* =========================================
   CARD RIGHT-TO-LEFT ANIMATION
========================================= */

document.addEventListener("DOMContentLoaded", () => {

    const cards = document.querySelectorAll(".reveal-card");

    cards.forEach(card => {

        card.classList.add("reveal");

    });


    // Check if browser supports IntersectionObserver

    if ("IntersectionObserver" in window) {

        const observer = new IntersectionObserver(

            (entries, observer) => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("show");

                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.15
            }

        );


        cards.forEach(card => {

            observer.observe(card);

        });

    } else {

        // Fallback for older browsers

        cards.forEach(card => {

            card.classList.add("show");

        });

    }

});


/* =========================================
   CLOSE MOBILE MENU WHEN RESIZING
========================================= */

window.addEventListener("resize", () => {

    if (window.innerWidth > 1000) {

        if (mobileMenu) {
            mobileMenu.classList.remove("show");
        }

    }

});


