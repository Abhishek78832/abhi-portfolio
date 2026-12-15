<div align="center">

# Abhishek Maurya

### Cybersecurity Portfolio

*Network security. Ethical hacking. Building towards a SOC career.*

![Network Security](https://img.shields.io/badge/Network-Security-00e5ff?style=for-the-badge&logo=cisco&logoColor=white&labelColor=1a1d21)
![Ethical Hacking](https://img.shields.io/badge/Ethical-Hacking-39ff14?style=for-the-badge&logo=kalilinux&logoColor=white&labelColor=1a1d21)
![SOC Analyst](https://img.shields.io/badge/SOC-Analyst_Track-00e5ff?style=for-the-badge&logoColor=white&labelColor=1a1d21)
![Python](https://img.shields.io/badge/Python-Security_Tools-39ff14?style=for-the-badge&logo=python&logoColor=white&labelColor=1a1d21)

**[View Live Site](https://abhimaur832-portfolio.vercel.app)** &nbsp;|&nbsp; **[GitHub](https://github.com/Abhishek78832)**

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

*Built with React and Vite.*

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
- Contact form: [abhimaur832-portfolio](https://abhimaur832-portfolio.vercel.app)

---

<div align="center">

*Open to entry-level cybersecurity opportunities, including remote roles.*

</div>
