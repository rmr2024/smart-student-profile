#!/bin/bash

echo "🚀 SmartProfile - GitHub Push Script"
echo "===================================="
echo ""

# Check if git is initialized
if [ ! -d .git ]; then
    echo "❌ Error: Not a git repository"
    exit 1
fi

echo "📊 Current Status:"
git status --short
echo ""

echo "📝 Recent Commits:"
git log --oneline -5
echo ""

# Check if remote exists
if git remote get-url origin &> /dev/null; then
    echo "✅ Remote 'origin' already configured:"
    git remote get-url origin
    echo ""
    echo "Pushing to GitHub..."
    git push -u origin main
else
    echo "⚠️  No remote configured yet."
    echo ""
    echo "Please follow these steps:"
    echo ""
    echo "1. Go to https://github.com/new"
    echo "2. Create a new repository named: smart-student-profile"
    echo "3. Make it Public"
    echo "4. Don't initialize with README"
    echo "5. Click 'Create repository'"
    echo ""
    echo "6. Then run ONE of these commands:"
    echo ""
    echo "   For HTTPS:"
    read -p "   Enter your GitHub username: " username
    echo ""
    echo "   git remote add origin https://github.com/$username/smart-student-profile.git"
    echo "   git push -u origin main"
    echo ""
    echo "   For SSH:"
    echo "   git remote add origin git@github.com:$username/smart-student-profile.git"
    echo "   git push -u origin main"
    echo ""
    
    read -p "Do you want to add the remote now? (y/n): " answer
    if [ "$answer" = "y" ]; then
        echo ""
        echo "Choose authentication method:"
        echo "1) HTTPS (username/password or token)"
        echo "2) SSH (requires SSH key setup)"
        read -p "Enter choice (1 or 2): " method
        
        if [ "$method" = "1" ]; then
            git remote add origin https://github.com/$username/smart-student-profile.git
            echo "✅ Remote added via HTTPS"
            echo ""
            echo "Pushing to GitHub..."
            git push -u origin main
        elif [ "$method" = "2" ]; then
            git remote add origin git@github.com:$username/smart-student-profile.git
            echo "✅ Remote added via SSH"
            echo ""
            echo "Pushing to GitHub..."
            git push -u origin main
        fi
    fi
fi

echo ""
echo "✨ Done!"
