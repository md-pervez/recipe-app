import { useState } from "react";
import { useNavigate } from "react-router-dom";
// Firebase er tools 
import { createUserWithEmailAndPassword, signInWithEmailAndPassword } from 'firebase/auth';
import { auth } from './firebase'; // Amader banano firebase.js theke auth niye ashlam


const Login = () => {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState ("");
    const [isLogin, setIsLogin] = useState (true);
    const [error, setError] = useState("");

    const handleSubmit = (e) => {
        e.preventDefault(); //Page jate reload na hoy
        setError(""); // Purano error muche felchi

        if (isLogin) {
            //Login korar logic
            signInWithEmailAndPassword(auth, email, password)
             .then((userCredential)=> {
                console.log("Login Success", userCredential.user);
                alert("Login SuccessFull");

             })
             .catch((err) =>{
                setError(err.message);

             });

        }else{
            //signup korar logic
            createUserWithEmailAndPassword(auth, email, password)
             .then((userCredential)=>{
                console.log("Signup Success", userCredential.user);
                alert("New account Creat SuccessFully");

             })
             .catch((err)=>{
                setError(err.message);
             });
        }
    };

    return (
    <div style={{ maxWidth: '400px', margin: '50px auto', textAlign: 'center', fontFamily: 'sans-serif' }}>
      <h2>{isLogin ? "Login Koro" : "Notun Account Kholo"}</h2>
      
      {/* Form submit hole handleSubmit cholbe */}
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '15px' }}>
        <input 
          type="email" 
          placeholder="Tomar Email" 
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
          style={{ padding: '10px', borderRadius: '5px', border: '1px solid gray' }}
        />
        <input 
          type="password" 
          placeholder="Password (ontoto 6 character)" 
          value={password}
          onChange={(e) => setPassword(e.target.value)}
          required
          style={{ padding: '10px', borderRadius: '5px', border: '1px solid gray' }}
        />
        <button type="submit" style={{ padding: '10px', backgroundColor: '#0984e3', color: 'white', border: 'none', borderRadius: '5px', cursor: 'pointer' }}>
          {isLogin ? "Login" : "Sign Up"}
        </button>
      </form>

      {/* Error dekhano */}
      {error && <p style={{ color: 'red', marginTop: '10px' }}>{error}</p>}

      {/* Login theke Signup e jaoyar button */}
      <p style={{ marginTop: '20px' }}>
        {isLogin ? "Account nei?" : "Ager thekei account ache?"} 
        <span 
          onClick={() => setIsLogin(!isLogin)} 
          style={{ color: 'blue', cursor: 'pointer', marginLeft: '5px', textDecoration: 'underline' }}>
          {isLogin ? "Ekhane Signup koro" : "Ekhane Login koro"}
        </span>
      </p>
    </div>
  );

};

export default Login;