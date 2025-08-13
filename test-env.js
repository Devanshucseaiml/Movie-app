// Test file to check environment variables
console.log('=== ENVIRONMENT VARIABLES TEST ===');
console.log('import.meta.env:', import.meta.env);
console.log('VITE_APPWRITE_PROJECT_ID:', import.meta.env.VITE_APPWRITE_PROJECT_ID);
console.log('VITE_APPWRITE_DATABASE_ID:', import.meta.env.VITE_APPWRITE_DATABASE_ID);
console.log('VITE_APPWRITE_COLLECTION_ID:', import.meta.env.VITE_APPWRITE_COLLECTION_ID);

// Check if any VITE_ variables exist
const viteVars = Object.keys(import.meta.env).filter(key => key.startsWith('VITE_'));
console.log('All VITE_ variables found:', viteVars);

if (viteVars.length === 0) {
  console.error('❌ NO VITE_ variables found! Check your .env.local file');
} else {
  console.log('✅ VITE_ variables found:', viteVars);
}

