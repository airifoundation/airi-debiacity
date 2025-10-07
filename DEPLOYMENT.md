# Deployment Configurations for AIRI De-BiaCity

## 1. GitHub Pages (Simplest - Just Static Files)
No configuration needed! Just:
1. Push files to GitHub repo
2. Go to Settings > Pages
3. Select main branch
4. Done! Your site is live at: https://username.github.io/repo-name

## 2. Netlify
Create `netlify.toml`:
```toml
[build]
  publish = "."
  
[[redirects]]
  from = "/*"
  to = "/index.html"
  status = 200
```

## 3. Vercel
Create `vercel.json`:
```json
{
  "rewrites": [{ "source": "/(.*)", "destination": "/" }]
}
```

## 4. Hugging Face Spaces (With Python Backend)
Create `app.py` (already included) and push to HF Spaces.
Configuration in Space settings:
- SDK: Flask
- Python version: 3.10

## 5. Railway.app
Create `railway.json`:
```json
{
  "$schema": "https://railway.app/railway.schema.json",
  "build": {
    "builder": "NIXPACKS"
  },
  "deploy": {
    "startCommand": "gunicorn app:app",
    "restartPolicyType": "ON_FAILURE",
    "restartPolicyMaxRetries": 10
  }
}
```

## 6. Render.com (Free tier with Python)
Create `render.yaml`:
```yaml
services:
  - type: web
    name: airi-debiacity
    env: python
    buildCommand: "pip install -r requirements.txt"
    startCommand: "gunicorn app:app"
    plan: free
    staticPublishPath: .
```

## 7. Cloudflare Pages
No configuration needed for static deployment.
For Python backend, use Cloudflare Workers.

## 8. PythonAnywhere (Free tier)
1. Upload files
2. Set up web app with Flask
3. Point to app.py
4. Configure static files mapping

## Quick Deploy Commands

### For Static Hosting (No Backend):
```bash
# Just upload these files:
- index.html
- app.js
- bias-analyzer.js
- README.md
```

### For Python Backend:
```bash
# Upload all files including:
- app.py
- requirements.txt
- All frontend files

# Install dependencies:
pip install -r requirements.txt

# Run locally:
python app.py

# Or with gunicorn:
gunicorn app:app
```

## Environment Variables (If Needed)
```
PORT=5000  # Default port (most platforms set this automatically)
```

## Important Notes
- The tool works perfectly as static HTML (no backend needed)
- Python backend is optional for advanced features
- All free hosting options support the basic version
- No API keys or secrets required
- Zero ongoing costs
