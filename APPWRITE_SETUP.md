# Appwrite Setup Guide for Movie Search Tracking

## 🚨 **Required Environment Variables**

Create a `.env.local` file in your project root (same level as `vite.config.js`) with these variables:

```env
# Appwrite Configuration
VITE_APPWRITE_PROJECT_ID=your_project_id_here
VITE_APPWRITE_DATABASE_ID=your_database_id_here
VITE_APPWRITE_COLLECTION_ID=your_collection_id_here
```

## 🔧 **Appwrite Console Setup**

### 1. Create Project
1. Go to [cloud.appwrite.io](https://cloud.appwrite.io)
2. Create a new project or use existing one
3. Copy the **Project ID**

### 2. Create Database
1. In your project, go to **Databases**
2. Click **Create Database**
3. Give it a name (e.g., "MovieTracker")
4. Copy the **Database ID**

### 3. Create Collection
1. In your database, click **Create Collection**
2. Give it a name (e.g., "MovieSearches")
3. Copy the **Collection ID**

### 4. Set Collection Permissions
1. In your collection, go to **Settings** → **Permissions**
2. Set **Create** permission to `Any authenticated user` or `Any user`
3. Set **Read** permission to `Any authenticated user` or `Any user`
4. Set **Update** permission to `Any authenticated user` or `Any user`

### 5. Create Required Attributes
In your collection, create these attributes:

| Attribute Name | Type | Required | Size |
|----------------|------|----------|------|
| `movieId` | String | Yes | 255 |
| `title` | String | Yes | 255 |
| `releaseDate` | String | Yes | 255 |
| `count` | Integer | Yes | - |
| `firstSearched` | String | Yes | 255 |
| `lastSearched` | String | Yes | 255 |

## 🧪 **Test Your Setup**

1. **Add the environment variables** to `.env.local`
2. **Restart your development server**:
   ```bash
   npm run dev
   ```
3. **Search for a movie** in your app
4. **Check the browser console** for Appwrite logs
5. **Check your Appwrite console** to see if documents are created

## 🔍 **Debugging Steps**

### Check Console Logs
Look for these logs in your browser console:
- "Updating search count for: {movieId, title, releaseDate}"
- "Creating new movie document" or "Updating existing movie"
- "Movie count updated successfully" or "New movie document created successfully"

### Check Appwrite Console
1. Go to your collection in Appwrite
2. Look for new documents being created
3. Check if the `count` field is incrementing

### Common Issues
- **Missing environment variables** - Check `.env.local` file
- **Permission errors** - Make sure collection permissions allow create/read/update
- **Database/Collection not found** - Verify IDs in `.env.local`
- **Network errors** - Check if your Appwrite endpoint is accessible

## 📝 **Example .env.local**

```env
# OMDb API Key
VITE_OMDB_API_KEY=94f18064

# Appwrite Configuration
VITE_APPWRITE_PROJECT_ID=64f8a1b2c3d4e5f6a7b8c9d0
VITE_APPWRITE_DATABASE_ID=64f8a1b2c3d4e5f6a7b8c9d1
VITE_APPWRITE_COLLECTION_ID=64f8a1b2c3d4e5f6a7b8c9d2
```

## 🎯 **What Should Happen**

1. **Search for a movie** → Appwrite logs appear in console
2. **New document created** → Movie appears in your Appwrite collection
3. **Search same movie again** → Count increments in Appwrite
4. **Trending section updates** → Shows top 5 most searched movies

If you still have issues, share the console logs and I'll help debug further!
