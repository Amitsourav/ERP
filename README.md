# EduAI website

Marketing site for EduAI, the school ERP and AI platform for Indian schools.

Plain HTML, CSS and JavaScript. No build step.

## Run locally

```
python3 -m http.server 8080
```

Then open http://localhost:8080. Use a server with HTTP Range support for the hero videos to seek correctly in Safari.

## Structure

- `index.html`: entry point; pages are hash routes (`#home`, `#modules`, `#ai`, ...)
- `js/data.js`: content (modules, AI services, products, roles, FAQ)
- `js/mocks.js`: product screen mock-ups
- `js/tools.js`: interactive demos
- `js/app.js`: pages and interactions
- `css/site.css`: styles
- `media/`: hero videos, posters and illustrations
