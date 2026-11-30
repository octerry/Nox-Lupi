'use client'

import { Love_Light } from "next/font/google";
import Image from "next/image";
import { useEffect, useState } from "react";
import { useTransitionRouter } from "next-view-transitions";

const loveLightFont = Love_Light({
  weight: "400",
  subsets: ["latin"]
})

type Direction = 'left' | 'middle' | 'right'

export default function InteractHome() {
  const router = useTransitionRouter();

  const [direction, setDirection] = useState<Direction>('middle')
  const [position, setPosition] = useState(0)

  useEffect(() => {
    if (direction === 'left') setPosition(-200);
    if (direction === 'middle') setPosition(0);
    if (direction === 'right') setPosition(200);
  }, [direction])

  function transitionInOut() {
    document.documentElement.animate(
      [
        {
          opacity: 1,
          transform: "none",
          filter: "none"
        },
        {
          transform: "scale(2) translateY(25%)",
          filter: "grayscale(1) contrast(1)"
        }
      ], {
        duration: 1500,
        easing: "ease-in-out",
        fill: "forwards",
        pseudoElement: "::view-transition-old(root)"
      }
    )

    document.documentElement.animate(
      [
        {
          filter: "grayscale(1)",
          opacity: 0,
          transform: "none"
        },
        {
          opacity: 1,
          filter: "none"
        }
      ], {
        duration: 1500,
        easing: "ease-in-out",
        fill: "forwards",
        pseudoElement: "::view-transition-new(root)"
      }
    )
  }

  return (
    <div className="flex items-end">
      <a 
        href="/selection"
        className="opacity-50 -mx-10 hover:opacity-100 hover:cursor-pointer transition-opacity"
        onClick={(e) => {
          e.preventDefault();
          router.push("/selection", {
            onTransitionReady: transitionInOut,
          })
        }}
      >
        <Image 
          src="/feu-gauche-accueil.png"
          alt="Feu gauche" 
          width={336} 
          height={277}
          loading="eager"
          onMouseEnter={() => setDirection('left')}
          onMouseLeave={() => setDirection('middle')}
        />
      </a>
      <h3 className={`${loveLightFont.className} text-4xl mb-40`}>Meute</h3>
      <Image
        src="/perso-accueil.png"
        alt="Personnage"
        width={83}
        height={84}
        loading="eager"
        className={`h-24 w-24 mb-20 relative transition-all pointer-events-none`}
        style={{ left:position }}
      />
      <h3 className={`${loveLightFont.className} text-4xl mb-40`}>Solitaire</h3>
      <a 
        href="/selection"
        className="opacity-50 -mx-10 hover:opacity-100 hover:cursor-pointer transition-opacity"
        onClick={(e) => {
          e.preventDefault();
          router.push("/selection", {
            onTransitionReady: transitionInOut,
          })
        }}
      >
        <Image 
          src="/feu-droit-accueil.png"
          alt="Feu gauche" 
          width={336} 
          height={277} 
          onMouseEnter={() => setDirection('right')}
          onMouseLeave={() => setDirection('middle')}
        />
      </a>
    </div>
  )
}