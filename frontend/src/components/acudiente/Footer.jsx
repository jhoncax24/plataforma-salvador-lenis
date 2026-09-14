import React from 'react';

const Footer = () => {
  return (
    <footer className="diagonal-footer w-full relative z-10 grid grid-cols-1 md:grid-cols-3 items-center px-4 sm:px-6 lg:px-12 py-8 pb-16 sm:pb-8 md:pb-12 shadow-inner gap-4 md:gap-6 text-white">
      <div className="flex flex-col items-center md:items-start text-center md:text-left gap-2 z-10 md:pl-4">
        <p className="font-bold text-base md:text-lg">CESL Académico</p>
      </div>

      <div className="flex justify-center items-center z-10">
        <img
          src="/logo.svg"
          alt="Logo Institucional"
          loading="lazy"
          className="w-14 md:w-20 object-contain drop-shadow-md hover:scale-105 transition-transform"
        />
      </div>

      <div className="flex flex-col items-center md:items-end text-center md:text-right space-y-1 z-10 break-words md:pr-4">
        <p className="font-bold text-base md:text-lg">Centro Educativo Salvador Lenis</p>
        <p className="text-sm md:text-base">Dirección: Avenida 9 # 8 - 353, Rozo Centro</p>
        <p className="text-sm md:text-base">Rozo, Valle del Cauca</p>
      </div>

      <div className="flex flex-wrap justify-center md:justify-start items-center gap-x-3 gap-y-1 text-xs sm:text-sm md:text-base text-center md:text-left z-10 md:col-start-1 md:row-start-2 md:pl-4">
        <span>Desarrolladores: Jhon, Brayan, Jefry</span>
        <span aria-hidden="true">|</span>
        <span>© 2026</span>
      </div>
    </footer>
  );
};

export default Footer;