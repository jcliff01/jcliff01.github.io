# Jake's portfolio site

The source of **[jcliff01.github.io](https://jcliff01.github.io/)**, my portfolio, and of its **[interactive command-line version](https://jcliff01.github.io/cli/)**, where you type commands to explore it. The summary below is the same content in short.

| Portfolio | Command-line version |
| --- | --- |
| ![The portfolio home page](docs/screenshot-site.png) | ![The command-line version after typing about and projects](docs/screenshot-cli.png) |

## Principal Engineer and technology leader

Technology leader with 20+ years running mission-critical communications, networks and contact centers for Fortune 500 clients. Now also directs an AI-staffed engineering team building security tooling.

## Experience

### C1 (2006–Present)

- **Principal Engineer** (2025–Present)
- **Technical Team Lead** (2020–2025)
- **Advanced Diagnostic Engineer** (2018–2020)
- **Solutions Architect** (2014–2018)
- **Senior Unified Communications Engineer** (2009–2014)
- **Converged Network Engineer** (2006–2009)

### City of Marshfield, WI

**Information Technology Project Analyst (Part-Time)**
2000–2006

Supported IT projects while completing high school and university studies.

## Education

### University of Wisconsin–Stout
**B.S. Information Technology Management**
2002–2006

- Magna Cum Laude
- GPA: 3.8
- Vice President, Stout Student Association (student body)


## Skills

- Infrastructure
- Cisco Unified Communications
- Contact Centers (Cisco & Genesys)
- AWS & Azure
- SIP / VoIP
- AI & Automation
- GitHub & DevOps
- Cybersecurity
- Solution Architecture
- Technical Leadership

## Edit and preview the site

The site is two plain HTML files, `index.html` (the portfolio) and `cli/index.html` (the command-line version), with no build step. GitHub Pages publishes `main` automatically a minute or two after each change.

To preview a change on your own computer before publishing, run a small web server in this folder and open http://localhost:8000/:

| Computer | Command |
| --- | --- |
| Windows | `py -m http.server 8000` (install Python with `winget install Python.Python.3.12`) |
| macOS or Linux | `python3 -m http.server 8000` |

Opening `index.html` by double-clicking also works, but the link to the command-line version needs the web server.

The contact assistant (`assets/bot.js`) is a scripted, client-side bot. It answers common questions and sends messages through FormSubmit. It has no AI backend and stores nothing.

## Reuse

This repository has no project-wide reuse license. For permission to reuse portfolio text or site assets, contact the maintainer. Third-party materials retain their own terms.
