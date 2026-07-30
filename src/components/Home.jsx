import { useState } from 'react';
import { Link } from 'react-router-dom';

const Home = ({ searchText, setSearchText, recipes, setRecipes }) => {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

  // Notun: Amader quick category list
  const categories = [
    { name: 'Chicken', icon: '🐔' },
    { name: 'Beef', icon: '🥩' },
    { name: 'Dessert', icon: '🍰' },
    { name: 'Vegetarian', icon: '🥗' },
    { name: 'Seafood', icon: '🍤' }
  ];

  // Ager normal search function
  const findRecipes = () => {
    if (searchText.trim() === "") return;
    setLoading(true);
    setError(false);

    fetch(`https://www.themealdb.com/api/json/v1/1/search.php?s=${searchText}`)
      .then((response) => response.json())
      .then((data) => {
        setLoading(false);
        if (data.meals) {
          setRecipes(data.meals);
        } else {
          setRecipes([]);
          setError(true);
        }
      });
  };

  // Notun: Category button a click korle ei function ta cholbe
  const fetchByCategory = (category) => {
    setSearchText(""); // Search bar clear kore dibo
    setLoading(true);
    setError(false);

    // Ekhane 'filter.php?c=' api bebohar kora hoyeche category-r jonno
    fetch(`https://www.themealdb.com/api/json/v1/1/filter.php?c=${category}`)
      .then((response) => response.json())
      .then((data) => {
        setLoading(false);
        if (data.meals) {
          setRecipes(data.meals);
        } else {
          setRecipes([]);
          setError(true);
        }
      });
  };

  const handleKeyDown = (e) => {
    if (e.key === 'Enter') {
      findRecipes();
    }
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8">
      <div className="text-center mb-10">
        <h1 className="text-4xl md:text-5xl font-extrabold text-teal-600 mb-6 drop-shadow-sm">
          🍔 My Recipe App
        </h1>
        
        <div className="flex flex-col md:flex-row justify-center items-center gap-3">
          <input 
            value={searchText}
            onChange={(e) => setSearchText(e.target.value)}
            onKeyDown={handleKeyDown} 
            placeholder="Khabarer nam likho (jemon: chicken, beef)..." 
            className="w-full md:w-96 px-5 py-3 rounded-full border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-400 shadow-sm text-gray-700"
          />
          <button 
            onClick={findRecipes} 
            className="w-full md:w-auto px-8 py-3 bg-teal-500 hover:bg-teal-600 text-white font-bold rounded-full shadow-md transition duration-300 ease-in-out transform hover:-translate-y-1"
          >
            Search
          </button>
        </div>

        {/* Notun: Quick Category Buttons */}
        <div className="flex flex-wrap justify-center gap-3 mt-8">
          {categories.map((cat) => (
            <button
              key={cat.name}
              onClick={() => fetchByCategory(cat.name)}
              className="px-5 py-2 bg-white border border-teal-200 text-teal-700 font-semibold rounded-full hover:bg-teal-50 hover:border-teal-400 transition-all shadow-sm transform hover:scale-105"
            >
              <span className="mr-2">{cat.icon}</span> {cat.name}
            </button>
          ))}
        </div>
      </div>

      {loading && <h3 className="text-center text-xl font-semibold text-gray-500 animate-pulse">Data ashtese, ektu wait koro... ⏳</h3>}
      {error && <h3 className="text-center text-xl font-bold text-red-500 bg-red-100 py-3 rounded-lg max-w-md mx-auto">Kono recipe pawa jayni! 😢</h3>}

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-8 mt-4">
        {recipes.map((recipe) => (
          <div key={recipe.idMeal} className="bg-white rounded-2xl shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden border border-gray-100 flex flex-col">
            <img 
              src={recipe.strMealThumb} 
              alt={recipe.strMeal} 
              className="w-full h-48 object-cover hover:scale-105 transition-transform duration-500" 
            />
            <div className="p-5 flex flex-col flex-grow">
              <h3 className="text-xl font-bold text-gray-800 mb-4 line-clamp-2">{recipe.strMeal}</h3>
              <div className="mt-auto">
                <Link 
                  to={`/recipe/${recipe.idMeal}`} 
                  className="block text-center px-4 py-2 bg-gray-900 hover:bg-gray-700 text-white font-semibold rounded-lg transition-colors"
                >
                  See Details
                </Link>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Home;