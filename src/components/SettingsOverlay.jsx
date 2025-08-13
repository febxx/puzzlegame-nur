import React, { useState, useEffect } from "react";
import { pengaturan, papan, suara, hening, logout } from "../assets";
import { useNavigate, useLocation } from "react-router-dom";

const SettingsOverlay = () => {
	const navigate = useNavigate();
	const location = useLocation();
	const [isOpen, setIsOpen] = useState(false);
	const [isMuted, setIsMuted] = useState(() => {
		const stored = localStorage.getItem("isMuted");
		return stored ? JSON.parse(stored) : false;
	});

	const toggleOverlay = () => setIsOpen(!isOpen);

	const handleLogout = () => {
		localStorage.removeItem("userEmail");
		localStorage.removeItem("nickname");
		localStorage.removeItem("isMuted");
		localStorage.removeItem("hasVisited");
		navigate("/Login");
	};

	const userEmail = localStorage.getItem("userEmail");
	const hiddenRoutes = ["/Level1", "/Level2", "/Level3", "/Level4", "/Level5", "/Level6", "/Finish",];
	const showLogout = userEmail && !hiddenRoutes.includes(location.pathname);
	const hiddenSettings = ["/Bermain", "/Peringkat"];
	const showSettings = !hiddenSettings.includes(location.pathname);

	const toggleSound = () => {
		setIsMuted((prev) => {
			const newMuted = !prev;
			localStorage.setItem("isMuted", JSON.stringify(newMuted));
			const audio = document.querySelector("audio");
			if (audio) {
				audio.volume = newMuted ? 0 : 1;
			}
			return newMuted;
		});
	};

	return (
		<>
			{showSettings && (
				<div className="fixed top-5 right-5 md:right-10 z-41 flex items-center space-x-3 md:space-x-5">
					<img
						src={pengaturan}
						alt="Pengaturan"
						onClick={toggleOverlay}
						className="cursor-pointer w-16 h-16 md:w-24 md:h-24 transition-transform duration-200 hover:scale-110 hover:brightness-110"
					/>
					{showLogout && (
						<img
							src={logout}
							alt="Logout"
							onClick={handleLogout}
							className="cursor-pointer w-16 h-16 md:w-22 md:h-22 transition-transform duration-200 hover:scale-110 hover:brightness-110"
						/>
					)}
				</div>
			)}

			{isOpen && (
				<div
					className="fixed inset-0 z-40 flex justify-center items-center"
					style={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }}
				>
					<div className="relative w-72 md:w-96 h-auto">
						<img
							src={papan}
							alt="Papan Pengaturan"
							className="w-full h-auto mx-auto"
						/>
						<img
							src={isMuted ? hening : suara}
							alt={isMuted ? "Hening" : "Suara"}
							onClick={toggleSound}
							className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2
                         w-24 h-24 md:w-38 md:h-38 cursor-pointer transition-transform duration-200 hover:scale-110 hover:brightness-110"
						/>
					</div>
				</div>
			)}
		</>
	);
};

export default SettingsOverlay;
