import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import { back, buttonkertas, papanperingkat, medaliemas, medaliperak, medaliperunggu, pengaturan, logout, suara, hening, papan } from "../assets";
import { collection, query, orderBy, limit, getDocs } from "firebase/firestore";
import { db } from "../components/firebase";
import HomeMusic from "../components/HomeMusic";

const Peringkat = () => {
	const navigate = useNavigate();
	const [selectedLevel, setSelectedLevel] = useState(null);
	const [leaderboardData, setLeaderboardData] = useState([]);
	const [showModal, setShowModal] = useState(false);
	const [isOpen, setIsOpen] = useState(false);
	const [isMuted, setIsMuted] = useState(() => {
		const stored = localStorage.getItem("isMuted");
		return stored ? JSON.parse(stored) : false;
	});

	const toggleOverlay = () => setIsOpen(!isOpen);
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

	const handleLogout = () => {
		localStorage.removeItem("userEmail");
		localStorage.removeItem("nickname");
		localStorage.removeItem("isMuted");
		localStorage.removeItem("hasVisited");
		navigate("/Login");
	};

	const allLevels = [
		{ label: "3×3", id: 1 },
		{ label: "4×4", id: 2 },
		{ label: "5×5", id: 3 },
		{ label: "6×6", id: 4 },
		{ label: "7×7", id: 5 },
		{ label: "8×8", id: 6 },
	];

	const handleLevelClick = async (levelId) => {
		setSelectedLevel(levelId);
		await getTopResults(levelId);
		setShowModal(true);
	};

	const getTopResults = async (levelId) => {
		try {
			const colRef = collection(db, `level${levelId}_results`);
			const querySnapshot = await getDocs(colRef);
			const allResults = querySnapshot.docs.map((doc) => ({id: doc.id, ...doc.data()}));

			// Sort manual: waktu naik, lalu createdAt naik jika waktu sama
			const sorted = allResults.sort((a, b) => {
				if (a.waktu !== b.waktu) return a.waktu - b.waktu;
				return a.createdAt?.seconds - b.createdAt?.seconds;
			});

			const top3 = sorted.slice(0, 3); // ambil 3 teratas
			setLeaderboardData(top3);
		} catch (error) {
			console.error("Gagal mengambil data papan peringkat:", error);
		}
	};

	const medalIcons = [medaliemas, medaliperak, medaliperunggu];
	const formatTime = (totalSeconds) => {
		const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
		const secs = String(totalSeconds % 60).padStart(2, "0");
		return `${minutes}:${secs}`;
	};

	return (
		<div>
			<div className="app-container2 relative min-h-screen flex justify-center items-center">
				<div className="absolute top-2 left-4 z-60">
					<img src={back} alt="back"
						onClick={() => {
							if (showModal) {
								setShowModal(false);
							} else {
								navigate(-1);
							}
						}}
						className="cursor-pointer w-20 h-20 md:w-30 md:h-30 transition-transform duration-200 hover:scale-110 hover:brightness-110"
					/>
				</div>

				<div className="fixed top-5 right-5 md:right-10 z-41 flex items-center space-x-3 md:space-x-5">
					<img src={pengaturan} alt="Pengaturan" onClick={toggleOverlay}
						className="cursor-pointer w-16 h-16 md:w-24 md:h-24 transition-transform duration-200 hover:scale-110 hover:brightness-110"
					/>
					<img src={logout} alt="Logout" onClick={handleLogout}
						className="cursor-pointer w-16 h-16 md:w-22 md:h-22 transition-transform duration-200 hover:scale-110 hover:brightness-110"
					/>
				</div>

				{isOpen && (
					<div
						className="fixed inset-0 z-40 flex justify-center items-center"
						style={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }}
					>
						<div className="relative w-72 md:w-96 h-auto">
							<img src={papan} alt="Papan Pengaturan" className="w-full h-auto mx-auto" />
							<img src={isMuted ? hening : suara} alt={isMuted ? "Hening" : "Suara"}onClick={toggleSound}
								className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2
                                 w-24 h-24 md:w-38 md:h-38 cursor-pointer transition-transform duration-200 hover:scale-110 hover:brightness-110"
							/>
						</div>
					</div>
				)}

				<div className="absolute top-40 xl:top-20 flex justify-center w-full">
					<div className="relative flex justify-center items-center">
						<img src={buttonkertas} alt="level-button" className="w-50" />
						<span className="absolute text-black font-bold text-lg">
							PERINGKAT
						</span>
					</div>
				</div>

				<div className="grid grid-cols-2 gap-x-20 md:gap-x-50 xl:gap-x-110 gap-y-6 mt-32">
					<div className="flex flex-col gap-28">
						{[0, 2, 4].map((i) => (
							<div key={i} className="relative flex justify-center items-center" >
								<img src={buttonkertas} alt={`button-${allLevels[i].label}`} onClick={() => handleLevelClick(allLevels[i].id)}
									className="w-50 cursor-pointer transition-transform duration-300 ease-in-out hover:scale-110 hover:drop-shadow-md"
								/>
								<span className="absolute text-black font-bold text-lg">{allLevels[i].label}</span>
							</div>
						))}
					</div>

					<div className="flex flex-col gap-28">
						{[1, 3, 5].map((i) => (
							<div key={i} className="relative flex justify-center items-center"
							>
								<img src={buttonkertas} alt={`button-${allLevels[i].label}`} onClick={() => handleLevelClick(allLevels[i].id)}
									className="w-50 cursor-pointer transition-transform duration-300 ease-in-out hover:scale-110 hover:drop-shadow-md"
								/>
								<span className="absolute text-black font-bold text-lg">{allLevels[i].label}</span>
							</div>
						))}
					</div>
				</div>

				{showModal && (
					<div
						className="fixed inset-0 z-50 flex justify-center items-center"
						style={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }}
					>
						<div className="relative" onClick={(e) => e.stopPropagation()}>
							<img src={papanperingkat} alt="papan" className="w-[360px]" />
							<div className="absolute inset-0 px-6 py-8 flex flex-col justify-center">
								<h2 className="text-center text-xl font-extrabold text-[#3C1E00]">PAPAN PERINGKAT</h2>
								<h3 className="text-center text-md font-bold text-[#3C1E00] mb-4">Level {selectedLevel} - WAKTU TERCEPAT</h3>
								<hr className="border-t-2 border-white mb-4" />

								{leaderboardData.length === 0 ? (
									<p className="text-center text-[#3C1E00] font-medium">Belum ada data</p>
								) : (
									leaderboardData.map(({ nickname, waktu }, index) => (
										<div
											key={index}
											className="flex items-center justify-between mb-3 px-2"
										>
											<div className="flex items-center gap-2">
												<img src={medalIcons[index]} alt={`medal-${index + 1}`} className="w-8 h-8"/>
												<span className="text-[#3C1E00] font-bold text-lg">{nickname}</span>
											</div>
											<span className="text-[#3C1E00] font-bold text-lg">{formatTime(waktu)}</span>
										</div>
									))
								)}
							</div>
						</div>
					</div>
				)}
			</div>
		</div>
	);
};

export default Peringkat;
