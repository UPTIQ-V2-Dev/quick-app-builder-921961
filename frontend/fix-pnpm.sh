#!/bin/bash

echo "🔧 Fixing pnpm installation issue..."

# Check if pnpm is installed
if ! command -v pnpm &> /dev/null; then
    echo "📦 pnpm not found. Installing pnpm..."
    
    # Try installing with npm first
    if command -v npm &> /dev/null; then
        echo "📦 Installing pnpm via npm..."
        npm install -g pnpm
    else
        echo "📦 Installing pnpm via curl..."
        curl -fsSL https://get.pnpm.io/install.sh | sh -
        export PATH="$HOME/.local/share/pnpm:$PATH"
    fi
    
    # Verify installation
    if command -v pnpm &> /dev/null; then
        echo "✅ pnpm installed successfully!"
        pnpm --version
    else
        echo "❌ Failed to install pnpm. Trying with npx..."
        echo "🔄 Using npx pnpm instead..."
        alias pnpm="npx pnpm@latest"
    fi
else
    echo "✅ pnpm is already installed!"
    pnpm --version
fi

# Install dependencies
echo "📦 Installing dependencies..."
pnpm install || npx pnpm@latest install

# Run build
echo "🏗️ Building project..."
pnpm run build || npx pnpm@latest run build

echo "✅ Setup complete! Your React app is ready."