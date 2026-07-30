import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { auth, db } from '../firebase';
// Notun: doc ar deleteDoc import kora holo
import { collection, getDocs, doc, deleteDoc } from 'firebase/firestore'; 

const Favorites = () => {
  const [favRecipes, setFavRecipes] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchFavorites = async () => {
      const user = auth.currentUser;
      
      if (!user) {
        setLoading(false);
        return;
      }

      try {
        const favRef = collection(db, 'users', user.uid, 'favorites');
        const querySnapshot = await getDocs(favRef);
        
        const recipes = [];
        querySnapshot.forEach((doc) => {
          recipes.push(doc.data());        
        });
        
        setFavRecipes(recipes);
      } catch (error) {
        console.error("Data an-te shomossha hoyeche:", error);
      } finally {
        setLoading(false);        
      }
    };

    fetchFavorites();
  }, []);

  // Notun: Delete korar magic function
  const removeFavorite = async (recipeId) => {
    const user = auth.currentUser;
    if (!user) return;

    // Sure howar jonno ekta confirmation message
    const isConfirm = window.confirm("Tumi ki sotti ei recipe ta muche felte chao?");
    if (!isConfirm) return;

    try {
      // Database theke delete kora
      const recipeDocRef = doc(db, 'users', user.uid, 'favorites', recipeId);
      await deleteDoc(recipeDocRef);

      // Screen theke sathe sathe soriye fela (UI theke filter kore kete deya)
      const updatedRecipes = favRecipes.filter((recipe) => recipe.recipeId !== recipeId);
      setFavRecipes(updatedRecipes);
      
      alert("🗑️ Recipe ta delete hoye geche!");
    } catch (error) {
      console.error("Delete korte shomossha hoyeche:", error);
    }
  };

  if (loading) {
    return (
      <div className="min-h-[60vh] flex items-center justify-center">
        <h2 className="text-2xl font-bold text-pink-500 animate-bounce">Favorites ashtese... ⏳</h2>
      </div>
    );
  }

  return (
    <div className="max-w-6xl mx-auto px-4 py-10">
      <h1 className="text-4xl font-extrabold text-pink-600 mb-8 text-center drop-shadow-sm">
        💖 My Favorite Food 
      </h1>

      {favRecipes.length === 0 ? (
        <div className="text-center bg-white p-10 rounded-2xl shadow-sm border border-gray-100 mt-10">
          <h2 className="text-2xl font-semibold text-gray-600 mb-4">Ekhono kono recipe save koro ni! 😢</h2>
          <Link to="/" className="inline-block px-6 py-3 bg-teal-500 hover:bg-teal-600 text-white font-bold rounded-lg transition-colors">
            Khabar khujte Home page-e jao
          </Link>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8">
          {favRecipes.map((recipe) => (
            <div key={recipe.recipeId} className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100 flex flex-col transform hover:-translate-y-1">
              <img 
                src={recipe.image} 
                alt={recipe.title} 
                className="w-full h-48 object-cover" 
              />
              <div className="p-5 flex flex-col flex-grow">
                <span className="text-xs font-bold text-pink-500 mb-2 uppercase tracking-wider">{recipe.category}</span>
                <h3 className="text-xl font-bold text-gray-800 mb-4 line-clamp-2">{recipe.title}</h3>
                
                {/* Notun: Details ar Delete button er design */}
                <div className="mt-auto flex flex-col gap-2">
                  <Link 
                    to={`/recipe/${recipe.recipeId}`} 
                    className="block text-center px-4 py-2 bg-pink-50 hover:bg-pink-100 text-pink-600 font-bold rounded-lg transition-colors border border-pink-200"
                  >
                    See Details
                  </Link>
                  
                  <button 
                    onClick={() => removeFavorite(recipe.recipeId)}
                    className="block w-full text-center px-4 py-2 bg-red-50 hover:bg-red-500 hover:text-white text-red-500 font-bold rounded-lg transition-colors border border-red-200"
                  >
                    🗑️ Delete recipe
                  </button>
                </div>

              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Favorites;