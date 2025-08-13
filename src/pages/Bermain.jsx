import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  orang,
  playbutton,
  papandata,
  buttonijo,
  panjang,
  lihatperingkat,
  pengaturan,
  logout,
  suara,
  hening,
  papan,
  puzzle,
} from "../assets";
import { auth, db } from "../components/firebase";
import { onAuthStateChanged } from "firebase/auth";
import { doc, getDoc, setDoc } from "firebase/firestore";
import HomeMusic from "../components/HomeMusic";

// Icon pena hitam SVG sebagai komponen React
const EditIcon = () => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    width="20"
    height="20"
    viewBox="0 0 24 24"
    fill="none"
    stroke="black"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
    className="inline-block"
  >
    <path d="M12 20h9" />
    <path d="M16.5 3.5a2.121 2.121 0 0 1 3 3L7 19l-4 1 1-4 12.5-12.5z" />
  </svg>
);

const Bermain = () => {
  const navigate = useNavigate();
  const [showOverlay, setShowOverlay] = useState(false);
  const [nickname, setNickname] = useState("");
  const [email, setEmail] = useState("");
  const [isOpen, setIsOpen] = useState(false);
  const [isMuted, setIsMuted] = useState(() => {
    const stored = localStorage.getItem("isMuted");
    return stored ? JSON.parse(stored) : false;
  });

  const toggleOpen = () => setIsOpen(!isOpen);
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

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, async (user) => {
      if (user) {
        setEmail(user.email || "");
        const userRef = doc(db, "users", user.uid);
        const docSnap = await getDoc(userRef);
        if (docSnap.exists()) {
          setNickname(docSnap.data().nickname || "");
        } else {
          const defaultNickname = user.displayName || "";
          await setDoc(userRef, {
            nickname: defaultNickname,
            email: user.email,
            createdAt: new Date(),
          });
          setNickname(defaultNickname);
        }
      } else {
        navigate("/Belumlogin");
      }
    });
    return () => unsubscribe();
  }, [navigate]);

  const toggleOverlay = () => setShowOverlay(!showOverlay);

  const handleSave = async () => {
    if (!auth.currentUser) return alert("User belum login");
    try {
      await setDoc(
        doc(db, "users", auth.currentUser.uid),
        { nickname: nickname, updatedAt: new Date() },
        { merge: true }
      );
      localStorage.setItem("nickname", nickname);
      alert("Nickname berhasil disimpan");
      setShowOverlay(false);
    } catch (error) {
      console.error("Gagal simpan nickname:", error);
      alert("Gagal menyimpan nickname");
    }
  };

  useEffect(() => {
    const preventZoom = (e) => {
      if (e.touches.length > 1) e.preventDefault();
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

  return (
    <div className="app-container relative min-h-screen bg-white flex flex-col items-center justify-center px-4">
      <img src={puzzle} alt="Puzzle" draggable={false}
        className="absolute top-[100px] xl:top-[1px] xl:right-48 w-80 md:w-160 lg:w-186"
      />

      <div className="flex justify-center items-center h-screen">
        <div className="flex flex-col gap-1 items-center justify-center xl:ml-80 mt-40">
          <img src={playbutton} alt="play button" onClick={() => navigate("/Ingame")}
            className="cursor-pointer transition-transform duration-200 hover:scale-110 hover:brightness-110 h-26 w-26"
          />
        </div>
      </div>

      <div className="fixed top-7 left-8 md:left-12 z-51">
        <img src={orang} alt="button orang" onClick={toggleOverlay}
          className="cursor-pointer w-14 h-13 md:w-19 md:h-18 transition-transform duration-200 hover:scale-110 hover:brightness-110"
        />
      </div>
      <div className="fixed top-6 left-26 md:left-40 z-50">
        <img src={lihatperingkat} alt="button lihat peringkat" onClick={() => navigate("/Peringkat")}
          className="cursor-pointer w-20 h-14 md:w-26 md:h-20 transition-transform duration-200 hover:scale-110 hover:brightness-110"
        />
      </div>
      <div className="fixed top-5 right-5 md:right-10 z-41 flex items-center space-x-3 md:space-x-5">
        <img src={pengaturan} alt="Pengaturan" onClick={toggleOpen}
          className="cursor-pointer w-16 h-16 md:w-24 md:h-24 transition-transform duration-200 hover:scale-110 hover:brightness-110"
        />
        <img src={logout} alt="Logout" onClick={handleLogout}
          className="cursor-pointer w-16 h-16 md:w-22 md:h-22 transition-transform duration-200 hover:scale-110 hover:brightness-110"
        />
      </div>

      {isOpen && (
        <div className="fixed inset-0 z-40 flex justify-center items-center" style={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }}>
          <div className="relative w-72 md:w-96 h-auto">
            <img src={papan} alt="Papan Pengaturan" className="w-full h-auto mx-auto" />
            <img
              src={isMuted ? hening : suara} alt={isMuted ? "Hening" : "Suara"} onClick={toggleSound}
              className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2
																			 w-24 h-24 md:w-38 md:h-38 cursor-pointer transition-transform duration-200 hover:scale-110 hover:brightness-110"
            />
          </div>
        </div>
      )}

      {showOverlay && (
        <div className="fixed inset-0 z-50 flex justify-center items-center" style={{ backgroundColor: "rgba(0, 0, 0, 0.5)" }}>
          <div className="relative w-[500px] h-auto">
            <img src={papandata} alt="papan data" className="w-full h-auto" />

            <div className="absolute top-[45%] left-[50%] transform -translate-x-1/2 w-[320px]">
              <label className="block text-black font-bold mb-1">Nickname</label>
              <div
                className="w-full h-[40px] flex items-center px-4 rounded relative"
                style={{
                  backgroundImage: `url(${panjang})`,
                  backgroundSize: "cover",
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "center",
                }}
              >
                <input type="text" placeholder="Nickname" value={nickname} onChange={(e) => setNickname(e.target.value)}
                  className="w-full bg-transparent outline-none placeholder-black text-black font-semibold pr-8"
                />
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                  <EditIcon />
                </div>
              </div>
            </div>

            <div className="absolute top-[60%] left-[50%] transform -translate-x-1/2 w-[320px]">
              <label className="block text-black font-bold mb-1">Email</label>
              <div
                className="w-full h-[40px] flex items-center px-4 rounded"
                style={{
                  backgroundImage: `url(${panjang})`,
                  backgroundSize: "cover",
                  backgroundRepeat: "no-repeat",
                  backgroundPosition: "center",
                }}
              >
                <input type="email" placeholder="Email" value={email} readOnly
                  className="w-full bg-transparent outline-none placeholder-black text-black font-semibold"
                />
              </div>
            </div>

            <div onClick={handleSave} className="absolute bottom-[20px] left-1/2 transform -translate-x-1/2 cursor-pointer">
              <img src={buttonijo} alt="button simpan" className="w-[150px]" />
              <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 text-white font-bold text-xl pointer-events-none">
                SIMPAN
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Bermain;
