import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { auth, db } from '../firebase'; 
// Notun: getDoc import korlam, jate aage theke save ache kina check kora jay
import { doc, setDoc, getDoc } from 'firebase/firestore'; 

const RecipeDetails = () => {
  const { id } = useParams(); 
  const [recipeInfo, setRecipeInfo] = useState(null);
  
  // Notun: Save hoyeche kina tar track rakhar state
  const [isSaved, setIsSaved] = useState(false); 

  // 1. API theke recipe er details anar useEffect
  useEffect(() => {
    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
      .then(res => res.json())
      .then(data => setRecipeInfo(data.meals[0]));
  }, [id]);

  // 2. Notun: Database check kora je recipe ta aage thekei save kora ache kina
  useEffect(() => {
    const checkFavorite = async () => {
      const user = auth.currentUser;
      if (user) {
        // Database e oi recipe tar location check korchi
        const docRef = doc(db, 'users', user.uid, 'favorites', id);
        const docSnap = await getDoc(docRef);
        
        // Jodi data thake, tarmane aagei save kora chilo
        if (docSnap.exists()) {
          setIsSaved(true); 
        }
      }
    };
    checkFavorite();
  }, [id]);

  const saveToFavorites = async () => {
    const user = auth.currentUser; 
    
    if (!user) {
      alert("Favorite-e save korte hole aage Login korte hobe!");
      return;
    }

    // Jodi aage thekei saved thake, tahole ar kichu korbo na
    if (isSaved) return;

    try {
      const favoriteRef = doc(db, 'users', user.uid, 'favorites', id);
      await setDoc(favoriteRef, {
        recipeId: id,
        title: recipeInfo.strMeal,
        image: recipeInfo.strMealThumb,
        category: recipeInfo.strCategory
      });
      
      // Save success holei state change kore dicchi
      setIsSaved(true); 
      
    } catch (error) {
      console.error("Save korte kono shomossha hoyeche:", error);
    }
  };

  if (!recipeInfo) {
    return <div className="min-h-screen flex items-center justify-center"><h2 className="text-2xl font-bold text-teal-500 animate-bounce">Details ashtese... ⏳</h2></div>;
  }

  return (
    <div className="max-w-3xl mx-auto px-4 py-10">
      <div className="flex justify-between items-center mb-6">
        <Link to="/" className="inline-flex items-center text-teal-600 hover:text-teal-800 font-bold transition-colors">
          <span className="mr-2">←</span> Back to Home
        </Link>

        {/* Notun: isSaved er upor vitti kore button er rong ar text poriborton */}
        <button 
          onClick={saveToFavorites}
          disabled={isSaved} // Saved hoye gele button ta off (disable) kore dibo
          className={`px-6 py-2 font-bold rounded-full shadow-md transition-all transform ${
            isSaved 
              ? "bg-gray-400 text-white cursor-not-allowed" // Saved thakle ei design
              : "bg-pink-500 hover:bg-pink-600 text-white hover:-translate-y-1" // Save na thakle ei design
          }`}
        >
          {isSaved ? "✔️ Saved" : "❤️ Save to Favorites"}
        </button>
      </div>
      
      <div className="bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
        <img 
          src={recipeInfo.strMealThumb} 
          alt={recipeInfo.strMeal} 
          className="w-full h-80 object-cover" 
        />
        <div className="p-8">
          <h1 className="text-3xl md:text-4xl font-extrabold text-gray-900 mb-4">{recipeInfo.strMeal}</h1>
          
          <div className="flex gap-3 mb-8">
            <span className="px-4 py-1 bg-teal-100 text-teal-800 font-semibold rounded-full text-sm">
              📂 {recipeInfo.strCategory}
            </span>
            <span className="px-4 py-1 bg-orange-100 text-orange-800 font-semibold rounded-full text-sm">
              🌍 {recipeInfo.strArea}
            </span>
          </div>
          
          <h2 className="text-2xl font-bold text-gray-800 mb-4 border-b-2 border-teal-100 pb-2">Cooking Process</h2>
          <p className="text-gray-700 leading-relaxed whitespace-pre-line text-lg">
            {recipeInfo.strInstructions}
          </p>
        </div>
      </div>
    </div>
  );
};

export default RecipeDetails;