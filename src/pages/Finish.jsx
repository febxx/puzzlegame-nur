import React, { useEffect, useRef } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { db } from "../components/firebase";
import {
  collection,
  addDoc,
  serverTimestamp,
  query,
  getDocs,
  where,
  updateDoc,
  doc,
} from "firebase/firestore";

import Level1 from "./Level1";
import Level2 from "./Level2";
import Level3 from "./Level3";
import Level4 from "./Level4";
import Level5 from "./Level5";
import Level6 from "./Level6";

const levelComponents = {
  level1: Level1,
  level2: Level2,
  level3: Level3,
  level4: Level4,
  level5: Level5,
  level6: Level6,
};

const Finish = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const hasSaved = useRef(false);
  const { time = 0, nickname = "Anonim", level = "level1"} = location.state || {};

  useEffect(() => {
    if (!location.state) {
      navigate("/");
      return;
    }

    if (!hasSaved.current) {
      hasSaved.current = true;
      saveResult();
    }
  }, [location, navigate]);

  const saveResult = async () => {
    try {
      await addDoc(collection(db, `${level}_results`), { waktu: time, nickname, createdAt: serverTimestamp()});

      const userEmail = localStorage.getItem("userEmail");
      if (!userEmail) return;

      // Query data user berdasarkan email
      const q = query(collection(db, "users"), where("email", "==", userEmail));
      const querySnapshot = await getDocs(q);

      if (querySnapshot.empty) {
        console.warn("User tidak ditemukan dengan email:", userEmail);
        return;
      }

      const userDoc = querySnapshot.docs[0];
      const userRef = doc(db, "users", userDoc.id);
      const userData = userDoc.data();

      // Hitung level sekarang (misal level1 → 1)
      const currentLevel = parseInt(level.replace("level", ""));
      const nextLevel = currentLevel + 1;

      // Jika level user belum ada, atau nextLevel > level user, update
      if (!userData.level || nextLevel > userData.level) {
        await updateDoc(userRef, { level: nextLevel });
      }
    } catch (error) {
      console.error("Gagal menyimpan data:", error);
    }
  };

  const formatTime = (totalSeconds) => {
    const minutes = String(Math.floor(totalSeconds / 60)).padStart(2, "0");
    const secs = String(totalSeconds % 60).padStart(2, "0");
    return `${minutes}:${secs}`;
  };

  const LevelComponent =
    levelComponents[level] || (() => <div>Level tidak ditemukan</div>);

  return (
    <div className="relative min-h-screen bg-transparent">
      <LevelComponent isStaticBackground staticSeconds={time} />
      <div
        className="absolute inset-0 flex items-center justify-center px-4"
        style={{ backgroundColor: "rgba(0, 0, 0, 0.5)", zIndex: 999 }}
      >
        <div className="w-[300px] rounded-xl overflow-hidden shadow-lg text-center bg-[#F1F1F1]">
          <div className="py-4 border-b border-gray-300 bg-white">
            <h1 className="text-black-900 text-2xl font-extrabold">SELAMAT !</h1>
          </div>
          <div className="py-6 px-4">
            <p className="text-black text-lg font-medium leading-snug">
              Anda menyelesaikan <br /> puzzle selama
            </p>
            <p className="text-black text-2xl font-bold mt-2">{formatTime(time)}</p>
          </div>
          <button
            onClick={() => navigate("/Ingame")} className="w-full bg-[#6A3E22] py-3 text-white text-xl font-bold"
          >
            OKE
          </button>
        </div>
      </div>
    </div>
  );
};

export default Finish;
