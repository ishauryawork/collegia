#!/bin/bash

# GitHub Setup Script for COLLEGIA

echo "🚀 Setting up GitHub for COLLEGIA..."

# 1. Configure Git (if not done)
echo "📝 Configuring Git..."
git config --global user.name "Your Name"
git config --global user.email "your.email@example.com"

# 2. Create a new repository on GitHub manually:
echo ""
echo "📋 To push to GitHub, follow these steps:"
echo "1. Go to https://github.com/new"
echo "2. Repository name: collegia (or nexus)"
echo "3. Description: AI-powered Campus Super-App"
echo "4. Make it Public or Private"
echo "5. DO NOT initialize with README, .gitignore, or license"
echo "6. Click 'Create repository'"
echo ""

read -p "Enter your GitHub repository URL (e.g., https://github.com/username/collegia.git): " REPO_URL

if [ -z "$REPO_URL" ]; then
    echo "❌ No URL provided. Run this script again with a valid URL."
    exit 1
fi

# 3. Add remote and push
echo ""
echo "🔗 Adding remote and pushing to GitHub..."
git remote add origin "$REPO_URL"
git branch -M main
git push -u origin main

echo ""
echo "✅ Successfully pushed to GitHub!"
echo "👉 View your repository at: $REPO_URL"

