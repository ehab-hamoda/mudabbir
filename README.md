# Mudabbir (مدبّر)

A responsive Arabic (RTL) personal finance dashboard built with pure HTML5, CSS3 (Grid & Flexbox), and Vanilla JavaScript, without external CSS frameworks.

---

## Features

- Responsive layout across mobile, tablet, and desktop screens using CSS Grid (`grid-template-areas`) and Flexbox.
- Collapsible mobile navigation drawer with backdrop and `Esc` key support.
- Financial sections including balance summary, recent activities, transactions table, monthly bills, budget progress, and income vs. expenses chart.
- Interactive 3D flip payment cards (Visa, Mastercard, PayPal).
- Local font and icon assets (`IBM Plex Sans Arabic` and `Font Awesome Free`) for reliable loading and offline availability.

---

## Tech Stack

- HTML5
- CSS3 (Grid, Flexbox, CSS Variables, 3D Transforms, Media Queries)
- JavaScript
- Font Awesome Free

---

## Project Structure

```text
mudabbir/
├── css/
│   ├── all.min.css
│   └── style.css
├── fonts/
│   ├── IBMPlexSansArabic-Bold.ttf
│   ├── IBMPlexSansArabic-Medium.ttf
│   ├── IBMPlexSansArabic-Regular.ttf
│   └── IBMPlexSansArabic-SemiBold.ttf
├── images/
│   ├── avatar/
│   │   ├── avatar-1.jpg
│   │   ├── avatar-2.jpg
│   │   ├── avatar-3.jpg
│   │   └── avatar-4.jpg
│   └── favicon.png
├── js/
│   └── main.js
├── webfonts/
│   ├── fa-brands-400.woff2
│   ├── fa-regular-400.woff2
│   └── fa-solid-900.woff2
├── index.html
└── README.md
```

---

## Run Locally

Clone the repository and open `index.html` in your browser (or run it with Live Server in VS Code):

```bash
git clone https://github.com/ehab-hamoda/mudabbir.git
cd mudabbir
```

---

## Credits

- Icons: [Font Awesome Free](https://fontawesome.com/license/free)
- Font: IBM Plex Sans Arabic (SIL OFL 1.1)