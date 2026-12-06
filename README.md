
# AURA DREAM MAKERS
### Premium Event Management Website

A responsive, multi-page event management website built using HTML, CSS and JavaScript, featuring the supplied Aura Dream Makers logo and a premium electric-blue / gold visual theme.

## 📄 Included Pages

| Page | Description |
|---|---|
| `index.html` | Animated event-management homepage |
| `about.html` | Brand story and approach |
| `events.html` | Weddings, birthdays, concerts, corporate, private and community events |
| `services.html` | Planning, decor, stage, sound, DJ, LED, photography, videography, artist management, catering, logistics and branding |
| `gallery.html` | Event photo/video gallery, category filters and fullscreen lightbox |
| `packages.html` | Three customizable event package structures |
| `booking.html` | Event enquiry form, camera capture, retake and photo upload |
| `contact.html` | Contact form and WhatsApp contact |

## 🛠️ Technologies Used

- HTML5
- CSS3
- Vanilla JavaScript
- Font Awesome (if included in the project)
- Unsplash demo images
- WhatsApp integration
- Browser Camera API

## 🚀 Run Locally

1. Download and extract the project ZIP.
2. Open the extracted folder in Visual Studio Code.
3. Install the **Live Server** extension.
4. Right-click `index.html`.
5. Select **Open with Live Server**.

The website will open in your browser.

**Camera access:** Camera capture requires browser permission and a secure context (HTTPS or localhost).

## ⚙️ Configure Your Business Details

Open:

`assets/js/config.js`

Update the configuration with your official business details:

```javascript
window.AURA_CONFIG = {
    whatsappNumber: "91XXXXXXXXXX",
    email: "your-email@example.com",
    phone: "+91 XXXXXXXXXX",
    instagram: "https://instagram.com/yourprofile",
    location: "Your Studio / Service Location"
};
```

Replace the sample values with your actual details.

The supplied logo is included at:

`assets/aura-dream-makers-logo.png`

## 🖼️ Replace Demo Images and Videos

The website currently uses demo images loaded from Unsplash.

To display your own event portfolio:

- Replace image URLs in the relevant HTML pages.
- Update gallery media entries in `assets/js/site.js`.
- Replace the sample demo video URL with your own video.
- Keep image paths correct when adding local files.

Recommended folder structure:

```text
assets/
├── css/
│   └── style.css
│
├── js/
│   ├── config.js
│   └── site.js
│
├── images/
│   ├── weddings/
│   ├── birthdays/
│   ├── corporate/
│   └── concerts/
│
├── videos/
│   └── event-video.mp4
│
└── aura-dream-makers-logo.png
```

## 📩 Contact Form Email

The contact form uses `mailto:` to open the visitor's default email application with a prefilled enquiry.

For automatic email delivery without opening an email application, connect a backend or an email service such as EmailJS or FormSubmit.

**Security:** Never expose private SMTP credentials or API keys in frontend JavaScript.

## 📸 Booking Form

The booking form supports:

- Event enquiry details
- Camera access
- Photo capture
- Retake captured photo
- Image upload and preview
- WhatsApp enquiry submission

Camera capture and image upload preview are client-side features only.

Photos are not automatically uploaded to a server or attached to WhatsApp. Visitors must manually attach their selected photo in WhatsApp.

## ✨ Website Features

- Premium page entrance animations
- Smooth scroll reveal effects
- Image zoom and hover transitions
- Glowing CTA buttons
- 3D card tilt effects
- Responsive desktop, tablet and mobile layouts
- Smooth navigation and mobile menu
- Gallery category filters
- Fullscreen photo/video lightbox
- Booking form with camera capture and retake
- WhatsApp enquiry integration
- WhatsApp share menu
- Contact email draft integration
- Separate HTML, CSS and JavaScript files

## 📁 Project Structure

```text
AURA-DREAM-MAKERS/
│
├── index.html
├── about.html
├── events.html
├── services.html
├── gallery.html
├── packages.html
├── booking.html
├── contact.html
│
└── assets/
    ├── css/
    │   └── style.css
    │
    ├── js/
    │   ├── config.js
    │   └── site.js
    │
    ├── images/
    ├── videos/
    └── aura-dream-makers-logo.png
```

## ⚠️ Important Notes

- This is a frontend-only website.
- No backend or admin dashboard is included.
- Contact enquiries use the visitor's email application.
- Booking enquiries are sent through WhatsApp.
- Camera features require browser permission.
- Demo images and videos should be replaced with your own portfolio.
- WhatsApp, email and social links must be configured before publishing.

---

**AURA DREAM MAKERS**

*Every Event. Every Detail. An Unforgettable Experience.*
