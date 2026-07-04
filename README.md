# Portfolio Website (React + Tailwind + Framer Motion)

Aap ka professional freelance/agency portfolio, fully responsive aur animated.
Yeh React + Vite project hai, jo Netlify par easily deploy ho jayega.

## 1. Contact details change karein (zaroori)

File open karein: `src/components/Contact.jsx`
Top par yeh block milega:

```js
const CONTACT = {
  email: "hello@yourname.com",
  phone: "+92 300 0000000",
  whatsapp: "923000000000", // country code, bina + ya space
  linkedin: "https://linkedin.com/in/yourname",
  github: "https://github.com/yourname",
  instagram: "https://instagram.com/yourname",
};
```

Apna email, phone, WhatsApp number, aur social links yahan daal dein.

Apna naam change karna ho to yeh files check karein:
- `index.html` (title tag)
- `src/components/Navbar.jsx` ("Hamza" wala text)
- `src/components/Hero.jsx` (alt text)
- `src/components/Footer.jsx`

## 2. Projects section edit karna

File: `src/data/projects.js` — yahan apne 6 projects ka data hai (naam, link,
description, tags). Aap easily naye projects add ya edit kar sakte hain.

## 3. Local par run karna

```bash
npm install
npm run dev
```

Browser mein `http://localhost:5173` open ho jayega.

## 4. Netlify par deploy karna

**Option A — Drag & Drop (sabse asaan):**
```bash
npm install
npm run build
```
Isse `dist` folder ban jayega. Netlify.com par jayein → "Add new site" →
"Deploy manually" → `dist` folder ko drag-drop kar dein. Bas, site live ho jayegi.

**Option B — GitHub se connect:**
1. Is project ko GitHub repo mein push karein
2. Netlify par "Import from Git" select karein
3. Build command: `npm run build`
4. Publish directory: `dist`

## 5. Images

Dono photos `src/assets/` folder mein hain (`hero-photo.jpg`, `about-photo.jpg`).
Inhe replace karna ho to bas same naam se apni image us folder mein daal dein.

---
Built with React, Tailwind CSS, and Framer Motion.
