import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import { auth, db } from "../components/firebase";
import {
	GoogleAuthProvider,
	signInWithPopup,
	signInWithEmailAndPassword,
} from "firebase/auth";
import { doc, setDoc, getDoc } from "firebase/firestore";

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
} from "../assets";
import HomeMusic from "../components/HomeMusic";

const Login = () => {
	const navigate = useNavigate();
	const [email, setEmail] = useState("");
	const [password, setPassword] = useState("");
	const [showPassword, setShowPassword] = useState(false);
	const [loading, setLoading] = useState(false);
	const [nickname, setNickname] = useState("");
	const [needNickname, setNeedNickname] = useState(false);
	const [currentUser, setCurrentUser] = useState(null);

	const getUserData = async (uid) => {
		const userRef = doc(db, "users", uid);
		const userSnap = await getDoc(userRef);
		return userSnap.data();
	};

	const handleLogin = async () => {
		try {
			setLoading(true);
			const userCredential = await signInWithEmailAndPassword(auth, email, password);
			const user = userCredential.user;
			const userData = await getUserData(user.uid);
			localStorage.setItem("userEmail", email);
			localStorage.setItem("nickname", userData.nickname);
			navigate("/Bermain");
		} catch (error) {
			alert("Login gagal: " + error.message);
		} finally {
			setLoading(false);
		}
	};

	const handleGoogleLogin = async () => {
		const provider = new GoogleAuthProvider();
		try {
			setLoading(true);
			const result = await signInWithPopup(auth, provider);
			const user = result.user;
			setCurrentUser(user);

			const userData = await getUserData(user.uid);
			localStorage.setItem("userEmail", user.email);
			
			if (userData) {
				navigate("/Bermain");
				localStorage.setItem("nickname", userData.nickname || "");
			} else {
				setEmail(user.email || "");
				setNickname("");
				setNeedNickname(true);
			}
		} catch (error) {
			alert("Login dengan Google gagal: " + error.message);
		} finally {
			setLoading(false);
		}
	};

	const saveUserToFirestore = async (user, nicknameToSave) => {
		if (!user) return;
		const userRef = doc(db, "users", user.uid);
		await setDoc(userRef, {
			uid: user.uid, email: user.email, nickname: nicknameToSave || user.displayName || "User", createdAt: new Date(),
		});
	};

	const handleSubmitNickname = async () => {
		if (!nickname.trim()) {
			alert("Nickname tidak boleh kosong");
			return;
		}
		try {
			setLoading(true);
			await saveUserToFirestore(currentUser, nickname.trim());
			localStorage.setItem("userEmail", currentUser.email);
			setNeedNickname(false);
			navigate("/Bermain");
		} catch (error) {
			alert("Gagal simpan data user: " + error.message);
		} finally {
			setLoading(false);
		}
	};

	if (needNickname) {
		return (
			<div className="app-container2 relative flex justify-center items-center min-h-screen bg-gray-100">
				<div className="absolute top-2 left-8 z-30">
					<img src={back} alt="back" onClick={() => navigate("/")}
						className="cursor-pointer w-30 h-30 transition-transform duration-200 hover:scale-110 hover:brightness-110"
					/>
				</div>
				<div className="relative">
					<img src={rectangle} alt="rectangle"
						className="w-[280px] sm:w-[320px] md:w-[400px] h-auto"
					/>
					<div className="absolute top-0 left-0 w-full h-full flex flex-col items-center px-4 sm:px-6 py-4">
						<h2 className="text-lg sm:text-xl md:text-2xl font-bold mt-8 mb-6 text-white">Isi Nickname</h2>
						<div className="relative mb-6 w-full">
							<img src={panjang} alt="input" className="w-full" />
							<input
								type="text" placeholder="Nickname" value={nickname}
								onChange={(e) => setNickname(e.target.value)} disabled={loading}
								className="absolute top-1 left-4 bg-transparent outline-none w-[80%] text-xs sm:text-sm md:text-base text-white placeholder-white"
							/>
						</div>

						<div
							className={`relative mb-4 cursor-pointer ${!nickname.trim() || loading ? "opacity-50 pointer-events-none cursor-not-allowed" : ""}`}
							onClick={() => {
								if (!nickname.trim() || loading) return;
								handleSubmitNickname();
							}}
						>
							<img src={tombollogin} alt="submit nickname" className="w-28 sm:w-36 md:w-40"/>
							<span className="absolute inset-0 flex items-center justify-center text-white font-bold text-xs sm:text-sm md:text-base">Submit</span>
						</div>
					</div>
				</div>
			</div>
		);
	}

	return (
		<div className="app-container2 relative flex justify-center items-center min-h-screen bg-gray-100">
			<div className="absolute top-2 left-8 z-30">
				<img src={back} alt="back" onClick={() => navigate("/")}
					className="cursor-pointer w-20 h-20 md:w-30 md:h-30 transition-transform duration-200 hover:scale-110 hover:brightness-110"
				/>
			</div>
			<div className="relative">
				<img src={rectangle} alt="rectangle" className="w-[320px] sm:w-[320px] md:w-[400px] h-auto" />
				<div className="absolute top-0 left-0 w-full h-full flex flex-col items-center px-4 sm:px-6 py-4">
					<div className="absolute top-2 right-3 w-8 sm:w-10 h-8 sm:h-10 cursor-pointer" onClick={() => navigate("/")}>
						<img src={xx} alt="close" className="w-full h-full" />
						<span className="absolute top-0 left-0 w-full h-full flex items-center justify-center text-white font-bold text-base sm:text-xl">X</span>
					</div>
					<h2 className="text-lg sm:text-xl md:text-2xl font-bold mt-8 mb-6 text-white">Login</h2>
					<div className="relative mb-4 w-full">
						<img src={panjang} alt="input" className="w-full" />
						<input
							type="email" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} disabled={loading}
							className="absolute top-1 left-4 bg-transparent outline-none w-[80%] text-xs sm:text-sm md:text-base text-white placeholder-white"
						/>
						<img
							src={surat} alt="icon email"
							className="absolute top-1 right-4 w-4 sm:w-5 h-4 sm:h-5"
						/>
					</div>

					<div className="relative mb-6 w-full">
						<img src={panjang} alt="input" className="w-full" />
						<input
							type={showPassword ? "text" : "password"} placeholder="Password" value={password}
							onChange={(e) => setPassword(e.target.value)} disabled={loading}
							className="absolute top-1 left-4 bg-transparent outline-none w-[80%] text-xs sm:text-sm md:text-base text-white placeholder-white"
						/>
						<img
							src={showPassword ? terbuka : gembok} alt="toggle password" onClick={() => setShowPassword(!showPassword)}
							className="absolute top-1 right-4 w-4 sm:w-5 h-4 sm:h-5 cursor-pointer"
						/>
					</div>

					<div
						className={`relative mb-4 cursor-pointer ${!email.trim() || !password.trim() || loading ? "opacity-50 pointer-events-none cursor-not-allowed" : ""}`}
						onClick={() => {
							if (!email.trim() || !password.trim() || loading) return;
							handleLogin();
						}}
					>
						<img src={tombollogin} alt="login button" className="w-28 sm:w-36 md:w-40"/>
						<span className="absolute inset-0 flex items-center justify-center text-white font-bold text-xs sm:text-sm md:text-base">Login</span>
					</div>

					<div
						className={`flex items-center justify-center bg-white border border-gray-300 rounded-full py-1 sm:py-2 px-3 sm:px-4 w-[70%] cursor-pointer hover:bg-gray-100 mb-4 ${
							loading ? "opacity-50 pointer-events-none" : ""
						}`}
						onClick={handleGoogleLogin}
					>
						<img src={google} alt="Google" className="w-5 sm:w-7 h-5 sm:h-7 mr-2"/>
						<span className="text-xs sm:text-sm text-black font-semibold">Login with Google</span>
					</div>

					<p className="text-xs sm:text-sm text-white">Belum punya akun?{" "}
						<span className="text-blue-500 cursor-pointer" onClick={() => navigate("/Register")}>Daftar sekarang.</span>
					</p>
				</div>
			</div>
		</div>
	);
};

export default Login;
