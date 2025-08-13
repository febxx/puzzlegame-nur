import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { back, buttonkertas, lihatperingkat, gembok } from "../assets";
import { db } from "../components/firebase";
import { query, collection, getDocs, where } from "firebase/firestore";

const Ingame = () => {
	const navigate = useNavigate();
	const [userLevel, setUserLevel] = useState(1);

  useEffect(() => {
		const preventZoom = (e) => {
			if (e.touches && e.touches.length > 1) e.preventDefault();
		};

		let lastTouchEnd = 0;
		const preventDoubleTapZoom = (e) => {
			const now = Date.now();
			if (now - lastTouchEnd <= 300) e.preventDefault();
			lastTouchEnd = now;
		};

		const preventWheelZoom = (e) => {
			if (e.ctrlKey) e.preventDefault();
		};

		const preventKeyboardZoom = (e) => {
			if (
				(e.ctrlKey || e.metaKey) &&
				(e.key === "+" || e.key === "-" || e.key === "=")
			) {
				e.preventDefault();
			}
		};

		document.addEventListener("touchstart", preventZoom, { passive: false });
		document.addEventListener("touchend", preventDoubleTapZoom);
		window.addEventListener("wheel", preventWheelZoom, { passive: false });
		window.addEventListener("keydown", preventKeyboardZoom);

		return () => {
			document.removeEventListener("touchstart", preventZoom);
			document.removeEventListener("touchend", preventDoubleTapZoom);
			window.removeEventListener("wheel", preventWheelZoom);
			window.removeEventListener("keydown", preventKeyboardZoom);
		};
	}, []);

	const allLevels = [
    { label: '3×3', levelPage: '/Level1', levelNumber: 1 },
    { label: '4×4', levelPage: '/Level2', levelNumber: 2 },
    { label: '5×5', levelPage: '/Level3', levelNumber: 3 },
    { label: '6×6', levelPage: '/Level4', levelNumber: 4 },
    { label: '7×7', levelPage: '/Level5', levelNumber: 5 },
    { label: '8×8', levelPage: '/Level6', levelNumber: 6 },
  ];

	useEffect(() => {
		const fetchUserData = async () => {
			const userEmail = localStorage.getItem("userEmail");
			if (!userEmail) return;

			const q = query(collection(db, "users"), where("email", "==", userEmail));
			const querySnapshot = await getDocs(q);

			if (!querySnapshot.empty) {
				const data = querySnapshot.docs[0].data();
				setUserLevel(data.level || 1); // fallback ke level 1 jika belum ada
			}
		};

		fetchUserData();
	}, []);

	return (
		<div>
			<div className="app-container2 relative min-h-screen flex justify-center items-center">
				<div className="absolute top-3 left-4 md:left-8 z-30">
					<img src={back} alt="back" onClick={() => navigate("/Bermain")}
						className="cursor-pointer w-20 h-20 md:w-30 md:h-30 transition-transform duration-200 hover:scale-110 hover:brightness-110"
					/>
				</div>
				<div className="fixed top-6 left-26 md:left-40 z-50">
					<img src={lihatperingkat} alt="button lihat peringkat" onClick={() => navigate("/Peringkat")}
						className="cursor-pointer w-20 h-14 md:w-26 md:h-20 transition-transform duration-200 hover:scale-110 hover:brightness-110"
					/>
				</div>

				<div className="absolute top-26 flex justify-center w-full">
					<div className="relative flex justify-center items-center">
						<img src={buttonkertas} alt="level-button" className="w-50" />
						<span className="absolute text-black font-bold text-lg">LEVEL</span>
					</div>
				</div>

				<div className="grid grid-cols-2 gap-x-20 md:gap-x-50 xl:gap-x-110 gap-y-6 mt-32 mx-8">
					{/* Kiri: 3x3, 5x5, 7x7 */}
					<div className="flex flex-col gap-28">
						{[0, 2, 4].map((i) => (
							<div key={i} className="relative flex justify-center items-center">
								<div
									onClick={() => {
										if (userLevel >= allLevels[i].levelNumber) {
											navigate(allLevels[i].levelPage);
										}
									}}
									className="relative w-50 cursor-pointer transition-transform duration-300 ease-in-out hover:scale-110 hover:drop-shadow-md"
								>
									<img src={buttonkertas} alt={`button-${allLevels[i].label}`}
										className={`w-50 ${userLevel < allLevels[i].levelNumber ? 'opacity-50' : ''}`}
									/>
								</div>

								<div className="absolute flex items-center gap-2 text-black font-bold text-lg">
                  <span>{allLevels[i].label}</span>
                  {userLevel < allLevels[i].levelNumber && (
                    <img src={gembok} alt="locked" className="w-5 h-5" />
                  )}
                </div>

							</div>
						))}
					</div>

					{/* Kanan: 4x4, 6x6, 8x8 */}
					<div className="flex flex-col gap-28">
						{[1, 3, 5].map((i) => (
							<div key={i} className="relative flex justify-center items-center">
								<div
									onClick={() => {
										if (userLevel >= allLevels[i].levelNumber) {
											navigate(allLevels[i].levelPage);
										}
									}}
									className="relative w-50 cursor-pointer transition-transform duration-300 ease-in-out hover:scale-110 hover:drop-shadow-md"
								>
									<img src={buttonkertas} alt={`button-${allLevels[i].label}`}
										className={`w-50 ${userLevel < allLevels[i].levelNumber ? 'opacity-50' : ''}`}
									/>
								</div>

								<div className="absolute flex items-center gap-2 text-black font-bold text-lg">
                  <span>{allLevels[i].label}</span>
                  {userLevel < allLevels[i].levelNumber && (
                    <img src={gembok} alt="locked" className="w-5 h-5" />
                  )}
                </div>
							</div>
						))}
					</div>
				</div>
			</div>
		</div>
	);
};

export default Ingame;
