'use client'

import { Love_Light } from "next/font/google";
import Image from "next/image";
import { useEffect, useState } from "react";

const loveLightFont = Love_Light({
  weight: "400",
  subsets: ["latin"]
})

type Direction = 'left' | 'middle' | 'right'

export default function InteractHome() {
  const [direction, setDirection] = useState<Direction>('middle')
  const [position, setPosition] = useState(0)

  useEffect(() => {
    if (direction === 'left') setPosition(-200);
    if (direction === 'middle') setPosition(0);
    if (direction === 'right') setPosition(200);
  }, [direction])

  return (
    <div className="flex items-end">
      <Image 
        src="/feu-gauche-accueil.png"
        alt="Feu gauche" 
        width={336} 
        height={277}
        onMouseEnter={() => setDirection('left')}
        onMouseLeave={() => setDirection('middle')}
        className="opacity-50 -mx-10 hover:opacity-100 hover:cursor-pointer transition-opacity"
      />
      <h3 className={`${loveLightFont.className} text-4xl mb-40`}>Meute</h3>
      <Image
        src="/perso-accueil.png"
        alt="Personnage"
        width={83}
        height={84}
        className={`h-24 w-24 mb-20 relative transition-all pointer-events-none`}
        style={{ left:position }}
      />
      <h3 className={`${loveLightFont.className} text-4xl mb-40`}>Solitaire</h3>
      <Image 
        src="/feu-droit-accueil.png"
        alt="Feu gauche" 
        width={336} 
        height={277} 
        onMouseEnter={() => setDirection('right')}
        onMouseLeave={() => setDirection('middle')}
        className="opacity-50 -mx-10 hover:opacity-100 hover:cursor-pointer transition-opacity"
      />
    </div>
  )
}