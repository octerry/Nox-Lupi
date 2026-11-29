import Image from "next/image";
import { Island_Moments, Eagle_Lake, Love_Light } from "next/font/google";
import InteractHome from "@/component/interact-home";
import bg from "@/public/fond-accueil.png"

const islandMomentsFont = Island_Moments({
  weight: "400",
  subsets: ["latin"],
});

const eagleLakeFont = Eagle_Lake({
  weight: "400",
  subsets: ["latin"],
})

export default function Home() {
  return (
    <div 
      className="relative h-full w-full flex flex-col justify-center items-center"
      style={{
        backgroundImage: `url(${bg.src})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <div className="relative z-10">
        <h1 className={`${islandMomentsFont.className} text-9xl text-shadow-light`}>Nox Lupi</h1>
        <h2 className={`${eagleLakeFont.className} text-xl/tight -mt-6 text-shadow-light`}>Le Loup-garou en ligne</h2>
      </div>
      <InteractHome/>
    </div>
  );
}
