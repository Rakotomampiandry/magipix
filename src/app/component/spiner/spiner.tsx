import React, { useEffect, useState } from "react";


interface SpinnerProps {
  progress: number; // pourcentage réel (0–100)
}

export function Spiner({ progress }: SpinnerProps) {
  return (
    <div className="flex justify-center items-center w-full h-[20vh] lg:h-[35vh] bg-gray-100 dark:bg-gray-800 rounded-lg relative overflow-hidden">
      {/* Effet pulse sur l’arrière-plan */}
      <div className="absolute inset-0 animate-pulse opacity-20 bg-gradient-to-r from-gray-200 via-gray-300 to-gray-200 dark:from-maintyfond  dark:to-zinc-900"></div>

      {/* Spinner */}
      <div className="relative w-20 h-20 flex justify-center items-center">
        {/* Cercle de fond */}
        <div className="absolute w-[50%] h-[50%] border-2 border-gray-300 dark:border-gray-50 rounded-full"></div>

        {/* Cercle animé */}
        <div className="absolute w-[50%] h-[50%] border-2 border-maintso opacity-60 border-t-transparent rounded-full animate-spin dark:border-gray-950"></div>

        {/* Point lumineux */}
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3 h-3 bg-maintso rounded-full animate-ping dark:bg-slate-100"></div>

        {/* Pourcentage au centre */}
        <span className="absolute text-maintso text-[7px] opacity-50 dark:text-white font-semibold text-lg select-none lg:text-[10px]">
          {progress}%
        </span>
      </div>
    </div>
  );
}