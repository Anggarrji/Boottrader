#!/bin/bash

# Installation script for Location Tracker

echo "======================================"
echo "  Location Tracker - Installation"
echo "======================================"
echo ""

# Check if Node.js is installed
if ! command -v node &> /dev/null
then
    echo "❌ Node.js is not installed!"
    echo "📥 Please install Node.js from https://nodejs.org/"
    exit 1
fi

echo "✅ Node.js found: $(node --version)"
echo "✅ NPM found: $(npm --version)"
echo ""

# Install dependencies
echo "📦 Installing dependencies..."
npm install

if [ $? -eq 0 ]; then
    echo ""
    echo "✅ Installation completed successfully!"
    echo ""
    echo "======================================"
    echo "  How to run:"
    echo "======================================"
    echo ""
    echo "Option 1: Run full server (recommended)"
    echo "  $ npm start"
    echo "  Then open: http://localhost:3000/tracker-app.html"
    echo ""
    echo "Option 2: Run simple version (no server)"
    echo "  $ python3 -m http.server 8080"
    echo "  Or: npx http-server -p 8080"
    echo "  Then open: http://localhost:8080/location-tracker.html"
    echo ""
    echo "======================================"
    echo "  Documentation:"
    echo "======================================"
    echo "  - README.md: Full documentation"
    echo "  - QUICK_START.md: Quick guide"
    echo ""
    echo "Happy tracking! 🎉"
else
    echo ""
    echo "❌ Installation failed!"
    echo "Please check the error messages above."
    exit 1
fi
