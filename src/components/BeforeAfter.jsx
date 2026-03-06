import { MoveHorizontalIcon } from "lucide-react";
import { useState } from "react";

export default function BeforeAfter({ beforeImg, afterImg }) {
  const [sliderPos, setSliderPos] = useState(50);

  return (
    <div className="group relative w-full max-w-5xl aspect-video md:rounded-2xl overflow-hidden shadow-[0_0_50px_-12px_rgba(0,0,0,0.5)] md:border md:border-white/10 bg-slate-900">
      <img
        src={afterImg}
        alt="After"
        loading="eager"
        className="absolute inset-0 w-full h-full object-cover"
      />
      <div
        className="absolute inset-0 w-full h-full bg-cover bg-center"
        style={{
          backgroundImage: `url(${beforeImg})`,
          clipPath: `inset(0 ${100 - sliderPos}% 0 0)`,
        }}
      />
      <div
        className="absolute top-6 left-6 z-20 px-4 py-1.5 rounded-full border border-white/10 bg-black/20 backdrop-blur-md text-[10px] font-bold uppercase tracking-[0.2em] text-white/80 transition-opacity duration-500 pointer-events-none"
        /* Umbral de opacidad */
        style={{ opacity: sliderPos < 15 ? 0 : 1 }}
      >
        Antes
      </div>
      <div
        className="absolute top-6 right-6 z-20 px-4 py-1.5 rounded-full border border-white/10 bg-black/20 backdrop-blur-md text-[10px] font-bold uppercase tracking-[0.2em] text-white/80 transition-opacity duration-500 pointer-events-none"
        /* Umbral de opacidad */
        style={{ opacity: sliderPos > 85 ? 0 : 1 }}
      >
        Después
      </div>

      {/* Actualiza el valor del input y cambia el recorte del clipPath */}
      <input
        type="range"
        min="0"
        max="100"
        value={sliderPos}
        onChange={(e) => setSliderPos(e.target.value)}
        className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-40"
      />
      <div
        className="absolute inset-y-0 z-30 w-px bg-white/30 backdrop-blur-sm pointer-events-none"
        style={{ left: `${sliderPos}%` }}
      >
        <div className="absolute inset-0 shadow-[0_0_15px_rgba(255,255,255,0.4)]"></div>

        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-11 h-11 bg-white rounded-full flex items-center justify-center shadow-[0_0_30px_rgba(0,0,0,0.5)] border-[3px] border-slate-950 transition-transform duration-300 group-hover:scale-110 group-active:scale-95">
          <MoveHorizontalIcon
            className="text-slate-950 w-5 h-5"
            strokeWidth={2.5}
          />
        </div>
      </div>
    </div>
  );
}
