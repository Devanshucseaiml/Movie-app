import { Client, Databases, ID, Query } from 'appwrite'

const PROJECT_ID = import.meta.env.VITE_APPWRITE_PROJECT_ID;
const DATABASE_ID = import.meta.env.VITE_APPWRITE_DATABASE_ID;
const COLLECTION_ID = import.meta.env.VITE_APPWRITE_COLLECTION_ID;

// Debug: Log the actual values (remove this in production)
console.log('Environment variables loaded:', {
  PROJECT_ID,
  DATABASE_ID,
  COLLECTION_ID,
  'import.meta.env': import.meta.env
});

// More detailed debugging
console.log('Raw environment variables:');
console.log('VITE_APPWRITE_PROJECT_ID:', import.meta.env.VITE_APPWRITE_PROJECT_ID);
console.log('VITE_APPWRITE_DATABASE_ID:', import.meta.env.VITE_APPWRITE_DATABASE_ID);
console.log('VITE_APPWRITE_COLLECTION_ID:', import.meta.env.VITE_APPWRITE_COLLECTION_ID);
console.log('All VITE_ variables:', Object.keys(import.meta.env).filter(key => key.startsWith('VITE_')));

// Validate required environment variables
if (!PROJECT_ID || !DATABASE_ID || !COLLECTION_ID) {
  console.error('Missing required Appwrite environment variables!');
  console.error('Please check your .env.local file');
  console.error('Required variables: VITE_APPWRITE_PROJECT_ID, VITE_APPWRITE_DATABASE_ID, VITE_APPWRITE_COLLECTION_ID');
  console.error('Current values:', { PROJECT_ID, DATABASE_ID, COLLECTION_ID });
}

// Only create client and database if we have the required variables
let client, database;

if (PROJECT_ID && DATABASE_ID && COLLECTION_ID) {
  client = new Client()
    .setEndpoint('https://fra.cloud.appwrite.io/v1')
    .setProject(PROJECT_ID)

  database = new Databases(client);
} else {
  console.error('Cannot initialize Appwrite client - missing environment variables');
}

export const updateSearchCount = async (movieId, title, releaseDate, posterUrl = null) => {
  try {
    // Check if database is initialized
    if (!database) {
      console.error('Database not initialized - cannot update search count');
      return;
    }

    console.log('Updating search count for:', { movieId, title, releaseDate, posterUrl });
    
    // Check if movie already exists in database
    const result = await database.listDocuments(DATABASE_ID, COLLECTION_ID, [
      Query.equal('movieId', movieId)
    ])

    if (result.documents.length > 0) {
      // Movie exists, update the count and poster if provided
      const doc = result.documents[0];
      console.log('Updating existing movie:', doc.$id, 'Current count:', doc.count);
      
      const updateData = {
        count: doc.count + 1,
        lastSearched: new Date().toISOString()
      };
      
      // Only update poster if we have a new one and don't already have one
      if (posterUrl && !doc.poster_url) {
        updateData.poster_url = posterUrl;
      }
      
      await database.updateDocument(DATABASE_ID, COLLECTION_ID, doc.$id, updateData);
      
      console.log('Movie count updated successfully');
    } else {
      // Movie doesn't exist, create new document
      console.log('Creating new movie document');
      
      const movieData = {
        movieId,
        title,
        releaseDate,
        count: 1,
        firstSearched: new Date().toISOString(),
        lastSearched: new Date().toISOString()
      };
      
      // Add poster URL if provided
      if (posterUrl) {
        movieData.poster_url = posterUrl;
      }
      
      await database.createDocument(DATABASE_ID, COLLECTION_ID, ID.unique(), movieData);
      
      console.log('New movie document created successfully');
    }
  } catch (error) {
    console.error('Error updating search count:', error);
    throw error; // Re-throw to handle in the calling function
  }
}

export const getTrendingMovies = async () => {
  try {
    // Check if database is initialized
    if (!database) {
      console.error('Database not initialized - cannot fetch trending movies');
      return [];
    }

    console.log('Fetching trending movies from Appwrite...');
    
    const result = await database.listDocuments(DATABASE_ID, COLLECTION_ID, [
      Query.limit(5),
      Query.orderDesc("count")
    ])

    console.log('Trending movies fetched:', result.documents);
    return result.documents;
  } catch (error) {
    console.error('Error fetching trending movies:', error);
    throw error;
  }
}