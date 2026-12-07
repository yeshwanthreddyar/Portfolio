from django.shortcuts import render

from .portfolio import PROJECTS, SKILLS


def index_view(request):
    projects = [
        {
            "title": title,
            "category": category,
            "tags": tags.split(", "),
            "description": description,
            "repository": repository,
            "theme": theme,
        }
        for title, category, tags, description, repository, theme in PROJECTS
    ]
    skills = [(name, tags.split(", ")) for name, tags in SKILLS]
    return render(request, "index.html", {"projects": projects, "skills": skills})

