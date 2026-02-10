#!/bin/bash

# Quick GitHub Push Script for COLLEGIA
# Run this script to push your code to GitHub

cd "$(dirname "$0")"

echo "🔧 GitHub Push Script for COLLEGIA"
echo "================================"

# Get GitHub username
read -p "👤 Enter your GitHub username: " GH_USER

if [ -z "$GH_USER" ]; then
    echo "❌ Username is required!"
    exit 1
fi

REPO_URL="https://github.com/$GH_USER/collegia.git"

echo ""
echo "📦 Repository URL: $REPO_URL"
echo ""

# Check if remote exists
if git remote get-url origin &>/dev/null; then
    echo "⚠️  Remote 'origin' already exists. Updating it..."
    git remote set-url origin "$REPO_URL"
else
    echo "🔗 Adding remote origin..."
    git remote add origin "$REPO_URL"
fi

# Rename branch to main
git branch -M main

# Push to GitHub
echo "🚀 Pushing to GitHub..."
echo "   (You may be prompted for your GitHub password or token)"

git push -u origin main

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ SUCCESS! Your code is now on GitHub!"
    echo "🌐 View it at: https://github.com/$GH_USER/collegia"
else
    echo ""
    echo "❌ Push failed. Possible causes:"
    echo "   - Invalid username/repository"
    echo "   - Repository doesn't exist on GitHub"
    echo "   - Authentication failed"
    echo ""
    echo "💡 Make sure to create the repository at:"
    echo "   https://github.com/new?name=collegia"
fi

