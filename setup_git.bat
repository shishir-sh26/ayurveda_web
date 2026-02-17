@echo off
git init
git add .
git commit -m "Initial commit"
git branch -M main
git remote add origin https://github.com/shishir-sh26/ayurveda_web.git
git push -u origin main
