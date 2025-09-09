#!/bin/bash

echo "🚀 Starting Genie NeoDash Application"
echo "======================================"

# Check if Node.js is installed
if ! command -v node &> /dev/null; then
    echo "❌ Node.js is not installed. Please install Node.js first."
    exit 1
fi

# Check if npm is installed
if ! command -v npm &> /dev/null; then
    echo "❌ npm is not installed. Please install npm first."
    exit 1
fi

echo "✅ Node.js and npm are installed"
echo "📦 Installing dependencies..."

# Install dependencies
npm install

echo ""
echo "🔧 Setting up demo database..."
echo "   Note: This requires Neo4j to be running on localhost:7687"
echo "   If you don't have Neo4j running, you can:"
echo "   1. Install Neo4j Desktop from https://neo4j.com/download/"
echo "   2. Or use Neo4j Community Edition"
echo "   3. Or modify config.env to point to your existing Neo4j instance"
echo ""

# Ask user if they want to set up demo data
read -p "Do you want to set up demo data? (y/n): " -n 1 -r
echo
if [[ $REPLY =~ ^[Yy]$ ]]; then
    echo "🔄 Setting up demo database..."
    node setup-demo-db.js
else
    echo "⏭️  Skipping demo database setup"
fi

echo ""
echo "🌐 Starting NeoDash application..."
echo "   The application will be available at: http://localhost:3000"
echo "   Press Ctrl+C to stop the application"
echo ""

# Start the application
npm start


