
/* =========================================================
   AURA DREAM MAKERS
   FINAL PROFESSIONAL WEBSITE JAVASCRIPT
   File: assets/js/site.js

   FEATURES
   01. Configuration
   02. Dynamic Navigation
   03. Dynamic Header
   04. Dynamic Footer
   05. Responsive Mobile Menu
   06. Header Scroll Effect
   07. Floating WhatsApp Button
   08. Website Share
   09. Toast Notifications
   10. Scroll Reveal Animations
   11. 3D Card Hover Effects
   12. Gallery Data
   13. Gallery Filters
   14. Image & Video Lightbox
   15. Camera Capture
   16. Camera Retake
   17. Photo Upload Preview
   18. Booking Form - WhatsApp
   19. Contact Form - Email
   20. Dynamic Contact Details
   21. Resource Cleanup
   22. Website Initialization
========================================================= */

(() => {
    "use strict";


    /* =====================================================
       01. CONFIGURATION
    ===================================================== */

    const cfg = window.AURA_CONFIG || {};

    const studioName = cfg.studioName || "AURA DREAM MAKERS";
    const tagline = cfg.tagline || "EVENT MANAGEMENT";

    const whatsappNumber = String(cfg.whatsappNumber || "")
        .replace(/\D/g, "");

    const email = String(cfg.email || "").trim();
    const phone = String(cfg.phone || "").trim();
    const locationName = cfg.location || "Tamil Nadu, India";

    const instagram = String(cfg.instagram || "").trim();

    const currentPage =
        window.location.pathname.split("/").pop() || "index.html";


    /* =====================================================
       02. HELPER FUNCTIONS
    ===================================================== */

    function escapeHTML(value) {

        return String(value ?? "").replace(/[&<>"']/g, character => ({
            "&": "&amp;",
            "<": "&lt;",
            ">": "&gt;",
            '"': "&quot;",
            "'": "&#39;"
        })[character]);

    }


    function safeExternalURL(value) {

        try {

            const url = new URL(value);

            if (url.protocol === "https:" || url.protocol === "http:") {
                return url.href;
            }

        } catch (error) {
            // Invalid URL.
        }

        return "#";

    }


    function getSafeInstagram() {

        return safeExternalURL(instagram);

    }


    const safeStudioName = escapeHTML(studioName);
    const safeTagline = escapeHTML(tagline);
    const safePhone = escapeHTML(phone);
    const safeEmail = escapeHTML(email);
    const safeLocation = escapeHTML(locationName);
    const safeInstagram = escapeHTML(getSafeInstagram());

    const phoneLink = phone.replace(/[^\d+]/g, "");


    /* =====================================================
       03. NAVIGATION ITEMS
    ===================================================== */

    const navItems = [
        ["Home", "index.html"],
        ["About", "about.html"],
        ["Events", "events.html"],
        ["Services", "services.html"],
        ["Gallery", "gallery.html"],
        ["Videos", "videos.html"],
        ["Packages", "packages.html"],
        ["Booking", "booking.html"],
        ["Contact", "contact.html"]
    ];


    /* =====================================================
       04. DYNAMIC HEADER
    ===================================================== */

    const header = `
        <header class="topbar">

            <div class="container nav">

                <a class="brand" href="index.html">

                    <img
                        src="assets/aura-dream-makers-logo.png"
                        alt="${safeStudioName} logo"
                    >

                    <span>
                        ${safeStudioName}
                        <small>${safeTagline}</small>
                    </span>

                </a>


                <nav
                    class="navlinks"
                    id="navlinks"
                    aria-label="Main navigation"
                >

                    ${navItems.map(([name, url]) => {

                        const isActive = currentPage === url;

                        return `
                            <a
                                href="${url}"
                                class="${isActive ? "active" : ""}"
                                ${isActive ? 'aria-current="page"' : ""}
                            >
                                ${name}
                            </a>
                        `;

                    }).join("")}

                </nav>


                <a
                    class="btn header-booking-btn"
                    href="booking.html"
                >
                    PLAN YOUR EVENT ↗
                </a>


                <button
                    class="menu-btn"
                    id="menuBtn"
                    type="button"
                    aria-label="Open menu"
                    aria-controls="navlinks"
                    aria-expanded="false"
                >
                    ☰
                </button>

            </div>

        </header>
    `;


    if (!document.querySelector(".topbar")) {
        document.body.insertAdjacentHTML("afterbegin", header);
    }


    /* =====================================================
       05. DYNAMIC FOOTER
    ===================================================== */

    const footer = `
        <footer class="footer">

            <div class="container">

                <div class="footer-grid">


                    <!-- BRAND INFORMATION -->

                    <div>

                        <a class="brand" href="index.html">

                            <img
                                src="assets/aura-dream-makers-logo.png"
                                alt="${safeStudioName} logo"
                                loading="lazy"
                            >

                            <span>
                                ${safeStudioName}
                                <small>${safeTagline}</small>
                            </span>

                        </a>

                        <p>
                            We imagine it. We plan it. We make it happen.
                            Complete event management, creative production
                            and unforgettable celebration experiences.
                        </p>


                        <div class="social">

                            <a
                                href="${safeInstagram}"
                                target="_blank"
                                rel="noopener noreferrer"
                                aria-label="Visit Instagram"
                            >
                                Instagram ↗
                            </a>

                            <a href="#" data-share>
                                Share ↗
                            </a>

                        </div>

                    </div>


                    <!-- QUICK LINKS -->

                    <div>

                        <h4>Explore</h4>

                        ${navItems.slice(1, 7).map(([name, url]) => `
                            <p>
                                <a href="${url}">${name}</a>
                            </p>
                        `).join("")}

                    </div>


                    <!-- CONTACT INFORMATION -->

                    <div>

                        <h4>Get in touch</h4>

                        <p>
                            <a href="${phoneLink ? `tel:${escapeHTML(phoneLink)}` : "#"}">
                                ${safePhone || "Contact us"}
                            </a>
                        </p>

                        <p>
                            <a href="${email ? `mailto:${encodeURIComponent(email)}` : "#"}">
                                ${safeEmail || "Email us"}
                            </a>
                        </p>

                        <p>${safeLocation}</p>

                        <p>
                            <a href="booking.html">
                                Plan your event ↗
                            </a>
                        </p>

                    </div>

                </div>


                <!-- COPYRIGHT -->

                <div class="copyright">

                    <span>
                        © <span id="year"></span>
                        ${safeStudioName}. All rights reserved.
                    </span>

                    <span>
                        YOUR DREAM. OUR PRODUCTION. ✦
                    </span>

                </div>

            </div>

        </footer>
    `;


    if (!document.querySelector(".footer")) {
        document.body.insertAdjacentHTML("beforeend", footer);
    }


    /* =====================================================
       06. CURRENT YEAR
    ===================================================== */

    function updateYear() {

        const yearElement = document.getElementById("year");

        if (yearElement) {
            yearElement.textContent = new Date().getFullYear();
        }

    }

    updateYear();


    /* =====================================================
       07. TOAST NOTIFICATIONS
    ===================================================== */

    if (!document.getElementById("toast")) {

        document.body.insertAdjacentHTML(
            "beforeend",
            `
            <div
                class="toast"
                id="toast"
                role="status"
                aria-live="polite"
            ></div>
            `
        );

    }


    let toastTimer;

    function toast(message) {

        const toastElement = document.getElementById("toast");

        if (!toastElement) return;

        toastElement.textContent = message;

        toastElement.classList.add("show");

        clearTimeout(toastTimer);

        toastTimer = setTimeout(() => {

            toastElement.classList.remove("show");

        }, 3000);

    }


    /* =====================================================
       08. MOBILE NAVIGATION
    ===================================================== */

    const menuBtn = document.getElementById("menuBtn");
    const navLinks = document.getElementById("navlinks");


    function closeMenu() {

        if (!menuBtn || !navLinks) return;

        navLinks.classList.remove("open");

        menuBtn.classList.remove("active");

        menuBtn.setAttribute("aria-expanded", "false");

        menuBtn.setAttribute("aria-label", "Open menu");

        menuBtn.textContent = "☰";

        document.body.classList.remove("menu-open");

    }


    function toggleMenu() {

        if (!menuBtn || !navLinks) return;

        const isOpen = navLinks.classList.toggle("open");

        menuBtn.classList.toggle("active", isOpen);

        menuBtn.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuBtn.setAttribute(
            "aria-label",
            isOpen ? "Close menu" : "Open menu"
        );

        menuBtn.textContent = isOpen ? "×" : "☰";

        document.body.classList.toggle("menu-open", isOpen);

    }


    menuBtn?.addEventListener("click", toggleMenu);


    navLinks?.querySelectorAll("a").forEach(link => {

        link.addEventListener("click", closeMenu);

    });


    document.addEventListener("click", event => {

        if (
            navLinks &&
            menuBtn &&
            !navLinks.contains(event.target) &&
            !menuBtn.contains(event.target)
        ) {

            closeMenu();

        }

    });


    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            closeMenu();
        }

    });


    window.addEventListener("resize", () => {

        if (window.innerWidth > 1100) {
            closeMenu();
        }

    });


    /* =====================================================
       09. HEADER SCROLL EFFECT
    ===================================================== */

    const topbar = document.querySelector(".topbar");


    function updateHeader() {

        if (!topbar) return;

        topbar.classList.toggle(
            "scrolled",
            window.scrollY > 25
        );

    }


    window.addEventListener("scroll", updateHeader, {
        passive: true
    });

    updateHeader();


    /* =====================================================
       10. FLOATING WHATSAPP BUTTON
    ===================================================== */

    const whatsappMessage =
        `Hello ${studioName}! I would like to plan an event.`;

    const whatsappURL = whatsappNumber
        ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(whatsappMessage)}`
        : "#";


    if (!document.querySelector(".whatsapp-float")) {

        document.body.insertAdjacentHTML(
            "beforeend",
            `
            <a
                class="whatsapp-float"
                href="${whatsappURL}"
                ${whatsappNumber ? 'target="_blank" rel="noopener noreferrer"' : ""}
                aria-label="Contact ${safeStudioName} on WhatsApp"
                ${!whatsappNumber ? 'data-whatsapp-unavailable="true"' : ""}
            >
                ◉
            </a>
            `
        );

    }


    if (!document.querySelector(".share-btn")) {

        document.body.insertAdjacentHTML(
            "beforeend",
            `
            <button
                class="share-btn"
                type="button"
                data-share
                aria-label="Share website"
            >
                ↗
            </button>
            `
        );

    }


    document.querySelectorAll("[data-whatsapp-unavailable]").forEach(link => {

        link.addEventListener("click", event => {

            event.preventDefault();

            toast("Please configure the WhatsApp number in config.js.");

        });

    });


    /* =====================================================
       11. WEBSITE SHARE
    ===================================================== */

    document.querySelectorAll("[data-share]").forEach(button => {

        button.addEventListener("click", async event => {

            event.preventDefault();

            const shareData = {
                title: studioName,
                text: "Discover unforgettable events with Aura Dream Makers!",
                url: window.location.href
            };


            try {

                if (navigator.share) {

                    await navigator.share(shareData);

                } else if (navigator.clipboard?.writeText) {

                    await navigator.clipboard.writeText(
                        window.location.href
                    );

                    toast("Website link copied successfully!");

                } else {

                    toast("Please copy the website link from your browser.");

                }

            } catch (error) {

                if (error.name !== "AbortError") {

                    console.error("Share error:", error);

                    toast("Unable to share right now.");

                }

            }

        });

    });


    /* =====================================================
       12. SCROLL REVEAL ANIMATIONS
    ===================================================== */

    const reduceMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    let revealObserver = null;


    function observeReveal(element) {

        if (!element) return;

        if (
            reduceMotion ||
            !("IntersectionObserver" in window)
        ) {

            element.classList.remove("reveal-hidden");

            element.classList.add("reveal-visible");

            return;

        }


        if (!revealObserver) {

            revealObserver = new IntersectionObserver(
                entries => {

                    entries.forEach(entry => {

                        if (entry.isIntersecting) {

                            entry.target.classList.remove("reveal-hidden");

                            entry.target.classList.add("reveal-visible");

                            revealObserver.unobserve(entry.target);

                        }

                    });

                },
                {
                    threshold: 0.12,
                    rootMargin: "0px 0px -35px 0px"
                }
            );

        }


        element.classList.add("reveal-hidden");

        revealObserver.observe(element);

    }


    document.querySelectorAll(".reveal").forEach(observeReveal);


    /* =====================================================
       13. 3D CARD TILT EFFECT
    ===================================================== */

    if (!reduceMotion) {

        document.querySelectorAll(".tilt").forEach(element => {

            element.addEventListener("mousemove", event => {

                if (window.innerWidth < 900) return;

                const rect = element.getBoundingClientRect();

                if (!rect.width || !rect.height) return;

                const x =
                    (event.clientX - rect.left) / rect.width - 0.5;

                const y =
                    (event.clientY - rect.top) / rect.height - 0.5;

                element.style.transform = `
                    perspective(900px)
                    rotateY(${x * 5}deg)
                    rotateX(${-y * 5}deg)
                    translateY(-5px)
                `;

            });


            element.addEventListener("mouseleave", () => {

                element.style.transform = "";

            });

        });

    }


    /* =====================================================
       14. GALLERY MEDIA DATA
       
       Make sure all these files exist.
    ===================================================== */

    const galleryItems = [

        {
            src: "assets/images/wedding.jpg",
            cat: "wedding",
            name: "Wedding Celebration",
            type: "image"
        },

        {
            src: "assets/images/birthday.jpg",
            cat: "birthday",
            name: "Birthday Celebration",
            type: "image"
        },

        {
            src: "assets/images/concert.jpg",
            cat: "concert",
            name: "Concert Production",
            type: "image"
        },

        {
            src: "assets/images/event-production.jpg",
            cat: "corporate",
            name: "Corporate Event Production",
            type: "image"
        },

        {
            src: "assets/images/theme-decoration.jpg",
            cat: "decoration",
            name: "Theme Decoration",
            type: "image"
        },

        {
            src: "assets/images/sound-lighting.jpg",
            cat: "production",
            name: "Sound and Lighting",
            type: "image"
        },

        {
            src: "assets/images/photography.jpg",
            cat: "photography",
            name: "Event Photography",
            type: "image"
        },

        {
            src: "assets/videos/wedding-highlight.mp4",
            poster: "assets/images/wedding.jpg",
            cat: "video",
            name: "Wedding Film Highlight",
            type: "video"
        },

        {
            src: "assets/videos/birthday-event.mp4",
            poster: "assets/images/birthday.jpg",
            cat: "video",
            name: "Birthday Event Film",
            type: "video"
        },

        {
            src: "assets/videos/concert-event.mp4",
            poster: "assets/images/concert.jpg",
            cat: "video",
            name: "Concert Event Film",
            type: "video"
        }

    ];


    /* =====================================================
       15. GALLERY FILTER & RENDER
    ===================================================== */

    function initGallery() {

        const grid = document.getElementById("galleryGrid");

        if (!grid) return;


        const filterButtons = document.querySelectorAll(".filter");


        function renderGallery(category = "all") {

            const filteredItems = galleryItems.filter(item => {

                return category === "all" || item.cat === category;

            });


            if (!filteredItems.length) {

                grid.innerHTML = `
                    <p class="gallery-fallback">
                        No gallery items are available in this category yet.
                    </p>
                `;

                return;

            }


            grid.innerHTML = filteredItems.map(item => {

                const imageSource = item.poster || item.src;

                const safeSource = escapeHTML(item.src);
                const safePoster = escapeHTML(item.poster || "");
                const safeName = escapeHTML(item.name);
                const safeCategory = escapeHTML(item.cat);
                const safeImage = escapeHTML(imageSource);

                const isVideo = item.type === "video";

                return `
                    <div
                        class="gallery-item ${isVideo ? "video-item" : ""}"
                        data-src="${safeSource}"
                        data-poster="${safePoster}"
                        data-type="${item.type}"
                        data-name="${safeName}"
                        tabindex="0"
                        role="button"
                        aria-label="Open ${safeName}"
                    >

                        <img
                            src="${safeImage}"
                            alt="${safeName}"
                            loading="lazy"
                            decoding="async"
                        >

                        <div class="glabel">

                            <b>
                                ${isVideo ? "▶ " : ""}
                                ${safeName}
                            </b>

                            <div class="eyebrow">
                                ${safeCategory}
                            </div>

                        </div>

                    </div>
                `;

            }).join("");


            grid.querySelectorAll(".gallery-item").forEach(observeReveal);

        }


        renderGallery("all");


        filterButtons.forEach(button => {

            button.addEventListener("click", () => {

                filterButtons.forEach(item => {

                    item.classList.remove("active");

                    item.setAttribute("aria-pressed", "false");

                });


                button.classList.add("active");

                button.setAttribute("aria-pressed", "true");


                const category =
                    button.dataset.filter ||
                    button.dataset.category ||
                    "all";

                renderGallery(category);

            });

        });


        function handleGalleryOpen(event) {

            const item = event.target.closest(".gallery-item");

            if (!item) return;

            openLightbox(
                item.dataset.src,
                item.dataset.name,
                item.dataset.type,
                item.dataset.poster,
                item
            );

        }


        grid.addEventListener("click", handleGalleryOpen);


        grid.addEventListener("keydown", event => {

            if (
                event.key !== "Enter" &&
                event.key !== " "
            ) {
                return;
            }

            const item = event.target.closest(".gallery-item");

            if (!item) return;

            event.preventDefault();

            openLightbox(
                item.dataset.src,
                item.dataset.name,
                item.dataset.type,
                item.dataset.poster,
                item
            );

        });

    }


    /* =====================================================
       16. IMAGE & VIDEO LIGHTBOX
    ===================================================== */

    let lightbox = null;

    let lastFocusedGalleryItem = null;


    function createLightbox() {

        if (lightbox) return lightbox;


        document.body.insertAdjacentHTML(
            "beforeend",
            `
            <div
                class="lightbox"
                id="lightbox"
                role="dialog"
                aria-modal="true"
                aria-label="Gallery preview"
                aria-hidden="true"
            >

                <button
                    class="lightbox-close"
                    type="button"
                    aria-label="Close preview"
                >
                    ×
                </button>

                <div class="lightbox-content">

                    <img
                        src=""
                        alt=""
                        style="display:none"
                    >

                    <video
                        controls
                        playsinline
                        preload="metadata"
                        style="display:none"
                    ></video>

                    <p></p>

                </div>

            </div>
            `
        );


        lightbox = document.getElementById("lightbox");


        lightbox.addEventListener("click", event => {

            if (
                event.target === lightbox ||
                event.target.closest(".lightbox-close")
            ) {

                closeLightbox();

            }

        });


        return lightbox;

    }


    function openLightbox(
        src,
        name,
        type = "image",
        poster = "",
        triggerElement = null
    ) {

        const box = createLightbox();

        const image = box.querySelector("img");

        const video = box.querySelector("video");

        const caption = box.querySelector("p");


        lastFocusedGalleryItem = triggerElement;

        caption.textContent = name || "";


        if (type === "video") {

            image.style.display = "none";

            image.removeAttribute("src");


            video.style.display = "block";

            video.src = src;

            if (poster) {
                video.poster = poster;
            } else {
                video.removeAttribute("poster");
            }

            video.load();

        } else {

            video.pause();

            video.removeAttribute("src");

            video.removeAttribute("poster");

            video.load();

            video.style.display = "none";


            image.style.display = "block";

            image.src = src;

            image.alt = name || "Gallery image";

        }


        box.classList.add("open");

        box.setAttribute("aria-hidden", "false");

        document.body.style.overflow = "hidden";

        box.querySelector(".lightbox-close")?.focus();

    }


    function closeLightbox() {

        const box = document.getElementById("lightbox");

        if (!box || !box.classList.contains("open")) return;


        const video = box.querySelector("video");

        if (video) {

            video.pause();

            video.removeAttribute("src");

            video.removeAttribute("poster");

            video.load();

        }


        box.classList.remove("open");

        box.setAttribute("aria-hidden", "true");

        document.body.style.overflow = "";


        if (lastFocusedGalleryItem?.isConnected) {

            lastFocusedGalleryItem.focus();

        }

        lastFocusedGalleryItem = null;

    }


    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            closeLightbox();
        }

    });


    initGallery();


    /* =====================================================
       17. CAMERA ELEMENTS
    ===================================================== */

    let cameraStream = null;

    let uploadedPhotoURL = null;


    const cameraVideo = document.getElementById("cameraPreview");

    const cameraPlaceholder =
        document.getElementById("cameraPlaceholder");

    const capturedImage =
        document.getElementById("capturedImage");

    const captureCanvas =
        document.getElementById("captureCanvas");


    const startCameraButton =
        document.getElementById("startCamera");

    const captureButton =
        document.getElementById("capturePhoto");

    const retakeButton =
        document.getElementById("retakePhoto");

    const photoUpload =
        document.getElementById("photoUpload");


    /* =====================================================
       18. STOP CAMERA
    ===================================================== */

    function stopCamera() {

        if (cameraStream) {

            cameraStream.getTracks().forEach(track => {
                track.stop();
            });

            cameraStream = null;

        }


        if (cameraVideo) {

            cameraVideo.srcObject = null;

        }

    }


    /* =====================================================
       19. CLEAR UPLOADED PHOTO
    ===================================================== */

    function clearUploadedPhoto() {

        if (uploadedPhotoURL) {

            URL.revokeObjectURL(uploadedPhotoURL);

            uploadedPhotoURL = null;

        }

    }


    /* =====================================================
       20. START CAMERA
    ===================================================== */

    async function startCamera() {

        if (!cameraVideo) return;


        if (!navigator.mediaDevices?.getUserMedia) {

            toast("Camera unavailable. Please upload a photo.");

            return;

        }


        if (startCameraButton) {
            startCameraButton.disabled = true;
        }


        try {

            stopCamera();

            cameraStream = await navigator.mediaDevices.getUserMedia({

                video: {
                    facingMode: "user"
                },

                audio: false

            });


            cameraVideo.srcObject = cameraStream;

            cameraVideo.style.display = "block";

            await cameraVideo.play();


            if (cameraPlaceholder) {
                cameraPlaceholder.style.display = "none";
            }

            if (capturedImage) {
                capturedImage.style.display = "none";
            }

            if (captureButton) {
                captureButton.disabled = false;
            }

            if (retakeButton) {
                retakeButton.style.display = "none";
            }


            toast("Camera is ready!");


        } catch (error) {

            console.error("Camera error:", error);

            stopCamera();


            if (cameraVideo) {
                cameraVideo.style.display = "none";
            }

            if (captureButton) {
                captureButton.disabled = true;
            }

            toast("Camera permission unavailable. Please upload a photo.");


        } finally {

            if (startCameraButton) {
                startCameraButton.disabled = false;
            }

        }

    }


    startCameraButton?.addEventListener("click", startCamera);


    /* =====================================================
       21. CAPTURE PHOTO
    ===================================================== */

    captureButton?.addEventListener("click", () => {

        if (
            !cameraVideo ||
            !captureCanvas ||
            !cameraVideo.videoWidth
        ) {

            toast("Please start the camera first.");

            return;

        }


        clearUploadedPhoto();


        captureCanvas.width = cameraVideo.videoWidth;

        captureCanvas.height = cameraVideo.videoHeight;


        const context = captureCanvas.getContext("2d");


        if (!context) {

            toast("Unable to capture photo.");

            return;

        }


        context.drawImage(
            cameraVideo,
            0,
            0,
            captureCanvas.width,
            captureCanvas.height
        );


        if (capturedImage) {

            capturedImage.src = captureCanvas.toDataURL(
                "image/jpeg",
                0.9
            );

            capturedImage.style.display = "block";

        }


        cameraVideo.style.display = "none";

        stopCamera();


        if (cameraPlaceholder) {
            cameraPlaceholder.style.display = "none";
        }

        if (retakeButton) {
            retakeButton.style.display = "inline-flex";
        }

        if (captureButton) {
            captureButton.disabled = true;
        }


        toast("Photo captured successfully!");

    });


    /* =====================================================
       22. RETAKE PHOTO
    ===================================================== */

    retakeButton?.addEventListener("click", async () => {

        clearUploadedPhoto();


        if (photoUpload) {
            photoUpload.value = "";
        }

        if (capturedImage) {

            capturedImage.removeAttribute("src");

            capturedImage.style.display = "none";

        }

        if (retakeButton) {
            retakeButton.style.display = "none";
        }


        await startCamera();

    });


    /* =====================================================
       23. PHOTO UPLOAD PREVIEW
    ===================================================== */

    photoUpload?.addEventListener("change", event => {

        const file = event.target.files?.[0];

        if (!file) return;


        if (!file.type.startsWith("image/")) {

            toast("Please select a valid image.");

            photoUpload.value = "";

            return;

        }


        const maxFileSize = 10 * 1024 * 1024;

        if (file.size > maxFileSize) {

            toast("Please select an image smaller than 10 MB.");

            photoUpload.value = "";

            return;

        }


        clearUploadedPhoto();

        stopCamera();


        uploadedPhotoURL = URL.createObjectURL(file);


        if (capturedImage) {

            capturedImage.src = uploadedPhotoURL;

            capturedImage.style.display = "block";

        }

        if (cameraVideo) {
            cameraVideo.style.display = "none";
        }

        if (cameraPlaceholder) {
            cameraPlaceholder.style.display = "none";
        }

        if (retakeButton) {
            retakeButton.style.display = "inline-flex";
        }

        if (captureButton) {
            captureButton.disabled = true;
        }


        toast("Photo uploaded successfully!");

    });


    /* =====================================================
       24. FORM VALUE HELPER
    ===================================================== */

    function getFormValue(form, fieldNames) {

        for (const name of fieldNames) {

            const field = form.elements.namedItem(name);

            if (field && typeof field.value === "string") {

                return field.value.trim();

            }

        }

        return "";

    }


    /* =====================================================
       25. BOOKING FORM MESSAGE
    ===================================================== */

    function bookingMessage(form) {

        const name = getFormValue(form, ["name", "fullName"]);

        const phoneValue = getFormValue(form, ["phone", "mobile"]);

        const event = getFormValue(form, ["event", "eventType"]);

        const date = getFormValue(form, ["date", "eventDate"]);

        const guests = getFormValue(form, ["guests", "guestCount"]);

        const venue = getFormValue(form, ["location", "venue"]);

        const budget = getFormValue(form, ["budget", "eventBudget"]);

        const message = getFormValue(form, ["message", "requirements"]);


        const hasPhoto = Boolean(
            capturedImage?.getAttribute("src") ||
            photoUpload?.files?.length
        );


        return `
Hello ${studioName}!

I would like to enquire about an event.

Name: ${name}
Phone: ${phoneValue}
Event Type: ${event}
Event Date: ${date}
Number of Guests: ${guests}
Event Location: ${venue}
Budget: ${budget}

Additional Requirements:
${message}

Event Reference Photo:
${hasPhoto ? "Selected - I will attach it separately." : "Not provided."}

Please contact me with more details.

Thank you!
        `.trim();

    }


    /* =====================================================
       26. BOOKING FORM - WHATSAPP
    ===================================================== */

    const bookingForm = document.getElementById("bookingForm");


    bookingForm?.addEventListener("submit", event => {

        event.preventDefault();


        if (!bookingForm.reportValidity()) return;


        if (!whatsappNumber) {

            toast("Please configure the WhatsApp number in config.js.");

            return;

        }


        const message = bookingMessage(bookingForm);

        const url =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;


        /*
           Do not rely on window.open() returning a Window object.
           Browsers may return null when using noopener.
        */

        window.open(url, "_blank", "noopener,noreferrer");

        toast("Opening your WhatsApp booking enquiry...");

    });


    /* =====================================================
       27. CONTACT FORM - EMAIL
    ===================================================== */

    const contactForm = document.getElementById("contactForm");


    contactForm?.addEventListener("submit", event => {

        event.preventDefault();


        if (!contactForm.reportValidity()) return;


        if (!email) {

            toast("Please configure the studio email address.");

            return;

        }


        const name = getFormValue(contactForm, ["name", "fullName"]);

        const visitorEmail = getFormValue(contactForm, ["email"]);

        const visitorPhone = getFormValue(contactForm, ["phone", "mobile"]);

        const eventType = getFormValue(contactForm, ["event", "eventType"]);

        const message = getFormValue(contactForm, ["message", "requirements"]);


        const subject = `New Event Enquiry - ${name}`;


        const body = `
Hello ${studioName},

You have received a new website enquiry.

Name: ${name}
Email: ${visitorEmail}
Phone: ${visitorPhone}
Event Type: ${eventType}

Message:
${message}

Sent from the ${studioName} website.
        `.trim();


        const mailtoURL =
            `mailto:${encodeURIComponent(email)}` +
            `?subject=${encodeURIComponent(subject)}` +
            `&body=${encodeURIComponent(body)}`;


        window.location.href = mailtoURL;

        toast("Opening your email application...");

    });


    /* =====================================================
       28. DYNAMIC CONTACT DETAILS
    ===================================================== */

    const configValues = {

        studioName,
        tagline,
        phone,
        email,
        location: locationName,
        instagram

    };


    document.querySelectorAll("[data-config]").forEach(element => {

        const key = element.dataset.config;

        const value = configValues[key];

        if (!value) return;


        if (element.tagName === "A") {

            if (key === "phone") {

                element.href = phoneLink
                    ? `tel:${phoneLink}`
                    : "#";

            } else if (key === "email") {

                element.href = `mailto:${email}`;

            } else if (key === "instagram") {

                element.href = getSafeInstagram();

                element.target = "_blank";

                element.rel = "noopener noreferrer";

            } else {

                element.textContent = value;

            }

        } else {

            element.textContent = value;

        }

    });


    /* =====================================================
       29. RESOURCE CLEANUP
    ===================================================== */

    window.addEventListener("pagehide", () => {

        stopCamera();

        clearUploadedPhoto();


        if (lightbox) {

            const video = lightbox.querySelector("video");

            if (video) {
                video.pause();
            }

        }


        document.body.style.overflow = "";

    });


    /* =====================================================
       30. WEBSITE INITIALIZATION
    ===================================================== */

    console.log(
        `%c${studioName}`,
        "color:#38bdf8;font-size:20px;font-weight:bold;"
    );

    console.log(
        "%cWebsite JavaScript loaded successfully.",
        "color:#f4b82e;font-size:12px;"
    );


})();
