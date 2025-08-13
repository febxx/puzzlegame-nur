import React from 'react';
import { useNavigate } from 'react-router-dom';
import { back, rectangle, tombollogin } from '../assets'; // pastikan path benar

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <div className="app-container relative min-h-screen flex flex-col justify-center items-center bg-white text-center p-4">
      {/* Container utama untuk mengatur posisi rectangle + tombol sekaligus */}
      <div className="relative flex flex-col items-center">
        {/* Rectangle + teks 404 */}
        <div className="relative mt-40 ml-100">
          <img src={rectangle} alt="rectangle" className="w-[220px] h-auto" />
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <h1 className="text-5xl font-bold text-red-600">404</h1>
            <p className="text-lg text-white">Maaf, Halaman tidak ditemukan!</p>
          </div>
        </div>

        {/* Tombol Kembali ke Beranda */}
        <div
          className="relative mt-5 ml-100 cursor-pointer"
          onClick={() => navigate('/')}
        >
          <img src={tombollogin} alt="tombol kembali" className="w-40" />
          <span className="absolute inset-0 flex items-center justify-center text-white font-bold">
            Kembali ke Beranda
          </span>
        </div>
      </div>
    </div>
  );
};

export default NotFound;
