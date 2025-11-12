#!/bin/bash

# Install pnpm if not available
if ! command -v pnpm &> /dev/null; then
    echo "pnpm not found. Installing pnpm..."
    
    # Try to install using npm
    if command -v npm &> /dev/null; then
        npm install -g pnpm
        echo "pnpm installed successfully via npm"
    else
        # Install using curl if npm is not available
        curl -fsSL https://get.pnpm.io/install.sh | sh -
        source ~/.bashrc 2>/dev/null || true
        echo "pnpm installed successfully via curl"
    fi
else
    echo "pnpm is already installed"
fi

# Install dependencies
echo "Installing dependencies..."
pnpm install

# Run build
echo "Building project..."
pnpm run build

echo "Setup complete!"