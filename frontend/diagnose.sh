#!/bin/bash

# Zodd Frontend Diagnostic Script
# This script checks if everything is set up correctly

echo "🔍 Zodd Frontend Diagnostic Tool"
echo "=================================="
echo ""

# Check Node.js
echo "✓ Checking Node.js..."
if command -v node &> /dev/null; then
    NODE_VERSION=$(node --version)
    echo "  Node.js version: $NODE_VERSION"
else
    echo "  ✗ Node.js not found. Please install from https://nodejs.org/"
    exit 1
fi

# Check npm
echo ""
echo "✓ Checking npm..."
if command -v npm &> /dev/null; then
    NPM_VERSION=$(npm --version)
    echo "  npm version: $NPM_VERSION"
else
    echo "  ✗ npm not found. Please install Node.js"
    exit 1
fi

# Check if node_modules exists
echo ""
echo "✓ Checking dependencies..."
if [ -d "node_modules" ]; then
    echo "  ✓ node_modules found"
else
    echo "  ✗ node_modules not found"
    echo "  Run: npm install"
fi

# Check key files
echo ""
echo "✓ Checking key files..."
FILES=(
    "package.json"
    "vite.config.js"
    "index.html"
    "src/main.jsx"
    "src/index.css"
    "src/components/Breadcrumb.jsx"
    "src/components/EmptyState.jsx"
    "src/components/LoadingSpinner.jsx"
    "src/components/Toast.jsx"
)

for file in "${FILES[@]}"; do
    if [ -f "$file" ]; then
        echo "  ✓ $file"
    else
        echo "  ✗ $file (missing)"
    fi
done

# Check port 5173
echo ""
echo "✓ Checking port 5173..."
if command -v lsof &> /dev/null; then
    if lsof -i :5173 &> /dev/null; then
        echo "  ⚠ Port 5173 is already in use"
        echo "  Run: lsof -ti:5173 | xargs kill -9"
    else
        echo "  ✓ Port 5173 is available"
    fi
else
    echo "  ⚠ lsof not found (cannot check port)"
fi

# Summary
echo ""
echo "=================================="
echo "✓ Diagnostic complete!"
echo ""
echo "Next steps:"
echo "1. Run: npm install (if needed)"
echo "2. Run: npm run dev"
echo "3. Open: http://localhost:5173"
echo ""
