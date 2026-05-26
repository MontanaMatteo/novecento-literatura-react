#!/bin/bash
# Setup script per il progetto Pasolini React

cd "$(dirname "$0")" || exit

echo "📦 Installing dependencies..."
npm install

echo "✨ Creating project structure..."
npm run setup

echo "✅ Setup complete! Ready to develop."
echo "Run 'npm run dev' to start the server."
