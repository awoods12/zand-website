# Deploying to Vercel

## Option 1: Using Vercel CLI (Recommended)

1. **Install dependencies** (if you haven't already):
   ```bash
   npm install
   ```

2. **Deploy to Vercel**:
   ```bash
   vercel
   ```
   
   - If this is your first time, it will ask you to log in
   - Follow the prompts to link your project
   - Vercel will auto-detect it's a Vite project

3. **For production deployment**:
   ```bash
   vercel --prod
   ```

## Option 2: Using Vercel Dashboard (GitHub)

1. **Push your code to GitHub**:
   ```bash
   git init
   git add .
   git commit -m "Initial commit"
   git branch -M main
   git remote add origin <your-github-repo-url>
   git push -u origin main
   ```

2. **Import to Vercel**:
   - Go to [vercel.com](https://vercel.com)
   - Click "Add New..." → "Project"
   - Import your GitHub repository
   - Vercel will auto-detect Vite settings
   - Click "Deploy"

## What Vercel Auto-Detects

- **Framework**: Vite
- **Build Command**: `npm run build`
- **Output Directory**: `dist`
- **Install Command**: `npm install`

No additional configuration needed! Vercel will handle everything automatically.
