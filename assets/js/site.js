
/* =========================================================
   AURA DREAM MAKERS
   FINAL WEBSITE JAVASCRIPT
   File: assets/js/site.js

   Features:
   1. Dynamic Header & Footer
   2. Responsive Mobile Navigation
   3. Scroll Animations
   4. Gallery Filters
   5. Image & Video Lightbox
   6. Camera Capture & Retake
   7. Photo Upload Preview
   8. WhatsApp Booking Enquiry
   9. Contact Email Enquiry
   10. Website Share
   11. 3D Card Hover Effects
========================================================= */

(() => {
    "use strict";

    /* =====================================================
       01. CONFIGURATION
    ===================================================== */

    const cfg = window.AURA_CONFIG || {};

    const studioName = cfg.studioName || "AURA DREAM MAKERS";
    const whatsappNumber = String(cfg.whatsappNumber || "")
        .replace(/\D/g, "");

    const email = cfg.email || "";
    const phone = cfg.phone || "";
    const instagram = cfg.instagram || "#";
    const locationName = cfg.location || "Tamil Nadu, India";

    const navItems = [
        ["Home", "index.html"],
        ["About", "about.html"],
        ["Events", "events.html"],
        ["Services", "services.html"],
        ["Gallery", "gallery.html"],
        ["Packages", "packages.html"],
        ["Booking", "booking.html"],
        ["Contact", "contact.html"]
    ];

    const currentPage =
        location.pathname.split("/").pop() || "index.html";


    /* =====================================================
       02. DYNAMIC HEADER
    ===================================================== */

    const header = `
        <header class="topbar">
            <div class="container nav">

                <a class="brand" href="index.html">
                    <img
                        src="assets/aura-dream-makers-logo.png"
                        alt="${studioName} logo"
                    >

                    <span>
                        ${studioName}
                        <small>${cfg.tagline || "EVENT MANAGEMENT"}</small>
                    </span>
                </a>

                <nav class="navlinks" id="navlinks">
                    ${navItems.map(([name, url]) => `
                        <a
                            href="${url}"
                            class="${currentPage === url ? "active" : ""}"
                            ${currentPage === url ? 'aria-current="page"' : ""}
                        >
                            ${name}
                        </a>
                    `).join("")}
                </nav>

                <a class="btn header-booking-btn" href="booking.html">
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

    document.body.insertAdjacentHTML("afterbegin", header);


    /* =====================================================
       03. DYNAMIC FOOTER
    ===================================================== */

    const footer = `
        <footer class="footer">

            <div class="container">

                <div class="footer-grid">

                    <div>

                        <a class="brand" href="index.html">

                            <img
                                src="assets/aura-dream-makers-logo.png"
                                alt="${studioName} logo"
                            >

                            <span>
                                ${studioName}
                                <small>${cfg.tagline || "EVENT MANAGEMENT"}</small>
                            </span>

                        </a>

                        <p>
                            We imagine it. We plan it. We make it happen.
                            Complete event management, creative production
                            and unforgettable celebration experiences.
                        </p>

                        <div class="social">

                            <a
                                href="${instagram}"
                                target="_blank"
                                rel="noopener noreferrer"
                            >
                                Instagram ↗
                            </a>

                            <a href="#" data-share>
                                Share ↗
                            </a>

                        </div>

                    </div>


                    <div>

                        <h4>Explore</h4>

                        ${navItems.slice(1, 6).map(([name, url]) => `
                            <p>
                                <a href="${url}">${name}</a>
                            </p>
                        `).join("")}

                    </div>


                    <div>

                        <h4>Get in touch</h4>

                        <p>
                            <a href="tel:${phone.replace(/[^\d+]/g, "")}">
                                ${phone || "Contact us"}
                            </a>
                        </p>

                        <p>
                            <a href="mailto:${email}">
                                ${email || "Email us"}
                            </a>
                        </p>

                        <p>${locationName}</p>

                        <p>
                            <a href="booking.html">
                                Plan your event ↗
                            </a>
                        </p>

                    </div>

                </div>


                <div class="copyright">

                    <span>
                        © <span id="year"></span>
                        ${studioName}. All rights reserved.
                    </span>

                    <span>
                        YOUR DREAM. OUR PRODUCTION. ✦
                    </span>

                </div>

            </div>

        </footer>
    `;

    document.body.insertAdjacentHTML("beforeend", footer);

    const yearElement = document.getElementById("year");

    if (yearElement) {
        yearElement.textContent = new Date().getFullYear();
    }


    /* =====================================================
       04. MOBILE NAVIGATION
    ===================================================== */

    const menuBtn = document.getElementById("menuBtn");
    const navLinks = document.getElementById("navlinks");

    function closeMenu() {
        if (!menuBtn || !navLinks) return;

        navLinks.classList.remove("open");
        menuBtn.classList.remove("active");

        menuBtn.setAttribute("aria-expanded", "false");
        menuBtn.setAttribute("aria-label", "Open menu");
    }

    function toggleMenu() {
        if (!menuBtn || !navLinks) return;

        const isOpen = navLinks.classList.toggle("open");

        menuBtn.classList.toggle("active", isOpen);
        menuBtn.setAttribute("aria-expanded", String(isOpen));
        menuBtn.setAttribute(
            "aria-label",
            isOpen ? "Close menu" : "Open menu"
        );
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


    /* =====================================================
       05. HEADER SCROLL EFFECT
    ===================================================== */

    const topbar = document.querySelector(".topbar");

    function updateHeader() {
        topbar?.classList.toggle("scrolled", window.scrollY > 25);
    }

    window.addEventListener("scroll", updateHeader, {
        passive: true
    });

    updateHeader();


    /* =====================================================
       06. TOAST NOTIFICATION
    ===================================================== */

    document.body.insertAdjacentHTML(
        "beforeend",
        `
        <a
            class="whatsapp-float"
            href="${
                whatsappNumber
                    ? `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
                        "Hello Aura Dream Makers! I would like to plan an event."
                    )}`
                    : "#"
            }"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Contact Aura Dream Makers on WhatsApp"
        >
            ◉
        </a>

        <button
            class="share-btn"
            type="button"
            data-share
            aria-label="Share website"
        >
            ↗
        </button>

        <div class="toast" id="toast" role="status" aria-live="polite"></div>
        `
    );

    let toastTimer;

    function toast(message) {
        const toastElement = document.getElementById("toast");

        if (!toastElement) return;

        toastElement.textContent = message;
        toastElement.classList.add("show");

        clearTimeout(toastTimer);

        toastTimer = setTimeout(() => {
            toastElement.classList.remove("show");
        }, 2800);
    }


    /* =====================================================
       07. WEBSITE SHARE
    ===================================================== */

    document.querySelectorAll("[data-share]").forEach(button => {

        button.addEventListener("click", async event => {

            event.preventDefault();

            const shareData = {
                title: studioName,
                text: "Discover unforgettable events with Aura Dream Makers!",
                url: location.href
            };

            try {

                if (navigator.share) {

                    await navigator.share(shareData);

                } else if (navigator.clipboard?.writeText) {

                    await navigator.clipboard.writeText(location.href);

                    toast("Website link copied successfully!");

                } else {

                    toast("Please copy the website link from your browser.");

                }

            } catch (error) {

                if (error.name !== "AbortError") {
                    toast("Unable to share right now.");
                }

            }

        });

    });


    /* =====================================================
       08. SCROLL REVEAL ANIMATIONS
    ===================================================== */

    const revealElements = document.querySelectorAll(".reveal");

    if ("IntersectionObserver" in window) {

        const revealObserver = new IntersectionObserver(
            entries => {

                entries.forEach(entry => {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        revealObserver.unobserve(entry.target);

                    }

                });

            },
            {
                threshold: 0.12
            }
        );

        revealElements.forEach(element => {
            revealObserver.observe(element);
        });

    } else {

        revealElements.forEach(element => {
            element.classList.add("visible");
        });

    }


    /* =====================================================
       09. 3D CARD TILT EFFECT
    ===================================================== */

    document.querySelectorAll(".tilt").forEach(element => {

        element.addEventListener("mousemove", event => {

            if (window.innerWidth < 900) return;

            const rect = element.getBoundingClientRect();

            const x = (event.clientX - rect.left) / rect.width - 0.5;
            const y = (event.clientY - rect.top) / rect.height - 0.5;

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


    /* =====================================================
       10. GALLERY IMAGE & VIDEO DATA
    ===================================================== */

    const galleryItems = [

        {
            src: "https://images.unsplash.com/photo-1519741497674-611481863552?auto=format&fit=crop&w=1200&q=85",
            cat: "wedding",
            name: "Wedding Celebration"
        },

        {
            src: "https://images.unsplash.com/photo-1511285560929-80b456fea0bc?auto=format&fit=crop&w=1200&q=85",
            cat: "wedding",
            name: "Grand Wedding Moments"
        },

        {
            src: "https://images.unsplash.com/photo-1507504031003-b417219a0a34?auto=format&fit=crop&w=1200&q=85",
            cat: "concert",
            name: "Live Event Production"
        },

        {
            src: "https://images.unsplash.com/photo-1464366400600-7168b8af9bc3?auto=format&fit=crop&w=1200&q=85",
            cat: "birthday",
            name: "Celebration Styling"
        },

        {
            src: "https://images.unsplash.com/photo-1511578314322-379afb476865?auto=format&fit=crop&w=1200&q=85",
            cat: "corporate",
            name: "Corporate Event"
        },

        {
            src: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=85",
            cat: "concert",
            name: "Stage and Lights"
        },

        {
            src: "https://storage.googleapis.com/gtv-videos-bucket/sample/ForBiggerEscapes.mp4",
            poster: "https://images.unsplash.com/photo-1492684223066-81342ee5ff30?auto=format&fit=crop&w=1200&q=85",
            cat: "video",
            name: "Event Film Highlight",
            type: "video"
        }

    ];


    /* =====================================================
       11. GALLERY FILTER & RENDER
    ===================================================== */

    function initGallery() {

        const grid = document.getElementById("galleryGrid");

        if (!grid) return;

        const filterButtons = document.querySelectorAll(".filter");

        function renderGallery(category = "all") {

            const filteredItems = galleryItems.filter(item => {

                return category === "all" || item.cat === category;

            });

            grid.innerHTML = filteredItems.map(item => {

                const imageSource = item.poster || item.src;

                return `
                    <div
                        class="gallery-item reveal visible"
                        data-src="${item.src}"
                        data-poster="${item.poster || ""}"
                        data-type="${item.type || "image"}"
                        data-name="${item.name}"
                    >

                        <img
                            src="${imageSource}"
                            alt="${item.name}"
                            loading="lazy"
                        >

                        <div class="glabel">

                            <b>
                                ${item.type === "video" ? "▶ " : ""}
                                ${item.name}
                            </b>

                            <div class="eyebrow">
                                ${item.cat}
                            </div>

                        </div>

                    </div>
                `;

            }).join("");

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

        grid.addEventListener("click", event => {

            const item = event.target.closest(".gallery-item");

            if (!item) return;

            openLightbox(
                item.dataset.src,
                item.dataset.name,
                item.dataset.type,
                item.dataset.poster
            );

        });

    }


    /* =====================================================
       12. GALLERY LIGHTBOX
    ===================================================== */

    let lightbox = null;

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
            >

                <button
                    class="lightbox-close"
                    type="button"
                    aria-label="Close preview"
                >
                    ×
                </button>

                <div class="lightbox-content">

                    <img src="" alt="" style="display:none">

                    <video
                        controls
                        playsinline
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


    function openLightbox(src, name, type = "image", poster = "") {

        const box = createLightbox();

        const image = box.querySelector("img");
        const video = box.querySelector("video");
        const caption = box.querySelector("p");

        caption.textContent = name || "";

        if (type === "video") {

            image.style.display = "none";

            video.style.display = "block";
            video.src = src;
            video.poster = poster || "";

            video.play().catch(() => {
                toast("Press play to watch the video.");
            });

        } else {

            video.pause();
            video.removeAttribute("src");
            video.load();

            video.style.display = "none";

            image.style.display = "block";
            image.src = src;
            image.alt = name || "Gallery image";

        }

        box.classList.add("open");
        document.body.style.overflow = "hidden";

    }


    function closeLightbox() {

        const box = document.getElementById("lightbox");

        if (!box) return;

        const video = box.querySelector("video");

        if (video) {
            video.pause();
            video.removeAttribute("src");
            video.load();
        }

        box.classList.remove("open");
        document.body.style.overflow = "";

    }


    document.addEventListener("keydown", event => {

        if (event.key === "Escape") {
            closeLightbox();
        }

    });

    initGallery();


    /* =====================================================
       13. CAMERA SETUP
    ===================================================== */

    let cameraStream = null;
    let uploadedPhotoURL = null;

    const cameraVideo = document.getElementById("cameraPreview");
    const cameraPlaceholder = document.getElementById("cameraPlaceholder");
    const capturedImage = document.getElementById("capturedImage");
    const captureCanvas = document.getElementById("captureCanvas");

    const startCameraButton = document.getElementById("startCamera");
    const captureButton = document.getElementById("capturePhoto");
    const retakeButton = document.getElementById("retakePhoto");
    const photoUpload = document.getElementById("photoUpload");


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


    function clearUploadedPhoto() {

        if (uploadedPhotoURL) {

            URL.revokeObjectURL(uploadedPhotoURL);
            uploadedPhotoURL = null;

        }

    }


    async function startCamera() {

        if (!cameraVideo) return;

        if (!navigator.mediaDevices?.getUserMedia) {

            toast("Camera is not supported. Please upload a photo.");
            return;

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

            toast("Camera permission unavailable. Please upload a photo.");

        }

    }


    startCameraButton?.addEventListener("click", startCamera);


    /* =====================================================
       14. CAPTURE PHOTO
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

        if (retakeButton) {
            retakeButton.style.display = "inline-flex";
        }

        if (captureButton) {
            captureButton.disabled = true;
        }

        toast("Photo captured successfully!");

    });


    /* =====================================================
       15. RETAKE PHOTO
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
       16. PHOTO UPLOAD PREVIEW
    ===================================================== */

    photoUpload?.addEventListener("change", event => {

        const file = event.target.files?.[0];

        if (!file) return;

        if (!file.type.startsWith("image/")) {

            toast("Please select a valid image.");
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
       17. BOOKING FORM - WHATSAPP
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


    function bookingMessage(form) {

        const name = getFormValue(form, ["name", "fullName"]);
        const phoneValue = getFormValue(form, ["phone", "mobile"]);
        const event = getFormValue(form, ["event", "eventType"]);
        const date = getFormValue(form, ["date", "eventDate"]);
        const guests = getFormValue(form, ["guests", "guestCount"]);
        const venue = getFormValue(form, ["location", "venue"]);
        const budget = getFormValue(form, ["budget"]);
        const message = getFormValue(form, ["message", "requirements"]);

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

Please contact me with more details.

Thank you!
        `.trim();

    }


    const bookingForm = document.getElementById("bookingForm");

    bookingForm?.addEventListener("submit", event => {

        event.preventDefault();

        if (!bookingForm.reportValidity()) return;

        if (!whatsappNumber) {

            toast("Please configure the WhatsApp number.");
            return;

        }

        const message = bookingMessage(bookingForm);

        const whatsappURL =
            `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(message)}`;

        window.open(
            whatsappURL,
            "_blank",
            "noopener,noreferrer"
        );

        toast("Opening your WhatsApp booking enquiry...");

    });


    /* =====================================================
       18. CONTACT FORM - EMAIL
    ===================================================== */

    const contactForm = document.getElementById("contactForm");

    contactForm?.addEventListener("submit", event => {

        event.preventDefault();

        if (!contactForm.reportValidity()) return;

        if (!email || email === "your-email@example.com") {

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
            `mailto:${email}` +
            `?subject=${encodeURIComponent(subject)}` +
            `&body=${encodeURIComponent(body)}`;

        window.location.href = mailtoURL;

        toast("Opening your email application...");

    });


    /* =====================================================
       19. CONFIGURATION DATA ATTRIBUTES
       
       Optional HTML usage:
       <span data-config="phone"></span>
       <span data-config="email"></span>
       <span data-config="location"></span>
       <a data-config="instagram">Instagram</a>
    ===================================================== */

    const configValues = {
        studioName,
        tagline: cfg.tagline || "EVENT MANAGEMENT",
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
                element.href = `tel:${value.replace(/[^\d+]/g, "")}`;
            } else if (key === "email") {
                element.href = `mailto:${value}`;
            } else {
                element.href = value;
            }

        } else {

            element.textContent = value;

        }

    });


    /* =====================================================
       20. CLEANUP WHEN LEAVING PAGE
    ===================================================== */

    window.addEventListener("pagehide", () => {

        stopCamera();

        clearUploadedPhoto();

        document.body.style.overflow = "";

    });


    /* =====================================================
       21. WEBSITE INITIALIZATION
    ===================================================== */

    console.log(
        `%c${studioName}`,
        "color:#38bdf8;font-size:20px;font-weight:bold;"
    );

    console.log(
        "%cWebsite successfully initialized.",
        "color:#f4b82e;font-size:12px;"
    );

})();
