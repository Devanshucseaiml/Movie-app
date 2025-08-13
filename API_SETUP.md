# Movie App API Setup Guide

## Overview
This app now uses multiple movie APIs for better global accessibility:
1. **OMDb API** (Primary) - More globally accessible
2. **TMDB API** (Fallback) - Backup option

## Setup Instructions

### 1. Create `.env.local` file
Create a `.env.local` file in your project root (same level as `vite.config.js`) with the following content:

```env
# OMDb API Key (Primary - more globally accessible)
# Get free key from: http://www.omdbapi.com/apikey.aspx
VITE_OMDB_API_KEY=94f18064

# TMDB API Key (Fallback)
# Get free key from: https://www.themoviedb.org/settings/api
VITE_TMDB_API_KEY=your_tmdb_api_key_here
```

### 2. Get OMDb API Key (Recommended)
1. Go to [http://www.omdbapi.com/apikey.aspx](http://www.omdbapi.com/apikey.aspx)
2. Fill out the form with your email
3. Check your email for the API key
4. Replace `your_omdb_api_key_here` with your actual key

### 3. Get TMDB API Key (Optional Fallback)
1. Go to [https://www.themoviedb.org/settings/api](https://www.themoviedb.org/settings/api)
2. Create an account if you don't have one
3. Request an API key
4. Replace `your_tmdb_api_key_here` with your actual key

### 4. Restart Development Server
After adding the `.env.local` file, restart your development server:
```bash
npm run dev
```

## How It Works
- The app first tries to fetch movies from OMDb API
- If OMDb fails, it automatically falls back to TMDB API
- This ensures your app works even if one API is blocked in your country
- OMDb is generally more accessible globally than TMDB

## Features
- ✅ Global accessibility
- ✅ Automatic fallback
- ✅ No API key required for basic functionality (uses demo key)
- ✅ Better error handling
- ✅ Consistent data structure

## Troubleshooting
- If you see "Error fetching movies", check your API keys
- Make sure `.env.local` is in the project root
- Restart the dev server after adding environment variables
- Check browser console for detailed error messages
