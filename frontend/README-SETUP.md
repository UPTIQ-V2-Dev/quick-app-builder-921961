# 🚀 Quick Setup Guide

## Fix pnpm Issue

The error `spawn pnpm ENOENT` means pnpm is not installed on your system.

### Option 1: Run the Fix Script (Recommended)
```bash
chmod +x fix-pnpm.sh
./fix-pnpm.sh
```

### Option 2: Install pnpm Manually
```bash
# Install pnpm via npm
npm install -g pnpm

# Or install via curl
curl -fsSL https://get.pnpm.io/install.sh | sh -
source ~/.bashrc

# Then install dependencies and build
pnpm install
pnpm run build
```

### Option 3: Use npm Instead of pnpm
```bash
# Remove pnpm lock file
rm pnpm-lock.yaml

# Install with npm
npm install

# Build with npm
npm run build
```

### Option 4: Use npx (No Global Install)
```bash
# Install dependencies
npx pnpm@latest install

# Build project
npx pnpm@latest run build
```

## 🎯 App Features

✅ **Complete Authentication System**
- Login page at `/login`
- Signup page at `/signup`
- Form validation with Zod
- Mock data support

✅ **Dashboard with Real Data**
- Stats cards with metrics
- Recent activity feed
- Responsive design
- Loading states

✅ **Navigation System**
- Sidebar navigation
- User dropdown menu
- Route protection ready

✅ **Ready for Development**
- All pages scaffolded
- API services with mock data
- TypeScript throughout
- shadcn/ui components

## 🏃‍♂️ Run the App

```bash
# Development
pnpm run dev

# Build
pnpm run build

# Preview build
pnpm run preview
```

The app will be available at `http://localhost:5173`