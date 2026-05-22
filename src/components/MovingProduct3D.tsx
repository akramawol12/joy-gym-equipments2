import React from "react";
import { Product } from "../types";

interface MovingProduct3DProps {
  product: Product;
}

export default function MovingProduct3D({ product }: MovingProduct3DProps) {
  // Determine standard accent color from catalog customization options
  const accentColor = product.customizationOptions?.colors?.[0] || "#dcfc2d";

  return (
    <div className="w-full h-full relative group/img-wrapper overflow-hidden flex items-center justify-center bg-[#090a0d] p-4">
      {/* Dynamic radial glow matching the item styling accent */}
      <div 
        className="absolute inset-0 opacity-[0.14] group-hover/img-wrapper:opacity-[0.22] transition-opacity duration-500 pointer-events-none filter blur-2xl"
        style={{
          background: `radial-gradient(circle, ${accentColor} 0%, transparent 65%)`
        }}
      />
      
      {/* Subtle industrial grid lines overlay */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(255,255,255,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(255,255,255,0.015)_1px,transparent_1px)] bg-[size:16px_16px]" />
      
      {/* High-fidelity product picture */}
      <img
        src={product.imageUrl}
        alt={product.name}
        referrerPolicy="no-referrer"
        className="max-h-[85%] max-w-[85%] object-contain relative z-10 transform group-hover/img-wrapper:scale-[1.06] transition-transform duration-500 ease-out filter drop-shadow-[0_12px_28px_rgba(0,0,0,0.85)]"
      />
      
      {/* Bottom right indicator */}
      <div className="absolute bottom-2.5 right-2.5 pointer-events-none bg-black/90 px-2 py-0.5 border border-white/10 uppercase text-[7px] font-mono tracking-widest text-[#dcfc2d] font-bold">
        REAL GEAR SPEC
      </div>
    </div>
  );
}
