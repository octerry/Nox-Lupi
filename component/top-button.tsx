'use client'

import { useTransitionRouter } from "next-view-transitions";
import Image from "next/image";
import bg from "@/public/cuir.png"

type Type = "settings" | "back" | "exit"

interface Props {
    type: Type[]
    backLink?: string | null
}

export default function TopButton({ type, backLink = null }:Props) {
    const router = useTransitionRouter();

    const settingsImg = <Image src='/parametres.svg' className="mt-5" alt='Parametres' width={31} height={35} />
    const backImg = <Image src='/fleche-retour.svg' className="mt-5" alt='Parametres' width={41} height={30} />
    const exitImg = <Image src='/porte-sortie.svg' className="mt-5" alt='Parametres' width={31} height={39} />


    function transitionInOut() {
        document.documentElement.animate(
        [
            {
                opacity: 1,
                transform: "scale(1)",
                filter: "none"
            },
            {
                opacity: 0,
                transform: "scaleX(2)",
                filter: "blur(20px)"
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
                opacity: 0,
                filter: "blur(5px) grayscale(1)"
            },
            {
                opacity: 1,
                filter: "none"
            }
        ], {
            duration: 1000,
            easing: "ease-in-out",
            fill: "forwards",
            pseudoElement: "::view-transition-new(root)"
        }
        )
    }

    return (
        <div>
            {
                type.map(item =>
                    (<a
                        key={type.indexOf(item)}
                        href={item === 'back' && backLink ? backLink : undefined}
                        onClick={(e) => {
                            if (item === 'back' && backLink) {
                                e.preventDefault();
                                router.push(backLink, {
                                    onTransitionReady: transitionInOut,
                                })
                            }
                        }}
                        className="w-20 h-24 absolute top-0 z-20 rounded-b-full flex justify-center items-center hover:cursor-pointer -translate-y-3.5 hover:translate-y-0 transition-transform"
                        style={{
                            backgroundImage: `url(${bg.src})`,
                            backgroundPosition: 'center',
                            backgroundSize: 'cover',
                            right: `calc(${type.indexOf(item)} * 6rem + 2rem)`,
                            filter: `grayscale(${item !== 'settings' ? 1 : 0})`,
                        }}
                    >
                        {
                            item === 'settings' 
                                ? settingsImg
                                : item === 'exit'
                                    ? exitImg
                                    : backImg
                        }
                    </a>)
                )
            }
        </div>
    )
}