
/*
    DavieTech Innovations
    MAIN JAVASCRIPT
*/

document.addEventListener("DOMContentLoaded", function () {

    "use strict";


    /*
        1. MOBILE NAVIGATION
    */

    const menuToggle = document.getElementById("menuToggle");
    const navMenu = document.getElementById("navMenu");

    if (menuToggle && navMenu) {

        menuToggle.addEventListener("click", function () {

            navMenu.classList.toggle("active");

            const isOpen = navMenu.classList.contains("active");

            menuToggle.setAttribute("aria-expanded", isOpen);

            menuToggle.setAttribute(
                "aria-label",
                isOpen ? "Close navigation menu" : "Open navigation menu"
            );

        });

        // Close the menu after clicking a navigation link
        navMenu.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                navMenu.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.setAttribute(
                    "aria-label",
                    "Open navigation menu"
                );

            });

        });

        // Close the menu when clicking outside it
        document.addEventListener("click", function (event) {

            if (
                !navMenu.contains(event.target) &&
                !menuToggle.contains(event.target)
            ) {

                navMenu.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.setAttribute(
                    "aria-label",
                    "Open navigation menu"
                );

            }

        });

        // Close the menu when the screen becomes wider
        window.addEventListener("resize", function () {

            if (window.innerWidth > 768) {

                navMenu.classList.remove("active");

                menuToggle.setAttribute("aria-expanded", "false");

                menuToggle.setAttribute(
                    "aria-label",
                    "Open navigation menu"
                );

            }

        });

    }


    /*
        2. ACTIVE NAVIGATION LINK
    */

    
    /*
        2. ACTIVE NAVIGATION LINK
    */

    const sections = document.querySelectorAll("section[id]");

    const sectionLinks = document.querySelectorAll(
        '.nav-menu a[href*="#"]'
    );

    function updateActiveNavigation() {

        let currentSection = "";

        sections.forEach(function (section) {

            const sectionTop = section.offsetTop - 150;

            if (window.scrollY >= sectionTop) {
                currentSection = section.getAttribute("id");
            }

        });

        sectionLinks.forEach(function (link) {

            link.classList.remove("active");

            const linkURL = new URL(link.href, window.location.origin);

            if (
                linkURL.pathname === window.location.pathname &&
                linkURL.hash === "#" + currentSection
            ) {
                link.classList.add("active");
            }

        });

        // Highlight Home when at the top
        if (window.scrollY < 100) {

            sectionLinks.forEach(function (link) {
                link.classList.remove("active");
            });

            const homeLink = document.querySelector(
                '.nav-menu a[href="/"]'
            );

            if (homeLink) {
                homeLink.classList.add("active");
            }

        }

    } // This closes updateActiveNavigation()

    window.addEventListener(
        "scroll",
        updateActiveNavigation,
        { passive: true }
    );

    updateActiveNavigation();

    /*
        3. HEADER SCROLL EFFECT
    */

    const siteHeader = document.querySelector(".site-header");

    function headerScrollEffect() {

        if (!siteHeader) {
            return;
        }

        if (window.scrollY > 50) {

            siteHeader.classList.add("header-scrolled");

        } else {

            siteHeader.classList.remove("header-scrolled");

        }

    }

    window.addEventListener(
        "scroll",
        headerScrollEffect,
        { passive: true }
    );

    headerScrollEffect();


    /*
        4. SMOOTH SCROLLING
    */

    const anchorLinks = document.querySelectorAll('a[href*="#"]');

    anchorLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            const linkURL = new URL(link.href, window.location.origin);

            // Only handle links pointing to this page
            if (linkURL.pathname !== window.location.pathname) {
                return;
            }

            const targetID = linkURL.hash;

            if (!targetID || targetID === "#") {
                return;
            }

            const targetElement = document.querySelector(targetID);

            if (!targetElement) {
                return;
            }

            event.preventDefault();

            const headerHeight = siteHeader
                ? siteHeader.offsetHeight
                : 0;

            const targetPosition =
                targetElement.getBoundingClientRect().top +
                window.scrollY -
                headerHeight;

            window.scrollTo({
                top: targetPosition,
                behavior: "smooth"
            });

            history.pushState(null, "", targetID);

        });

    });


    /*
        5. SCROLL REVEAL
    */

    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (!entry.isIntersecting) {
                        return;
                    }

                    entry.target.classList.add("revealed");

                    observer.unobserve(entry.target);

                });

            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(function (element) {

            revealObserver.observe(element);

        });

    } else {

        revealElements.forEach(function (element) {

            element.classList.add("revealed");

        });

    }


    /*
        6. ABOUT SECTION REVEAL
    */

    const aboutSection = document.querySelector(".about-section");

    if (
        aboutSection &&
        "IntersectionObserver" in window
    ) {

        const aboutObserver = new IntersectionObserver(
            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (!entry.isIntersecting) {
                        return;
                    }

                    aboutSection.classList.add("about-visible");

                    observer.unobserve(aboutSection);

                });

            },
            {
                threshold: 0.15
            }
        );

        aboutObserver.observe(aboutSection);

    } else if (aboutSection) {

        aboutSection.classList.add("about-visible");

    }


    /*
        7. SERVICE AND CONTENT CARD EFFECTS
    */

    const cards = document.querySelectorAll(
        ".service-card, .portfolio-card, .training-card, .blog-card"
    );

    cards.forEach(function (card) {

        card.addEventListener("mouseenter", function () {

            card.classList.add("card-hover");

        });

        card.addEventListener("mouseleave", function () {

            card.classList.remove("card-hover");

        });

    });


    /*
        8. BACK TO TOP BUTTON
    */

    let backToTop = document.getElementById("backToTop");

    if (!backToTop) {

        backToTop = document.createElement("button");

        backToTop.id = "backToTop";

        backToTop.type = "button";

        backToTop.setAttribute(
            "aria-label",
            "Back to top"
        );

        backToTop.textContent = "↑";

        document.body.appendChild(backToTop);

    }

    function updateBackToTop() {

        if (window.scrollY > 500) {

            backToTop.classList.add("show");

        } else {

            backToTop.classList.remove("show");

        }

    }

    window.addEventListener(
        "scroll",
        updateBackToTop,
        { passive: true }
    );

    backToTop.addEventListener("click", function () {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

    updateBackToTop();


    /*
        9. DISABLE EMPTY LINKS
    */

    const emptyLinks = document.querySelectorAll('a[href="#"]');

    emptyLinks.forEach(function (link) {

        link.addEventListener("click", function (event) {

            event.preventDefault();

        });

    });


    /*
        10. PAGE LOADED
    */

    document.body.classList.add("page-loaded");


    /*
        11. REDUCED MOTION
    */

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if (reducedMotion) {

        document.documentElement.classList.add("reduce-motion");

    }


    /*
        12. CONSOLE MESSAGE
    */

    console.log(
        "DavieTech Innovations JavaScript loaded successfully."
    );

});
