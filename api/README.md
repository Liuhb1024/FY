# API

FastAPI backend for the Fengyun official website.

Current scope:
- project skeleton
- environment settings
- health check endpoints
- test scaffold

Planned modules:
- authentication and RBAC
- content management APIs
- site assembly APIs
- lead submission APIs
- audit and analytics APIs

Quick start:
```bash
cd /Users/huabi/code/FY/FY/api
python3 -m venv .venv
. .venv/bin/activate
pip install -e ".[dev]"
uvicorn app.main:app --reload
```
