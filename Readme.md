# Dev Portfolio — Ateev Shrestha

A personal developer portfolio website to showcase my projects, skills and development journey.

## Live Site
*Add your GitHub Pages link here once deployed*

## About
A clean, dark-themed portfolio dashboard built with vanilla HTML, CSS and JavaScript. No frameworks — just clean code. Projects, skills and timeline are all managed through a single `data.js` file making it easy to keep up to date.

## Features
- Project cards with status badges (Active, Planning, Completed)
- Filter projects by status
- Development timeline tracking progress over time
- Skills section
- GitHub integration section (coming soon)
- Fully responsive

## Tech Used
- HTML5
- CSS3
- Vanilla JavaScript

## Project Structure
```
my-portfolio/
├── index.html        — main page
├── css/
│   └── style.css     — all styling
└── js/
    ├── data.js       — edit this to add projects, skills and timeline entries
    └── main.js       — logic that builds the page from data.js
```

## How to Update
To add a new project just edit `js/data.js` and add an entry to `projectsData`:
```js
{
    title: "My New Project",
    description: "What it does",
    status: "completed",
    tech: ["HTML", "CSS"],
    startDate: "2025-01-01",
    githubRepo: "https://github.com/Poopheadchicken/repo-name"
}
```

## Projects Showcased
- CV Builder — Java desktop app (university project)
- User Profile Builder — Java Swing app (university project)
- This portfolio website

## Author
Ateev Shrestha — [GitHub](https://github.com/Poopheadchicken)
