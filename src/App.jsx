import { useState, useEffect } from 'react';
import { BrowserRouter, Routes, Route, Link } from 'react-router-dom';
import { onAuthStateChanged, signOut } from 'firebase/auth';
import { auth } from './firebase';

import Login from './components/Login';
import Home from './components/Home';
import RecipeDetails from './components/RecipeDetails';
import ProtectedRoute from './components/ProtectedRoute';
import Favorites from './components/Favorites'; 

const App = () => {
  const [user, setUser] = useState(null);
  
  // 1. New: Home er data gulo ekhane (App-e) niye asa
  const [searchText, setSearchText] = useState("");
  const [recipes, setRecipes] = useState([]);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser); 
    });
    return () => unsubscribe();
  }, []);

  const handleLogout = () => {
    signOut(auth).catch((err) => console.log(err));
  };

  return (
    <div className="min-h-screen bg-gray-50 font-sans">
      <BrowserRouter>
        
        <nav className="bg-white shadow-sm px-6 py-4 flex justify-between items-center sticky top-0 z-50">
          <Link to="/" className="text-2xl font-black text-teal-600 tracking-tight">Recipe<span className="text-gray-800">App</span></Link>
          
          <div>
            
{user ? (
  <div className="flex items-center gap-4">
    {/* Notun Favorites Link */}
    <Link to="/favorites" className="font-bold text-pink-500 hover:text-pink-600 transition-colors hidden sm:inline-block">
      ❤️ My Favorites
    </Link>
    
    <span className="hidden sm:inline-block text-sm font-medium text-gray-500">{user.email}</span>
    <button 
      onClick={handleLogout} 
      className="px-4 py-2 bg-red-50 hover:bg-red-100 text-red-600 font-bold rounded-lg transition-colors"
    >
      Logout
    </button>
  </div>
) : (
//....
              <Link 
                to="/login" 
                className="px-5 py-2 bg-teal-500 hover:bg-teal-600 text-white font-bold rounded-lg transition-colors shadow-sm"
              >
                Login / Sign Up 
            
              </Link>
            )}
          </div>
        </nav>

        <Routes>
          {/* 2. New: State gulo Home-er bhetor pathiye dilam */}
          <Route path="/" element={
            <Home 
              searchText={searchText} 
              setSearchText={setSearchText} 
              recipes={recipes} 
              setRecipes={setRecipes} 
            />
          } />
          <Route path="/login" element={<Login />} />
          <Route path="/recipe/:id" element={<ProtectedRoute user={user}><RecipeDetails /></ProtectedRoute>} />
          {/* Notun Route */}
          <Route 
           path="/favorites" 
           element={
          <ProtectedRoute user={user}>
         <Favorites />
         </ProtectedRoute>
  } 
/>
        </Routes>
        
      </BrowserRouter>
    </div>
  );
};

export default App;