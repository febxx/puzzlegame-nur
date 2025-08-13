import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  back,
  rectangle,
  panjang,
  surat,
  gembok,
  terbuka,
  google,
  xx,
  tombollogin,
  icon,
} from "../assets";

import {
  createUserWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";

import { getFirestore, doc, setDoc } from "firebase/firestore";
import { auth } from "../components/firebase";
import HomeMusic from "../components/HomeMusic";

const db = getFirestore();

const Register = () => {
  const navigate = useNavigate();
  const [nickname, setNickname] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [isGoogleLoggedIn, setIsGoogleLoggedIn] = useState(false);

  const handleRegister = async () => {
    if (!nickname.trim()) {
      alert("Nickname tidak boleh kosong!");
      return;
    }
    try {
      if (isGoogleLoggedIn) {
        const user = auth.currentUser;
        if (user) {
          await setDoc(doc(db, "users", user.uid), { 
            email: user.email, 
            nickname: nickname, 
            createdAt: new Date() 
          });
          localStorage.setItem("userEmail", user.email);
          localStorage.setItem("nickname", nickname);
          navigate("/Bermain");
        }
      } else {
        const userCredential = await createUserWithEmailAndPassword(
          auth, 
          email, 
          password
        );
        const user = userCredential.user;

        await setDoc(doc(db, "users", user.uid), { 
          email: user.email, 
          nickname: nickname, 
          createdAt: new Date() 
        });

        localStorage.setItem("userEmail", email);
        localStorage.setItem("nickname", nickname);
        navigate("/Bermain");
      }
    } catch (error) {
      alert("Registrasi gagal: " + error.message);
    }
  };

  const handleGoogleSignUp = async () => {
    const provider = new GoogleAuthProvider();
    try {
      const result = await signInWithPopup(auth, provider);
      const user = result.user;
      setEmail(user.email || "");
      setNickname(user.displayName || "");
      setIsGoogleLoggedIn(true);
    } catch (error) {
      alert("Google Sign Up gagal: " + error.message);
    }
  };

  return (
    <div className="app-container2 relative flex justify-center items-center min-h-screen bg-gray-100">
      <div className="absolute top-2 left-8 z-30">
        <img src={back} alt="back" onClick={() => navigate("/Login")}
          className="cursor-pointer w-20 h-20 md:w-30 md:h-30 transition-transform duration-200 hover:scale-110 hover:brightness-110"
        />
      </div>

      <div className="relative h-auto">
        <img src={rectangle} alt="rectangle" className="w-[320px] sm:w-[320px] md:w-[400px] md:h-auto h-[400px]" />

        <div className="absolute top-0 left-0 w-full h-full flex flex-col items-center px-4 sm:px-6 py-4">
          <div className="absolute top-2 right-3 w-10 h-10 cursor-pointer" onClick={() => navigate("/Login")}>
            <img src={xx} alt="close" className="w-full h-full" />
            <span className="absolute top-0 left-0 w-full h-full flex items-center justify-center text-white font-bold text-base sm:text-xl">X</span>
          </div>

          <h2 className="text-2xl font-bold mt-8 mb-6 text-white">Register</h2>

          <div className="relative mb-4 w-full">
            <img src={panjang} alt="input" className="w-full" />
            <input type="text" placeholder="Nickname" value={nickname}
              onChange={(e) => setNickname(e.target.value)}
              className="absolute top-1 left-4 bg-transparent outline-none w-[80%] text-sm text-white placeholder-white"
            />
            <img src={icon} alt="icon nickname" className="absolute top-1 right-4 w-5 h-5" />
          </div>

          <div className="relative mb-4 w-full">
            <img src={panjang} alt="input" className="w-full" />
            <input type="email" placeholder="Email" value={email}
              onChange={(e) => setEmail(e.target.value)} disabled={isGoogleLoggedIn}
              className="absolute top-1 left-4 bg-transparent outline-none w-[80%] text-sm text-white placeholder-white"
            />
            <img src={surat} alt="icon email" className="absolute top-1 right-4 w-5 h-5" />
          </div>

          {!isGoogleLoggedIn && (
            <div className="relative mb-6 w-full">
              <img src={panjang} alt="input" className="w-full" />
              <input
                type={showPassword ? "text" : "password"} placeholder="Password" value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="absolute top-1 left-4 bg-transparent outline-none w-[80%] text-sm text-white placeholder-white"
              />
              <img
                src={showPassword ? terbuka : gembok} alt="toggle password"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute top-1 right-4 w-5 h-5 cursor-pointer"
              />
            </div>
          )}

          <div
            className={`relative mb-4 cursor-pointer ${!nickname.trim() ? "opacity-50 cursor-not-allowed" : ""}`}
            onClick={handleRegister}
            disabled={!nickname.trim()}
          >
            <img src={tombollogin} alt="register button" className="w-40" />
            <span className="absolute inset-0 flex items-center justify-center text-white font-bold">Register</span>
          </div>

          {!isGoogleLoggedIn && (
            <div
              className="flex items-center justify-center bg-white border border-gray-300 rounded-full py-2 px-4 w-[70%] cursor-pointer hover:bg-gray-100 mb-4"
              onClick={handleGoogleSignUp}
            >
              <img src={google} alt="Google" className="w-6 h-6 mr-2" />
              <span className="text-sm text-black font-medium">Sign up with Google</span>
            </div>
          )}

          <p className="text-sm text-white">Sudah punya akun?{" "}
            <span className="text-blue-500 cursor-pointer" onClick={() => navigate("/Login")}>Login</span>
          </p>
        </div>
      </div>
    </div>
  );
};

export default Register;
