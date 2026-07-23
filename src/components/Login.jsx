import { useState } from 'react';
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from '../firebase';
import { useNavigate } from 'react-router-dom'; 

const Login = () => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [isLogin, setIsLogin] = useState(true);
  const [error, setError] = useState("");
  
  const navigate = useNavigate(); 

  const handleSubmit = (e) => {
    e.preventDefault(); 
    setError(""); 

    if (isLogin) {
      signInWithEmailAndPassword(auth, email, password)
        .then(() => navigate("/"))
        .catch((err) => setError("Login failed! Email ba password vul ache."));
    } else {
      createUserWithEmailAndPassword(auth, email, password)
        .then(() => navigate("/"))
        .catch((err) => setError(err.message));
    }
  };

  return (
    <div className="min-h-[80vh] flex items-center justify-center px-4">
      <div className="max-w-md w-full bg-white rounded-2xl shadow-xl border border-gray-100 p-8">
        
        <div className="text-center mb-8">
          <h2 className="text-3xl font-extrabold text-gray-900">
            {isLogin ? "Welcome Back! 👋" : "Notun Account Kholo 🚀"}
          </h2>
          <p className="text-gray-500 mt-2">
            {isLogin ? "Please login First to see  details." : "Free te account khule recipe explore koro."}
          </p>
        </div>
        
        <form onSubmit={handleSubmit} className="space-y-5">
          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Email Address</label>
            <input 
              type="email" 
              placeholder="you@example.com" 
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-gray-700 mb-1">Password</label>
            <input 
              type="password" 
              placeholder="Minimum 6 character" 
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              className="w-full px-4 py-3 rounded-xl border border-gray-300 focus:outline-none focus:ring-2 focus:ring-teal-500 focus:border-transparent transition-all"
            />
          </div>

          {error && (
            <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg font-medium border border-red-100">
              ⚠️ {error}
            </div>
          )}

          <button 
            type="submit" 
            className="w-full bg-teal-600 hover:bg-teal-700 text-white font-bold py-3 rounded-xl shadow-md hover:shadow-lg transition-all duration-300 transform hover:-translate-y-0.5"
          >
            {isLogin ? "Login Koro" : "Sign Up"}
          </button>
        </form>

        <div className="mt-8 text-center">
          <p className="text-gray-600 font-medium">
            {isLogin ? "Account nei? " : "Ager thekei account ache? "} 
            <button 
              onClick={() => {
                setIsLogin(!isLogin);
                setError("");
              }} 
              className="text-teal-600 hover:text-teal-800 font-bold hover:underline transition-colors ml-1"
            >
              {isLogin ? " Signup Please" : " Login Please"}
            </button>
          </p>
        </div>

      </div>
    </div>
  );
};

export default Login;