#!/bin/bash
# One-shot deploy: GitHub + Vercel
# Usage: bash deploy.sh

set -e

echo "=== DevTask Deploy Script ==="

# 1. Init git
git init
git add .
git commit -m "feat: initial commit — DevTask mobile app UI"

# 2. Create GitHub repo (requires gh CLI: https://cli.github.com)
#    Run: gh auth login   (first time only)
gh repo create devtask-app --public --source=. --remote=origin --push

echo ""
echo "✓ Code pushed to GitHub."
echo "  → https://github.com/$(gh api user --jq .login)/devtask-app"
echo ""

# 3. Deploy to Vercel (requires: npm i -g vercel)
#    Run: vercel login   (first time only)
vercel --prod --yes

echo ""
echo "✓ All done! Share both links above."
