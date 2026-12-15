<<<<<<< HEAD
# Abhishek Maury - Portfolio

A responsive, dark-themed portfolio built with React and Vite (plain CSS, no UI framework).

## Run it locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev        # starts http://localhost:5173
```

Other commands:

```bash
npm run build      # production build into dist/
npm run preview    # serve the production build locally
```

## Change your details

Everything personal is in **`src/data/content.js`**: name, intro, about text, skills,
projects, education, certifications, email and social links.
Items marked `PLACEHOLDER` there must be replaced with your real information.

- CV button: replace `public/Abhishek_Maury_CV.pdf` with your own file (keep the name).
- Colors and fonts: the variables at the top of `src/styles/global.css`.

## Structure

```
index.html
public/                  favicon and CV
src/
  main.jsx, App.jsx
  data/content.js        all text content
  hooks/                 useActiveSection, useScrolled
  components/            Navbar, Hero, PacketStream, About, Skills, Projects,
                         Education, Certifications, Contact, Footer, BackToTop, Reveal
  styles/                global.css + one CSS file per section
```

## Deploy

Run `npm run build` and upload the `dist/` folder to Netlify, Vercel, GitHub Pages or any static host.
=======
# portfolio
Personal portfolio of an aspiring SOC and network security analyst. Showcasing ethical hacking, Python security tools and cybersecurity training.
>>>>>>> b11b2121acddc12fd0600e90a4b7e5c8999ea3f4
