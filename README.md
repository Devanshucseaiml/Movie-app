<div align="center">
  <br />
    <img src="public/readme/hero.png" alt="Project Banner">
  <br />
  <div>
    <img src="https://img.shields.io/badge/-React_JS-black?style=for-the-badge&logoColor=white&logo=react&color=61DAFB" alt="react.js" />
    <img src="https://img.shields.io/badge/-Appwrite-black?style=for-the-badge&logoColor=white&logo=appwrite&color=FD366E" alt="appwrite" />
    <img src="https://img.shields.io/badge/-Tailwind_CSS-black?style=for-the-badge&logoColor=white&logo=tailwindcss&color=06B6D4" alt="tailwindcss" />
  </div>
  <h3 align="center">Movie Ranking App</h3>
  <div align="center">
    <b>Discover, search, and rank movies with a modern, responsive web app.</b>
  </div>
</div>

## 📋 Table of Contents

1. [Introduction](#introduction)
2. [Tech Stack](#tech-stack)
3. [Features](#features)
4. [Quick Start](#quick-start)
5. [Assets](#assets)

## 🤖 Introduction

This Movie Ranking App lets you browse trending movies, search for titles, and explore content using the OMDb and TMDB APIs. It features a modern, responsive UI built with React.js, Appwrite for backend services, and TailwindCSS for styling. The app tracks trending movies based on user searches and provides detailed movie information, including ratings, language, and posters.

## ⚙️ Tech Stack

- **[React.js](https://react.dev/)** for the user interface
- **[Appwrite](https://appwrite.io/)** for backend/database
- **[Tailwind CSS](https://tailwindcss.com/)** for styling
- **[Vite](https://vite.dev/)** for fast development and builds
- **[OMDb API](https://www.omdbapi.com/)** and **[TMDB API](https://www.themoviedb.org/documentation/api)** for movie data

## 🔋 Features

- **Browse Recently Released Movies**: See the latest movies from the past two years
- **Search Movies**: Find movies by title with instant results
- **Trending Movies**: View the top 5 most searched movies
- **Detailed Info**: See ratings, language, and posters for each movie
- **Modern UI/UX**: Clean, responsive design for all devices
- **Fast Performance**: Powered by Vite and optimized API usage

## 🤸 Quick Start

Follow these steps to set up the project locally:

### Prerequisites
- [Git](https://git-scm.com/)
- [Node.js](https://nodejs.org/en)
- [npm](https://www.npmjs.com/)

### Clone the Repository
```bash
git clone <your-repo-url>
cd movie_app
```

### Install Dependencies
```bash
npm install
```

### Set Up Environment Variables
Create a `.env.local` file in the root directory and add:
```env
VITE_TMDB_API_KEY=your_tmdb_api_key
VITE_APPWRITE_PROJECT_ID=your_appwrite_project_id
VITE_APPWRITE_DATABASE_ID=your_appwrite_database_id
VITE_APPWRITE_COLLECTION_ID=your_appwrite_collection_id
```
Replace the values with your actual API keys and Appwrite credentials.

### Run the App
```bash
npm run dev
```
Open [http://localhost:5173](http://localhost:5173) in your browser.

## 🔗 Assets

All images and assets used in the project are located in the `public/` directory.

---

**Enjoy using the Movie Ranking App!**