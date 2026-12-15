<div align="center">

# Abhishek Maurya

### Cybersecurity Portfolio

*Network security. Ethical hacking. Building towards a SOC career.*

![React](https://img.shields.io/badge/React-18-00e5ff?style=for-the-badge&logo=react&logoColor=white&labelColor=1a1d21)
![Vite](https://img.shields.io/badge/Vite-Build-39ff14?style=for-the-badge&logo=vite&logoColor=white&labelColor=1a1d21)
![CSS](https://img.shields.io/badge/Plain_CSS-No_Framework-00e5ff?style=for-the-badge&logo=css3&logoColor=white&labelColor=1a1d21)
![Vercel](https://img.shields.io/badge/Deployed_on-Vercel-39ff14?style=for-the-badge&logo=vercel&logoColor=white&labelColor=1a1d21)

**[View Live Site](https://your-site-link-here)** &nbsp;|&nbsp; **[GitHub](https://github.com/Abhishek78832)**

</div>

---

## About this project

This is my personal portfolio website. I'm a Computer Engineering student (B.E., ARMIET, Mumbai University, 2027) training in ethical hacking and building my skills in network security. I'm aiming for an entry-level role in a SOC or network security team.

The site shows who I am, what I'm learning and what I've built, in a dark charcoal theme with neon green and cyan accents.

## Sections

| Section | What it covers |
|---|---|
| **Home** | Introduction and tagline |
| **About** | Background and career goals |
| **Skills** | Cybersecurity and technical skills |
| **Projects** | Hands-on security projects, including a Python network sniffer |
| **Education** | Academic background |
| **Certifications** | Courses and training |
| **Contact** | Working contact form and social links |

## Built with

- **React** for the UI components
- **Vite** for fast development and production builds
- **Plain CSS** with no UI framework, so every style is hand-written
- **Web3Forms** so the contact form sends messages straight to my inbox, with no backend needed
- **Vercel** for hosting, with automatic deploys on every push

## Run it locally

Requires Node.js 18 or newer.

```bash
npm install
npm run dev        # starts http://localhost:5173
```

Other commands:

```bash
npm run build      # production build into dist/
npm run preview    # serve the production build locally (run build first)
```

## Contact form setup

The contact form uses [Web3Forms](https://web3forms.com). To make it work on your own copy:

1. Get a free access key at web3forms.com.
2. Create a `.env` file in the project root:
   ```
   VITE_WEB3FORMS_KEY=your_access_key_here
   ```
3. Restart the dev server. When deploying, add the same variable in your host's environment settings.

## Customising the content

Everything personal lives in `src/data/content.js`: name, intro, about text, skills, projects, education, certifications, email and social links. Edit that file and the whole site updates.

## Project structure

```
src/
├── components/   # Hero, About, Skills, Projects, Contact, etc.
├── data/         # content.js: all site text and links
├── hooks/        # scroll and active-section hooks
└── styles/       # one CSS file per section
public/           # favicon and CV
```

## Connect with me

- GitHub: [github.com/Abhishek78832](https://github.com/Abhishek78832)
- Contact form: use the **Contact** section on the live site

---

<div align="center">

*Open to entry-level cybersecurity opportunities, including remote roles.*

</div>
