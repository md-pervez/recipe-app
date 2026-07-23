import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link, useParams, Navigate } from 'react-router-dom';
import Login from './Login';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from './firebase';

// ==========================================
// 1. Home Page Component 
// ==========================================
const Home = () => {
  const [searchText, setSearchText] = useState("");
  const [recipes, setRecipes] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);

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

  return (
    <div style={{ textAlign: 'center', backgroundColor: '#b0fcfc', padding: '10px', maxWidth: '800px', margin: '0 auto', borderRadius: '5px' }}>
      <h1> My Recipe App</h1>
      
      <div style={{ marginBottom: '30px' }}>
        <input 
          value={searchText}
          onChange={(e) => setSearchText(e.target.value)}
          placeholder="write your recipe name..." 
          style={{ padding: '10px', width: '300px', borderRadius: '5px', border: '1px solid gray' }}
        />
        <button onClick={findRecipes} style={{ padding: '10px 20px', marginLeft: '10px', backgroundColor: '#ff4757', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
          Search
        </button>
      </div>

      {loading && <h3>Please wait koro... ⏳</h3>}
      {error && <h3 style={{ color: 'red' }}>No recipe Found! 😢</h3>}

      <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(200px, 1fr))', gap: '20px' }}>
        {recipes.map((recipe) => (
          <div key={recipe.idMeal} style={{ border: '1px solid #ccc', borderRadius: '10px', padding: '15px', backgroundColor: 'white' }}>
            <img src={recipe.strMealThumb} alt={recipe.strMeal} style={{ width: '100%', borderRadius: '10px' }} />
            <h3>{recipe.strMeal}</h3>
            
            <Link 
              to={`/recipe/${recipe.idMeal}`} 
              style={{ display: 'inline-block', padding: '8px 15px', backgroundColor: '#2ed573', color: 'white', textDecoration: 'none', borderRadius: '5px' }}>
              See Details 
            </Link>
          </div>
        ))}
      </div>
    </div>
  );
};

// ==========================================
// 2. Details Page Component 
// ==========================================
const RecipeDetails = () => {
  const { id } = useParams(); 
  const [recipeInfo, setRecipeInfo] = useState(null);

  useEffect(() => {
    fetch(`https://www.themealdb.com/api/json/v1/1/lookup.php?i=${id}`)
      .then(res => res.json())
      .then(data => setRecipeInfo(data.meals[0]));
  }, [id]);

  if (!recipeInfo) {
    return <h2 style={{ textAlign: 'center', marginTop: '50px' }}>Details ashtese... ⏳</h2>;
  }

  return (
    <div style={{ maxWidth: '600px', margin: '0 auto', padding: '20px' }}>
      <Link to="/" style={{ color: '#ff4757', textDecoration: 'none', fontWeight: 'bold' }}>
        ← Back to Home
      </Link>
      
      <h1 style={{ marginTop: '20px' }}>{recipeInfo.strMeal}</h1>
      <img src={recipeInfo.strMealThumb} alt={recipeInfo.strMeal} style={{ width: '100%', borderRadius: '10px' }} />
      
      <h3>Category: {recipeInfo.strCategory} | Origin: {recipeInfo.strArea}</h3>
      
      <h2 style={{ color: '#ff4757'}}>Cooking Process:</h2>
      <p style={{ lineHeight: '1.6', color: '#333' }}>{recipeInfo.strInstructions}</p>
    </div>
  );
};

// ==========================================
// 3. Protected Route (Gatekeeper)
// ==========================================
const ProtectedRoute = ({ user, children }) => {
  if (!user) {
    return <Navigate to="/login" replace />; // <--- Ei line ta thik kora hoyeche
  }
  return children;
};

// ==========================================
// 4. Main App (Router)
// ==========================================
const App = () => {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser); 
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = () => {
    signOut(auth).then(() => {
      alert("Tumi Logout hoye gecho!");
    });
  };

  return (
    <div style={{ padding: '20px', fontFamily: 'sans-serif', maxWidth: '800px', margin: '0 auto' }}>
      <BrowserRouter>
        
        {/* Navigation Bar */}
        <nav style={{ display: 'flex', justifyContent: 'flex-end', marginBottom: '20px' }}>
          <Link to="/" style={{ marginRight: '15px', textDecoration: 'none', color: '#333', fontWeight: 'bold' }}>Home</Link>
          
          {user ? (
            <button onClick={handleLogout} style={{ border: 'none', background: 'none', color: 'red', fontWeight: 'bold', cursor: 'pointer' }}>Logout</button>
          ) : (
            <Link to="/login" style={{ textDecoration: 'none', color: '#0984e3', fontWeight: 'bold' }}>Login / Sign Up</Link>
          )}
        </nav>

        {/* Routes */}
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/login" element={<Login />} />
          
          {/* Protected Recipe Route */}
          <Route 
            path="/recipe/:id" 
            element={
              <ProtectedRoute user={user}>
                <RecipeDetails />
              </ProtectedRoute>
            } 
          />
        </Routes>
        
      </BrowserRouter>
    </div>
  );
};

export default App;