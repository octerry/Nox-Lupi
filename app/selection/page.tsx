import { Love_Light, Montez } from "next/font/google"
import Image from "next/image"
import TopButton from "@/component/top-button"
import bg from '@/public/fond-nuit.png'
import "@/modules/selection.css"

const montezFont = Montez({
    weight:'400',
    subsets:['latin']
})

const loveLightFont = Love_Light({
  weight: "400",
  subsets: ["latin"]
})

export default function Selection() {
    return (
        <div 
            className="flex flex-col h-full items-center justify-center"
            style={{
                backgroundImage: `url(${bg.src})`,
                backgroundPosition: 'center'
            }}
        >
            <div className="vignette absolute noise w-full h-full"></div>
            <TopButton type={["settings", "back"]} backLink='/' />
            <h1 className={`${montezFont.className} text-6xl mb-28 z-10`}>Jeu en ligne</h1>
            <div className="flex items-center z-10 gap-20">
                <div className="text-center">
                    <input type="text" placeholder="Code" maxLength={4}
                        className="w-30 h-10 rounded-xl text-center text-xl mb-4"
                        style={{
                            boxShadow: 'inset 0 0 .5rem #ffffff45'
                        }}
                    />
                    <h3 className={`${loveLightFont.className} text-4xl`}>Rejoindre</h3>
                </div>
                <Image
                    src="/feu-de-camp.png"
                    alt="Feu de camp"
                    width={150}
                    height={200}
                />
                <div className="text-center hover:cursor-pointer">
                    <Image
                        src="/valise.svg"
                        alt="Valise"
                        className="z-10 mb-2.5 drop-shadow-xl"
                        width={131}
                        height={106}
                    />
                    <h3 className={`${loveLightFont.className} text-4xl z-10`}>Créer</h3>
                </div>
            </div>
        </div>
    )
}