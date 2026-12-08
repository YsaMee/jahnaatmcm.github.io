# Jahna Raya A. Royo - Portfolio

A personal portfolio and interactive web experience for Jahna Raya A. Royo, a Computer Science student at Mapúa Malayan Colleges Mindanao.

**Live site:** https://ysamee.github.io/jahnaatmcm.github.io/

## About

This site presents:

- A responsive personal introduction
- Selected web apps, games, and UX projects
- Certifications and professional credentials
- A filterable and searchable project gallery
- An interactive student ID card
- A mini rhythm game
- Light and dark themes
- Contact links and a portfolio URL copy action

## Built With

- HTML5
- CSS3
- Vanilla JavaScript
- GitHub Pages

The source also includes a separate `legacy.html` page that preserves an earlier version of the portfolio.

## Project Structure

```text
.
|-- index.html       # Main portfolio page
|-- styles.css       # Main responsive styles and themes
|-- script.js        # Project data, filters, game, dialogs, and interactions
|-- legacy.html      # Earlier portfolio version
|-- legacy.css       # Styles for the legacy page
|-- statics/         # Images, badges, and project assets
|-- robots.txt       # Search engine crawler directives
|-- sitemap.xml      # Sitemap for search engines
`-- .github/
    `-- workflows/
        `-- deploy.yml
```

## Run Locally

No build step or package installation is required.

From the project directory, start a local server:

```powershell
python -m http.server 8000
```

Then open http://localhost:8000 in a browser.

## Deployment

The site is deployed with GitHub Pages. The deployment workflow in `.github/workflows/deploy.yml` publishes the repository contents to Pages.

## Author

**Jahna Raya A. Royo**

- GitHub: https://github.com/YsaMee
- LinkedIn: https://www.linkedin.com/in/jahna-raya-royo-cs/
- Email: royojahna@gmail.com
