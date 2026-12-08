# Yeshwanth Reddy A R | Portfolio

A single-page portfolio built with Python and Django. It showcases web development and applied AI projects alongside data dashboards, with links to their source repositories.

[Open the portfolio on Render](https://yeshwanth-portfolio.onrender.com/)

## What the project does

- Renders project cards, technology tags, and grouped skills on the server with a Django template.
- Filters projects in the browser by **All projects**, **Web & AI**, or **Power BI**. All cards are visible when JavaScript is disabled.
- Uses responsive CSS and vanilla JavaScript for a scroll progress bar and 3D effects. The site respects the browser's reduced-motion preference.
- Includes About and Contact sections with links to email, LinkedIn, and GitHub.

## How it works

`GET /` routes through `User_Profile/urls.py` and `Profile/urls.py` to `index_view`. The view reads `PROJECTS` and `SKILLS`, splits comma-separated technology tags into lists, and passes them to `templates/index.html`. The public page reads from Python source, not from a database or API. Django's default SQLite database is configured for built-in features such as admin, auth, and sessions.

| Path | Purpose |
| --- | --- |
| [Profile/portfolio.py](Profile/portfolio.py) | Project and skill data |
| [Profile/views.py](Profile/views.py) | View that prepares and renders the homepage |
| [templates/index.html](templates/index.html) | Homepage layout, biography, and contact links |
| [Profile/static/profile/](Profile/static/profile/) | Responsive styles, filtering, and scroll effects |
| [User_Profile/settings.py](User_Profile/settings.py) | Django settings and WhiteNoise setup |
| [render.yaml](render.yaml) | Render deployment blueprint |

## Run locally

Use **Python 3.10 or later** with the dependencies in `requirements.txt` (Django 5.2, Gunicorn, and WhiteNoise).

```sh
git clone https://github.com/yeshwanthreddyar/Portfolio.git
cd Portfolio
python -m venv .venv
```

Activate the environment: run `source .venv/bin/activate` in Bash or `.\.venv\Scripts\Activate.ps1` in PowerShell. Then run:

```sh
python -m pip install -r requirements.txt
python manage.py migrate
python manage.py check
python manage.py runserver
```

Open [http://127.0.0.1:8000/](http://127.0.0.1:8000/). To change the projects or skills, edit `Profile/portfolio.py`; to change the About or Contact sections, edit `templates/index.html`.

## Deploy to Render

[![Deploy to Render](https://render.com/images/deploy-to-render-button.svg)](https://render.com/deploy?repo=https%3A%2F%2Fgithub.com%2Fyeshwanthreddyar%2FPortfolio)

The Blueprint creates a Python web service from `main`. On build, it installs dependencies, collects static files, and runs migrations. On start, Gunicorn serves the Django WSGI app on Render's `PORT`, and WhiteNoise serves the collected CSS and JavaScript. The Blueprint generates `DJANGO_SECRET_KEY`. No persistent database is needed to serve the public portfolio.
