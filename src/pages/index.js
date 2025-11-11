import Image from "next/image";
import { Geist, Geist_Mono } from "next/font/google";
import NavBar from "@/components/common/NavBar";
import HeroComponent from "@/components/home/HeroComponent";
import CustomSection from "@/components/home/CustomSection";
import homeData from "@/data/homeData";
import LifeStyleComponent from "@/components/home/LifeStyleComponent";
import CultureComponent from "@/components/home/CultureComponent";
import MiniCard from "@/components/ui/MiniCard";
import NewsletterSignup from "@/components/common/NewsletterSignup";
import Footer from "@/components/common/Footer";
import { useEffect, useState } from "react";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export default function Home() {
  const [isMobile, setIsMobile] = useState(false);

  useEffect(() => {
    // Function to check window width
    const handleResize = () => {
      setIsMobile(window.innerWidth < 1300);
    };

    handleResize(); // check on first load
    window.addEventListener("resize", handleResize); // check on resize

    return () => window.removeEventListener("resize", handleResize);
  }, []);

  return (
    <>
      {isMobile ? (
        <div className="w-full h-screen flex items-center justify-center bg-[#202020] text-white text-2xl px-[40px]">
          Not Responsive Yet 🤐. Please Open This Link In Your PC/Laptop.
        </div>
      ) : (
        <div className="w-full min-h-screen bg-white relative">
          <NavBar />
          <HeroComponent
            url={homeData[0].Hero[0].url}
            title={homeData[0].Hero[0].title}
            desc={homeData[0].Hero[0].desc}
            name={homeData[0].Hero[0].name}
          />

          {/* Entertainment */}
          <CustomSection
            bg={"#F5F6F8"}
            devbg={"#fff"}
            text={"entertainment"}
            url={homeData[0].Entertainment[0].topCard[0].url}
            title={homeData[0].Entertainment[0].topCard[0].title}
            desc={homeData[0].Entertainment[0].topCard[0].desc}
            name={homeData[0].Entertainment[0].topCard[0].name}
            right={true}
            bottomCont={homeData[0].Entertainment[0].bottomCard}
          />

          {/* Style*/}
          <CustomSection
            bg={"#fff"}
            devbg={"#F5F6F8"}
            text={"style"}
            url={homeData[0].Style[0].topCard[0].url}
            title={homeData[0].Style[0].topCard[0].title}
            desc={homeData[0].Style[0].topCard[0].desc}
            name={homeData[0].Style[0].topCard[0].name}
            right={false}
            bottomCont={homeData[0].Style[0].bottomCard}
          />

          {/* Life Style */}
          <LifeStyleComponent data={homeData[0].Lifestyle[0]} />

          {/* Culture */}
          <CultureComponent data={homeData[0].Culture} />

          {/* Mini Card Section */}
          <div className="w-full h-fit flex py-[30px] mb-[40px] mt-[100px]">
            <div className="w-full max-w-[1300px] flex m-auto gap-[20px]">
              {/* Right */}
              <div className="w-full max-w-[400px] flex flex-col gap-[20px]">
                {/* Title */}
                <div className="w-full h-fit  flex items-end mb-[40px] gap-[4px]">
                  <p className="text-[3rem] leading-[3rem] tracking-tight font-bold">
                    food
                  </p>
                  <div className="w-[30px] h-[3px] bg-[#FF3A30]"></div>
                  <p className="text-[3rem] leading-[3rem] tracking-tight font-bold">
                    drinks
                  </p>
                </div>

                {homeData[0].FoodDrinks.map((item, index) => {
                  return (
                    <>
                      <MiniCard key={index} url={item.url} text={item.title} />
                    </>
                  );
                })}
              </div>

              {/* Right */}
              <div className="w-full max-w-[400px] flex flex-col gap-[20px]">
                {/* Title */}
                <div className="w-full h-fit  flex items-end mb-[40px] gap-[4px]">
                  <p className="text-[3rem] leading-[3rem] tracking-tight font-bold">
                    tech
                  </p>
                  <div className="w-[30px] h-[3px] bg-[#FF3A30]"></div>
                  <p className="text-[3rem] leading-[3rem] tracking-tight font-bold">
                    auto
                  </p>
                </div>

                {homeData[0].TechAuto.map((item, index) => {
                  return (
                    <>
                      <MiniCard key={index} url={item.url} text={item.title} />
                    </>
                  );
                })}
              </div>
            </div>
          </div>

          {/* News Letter Signup */}
          <NewsletterSignup />

          {/* Footer */}
          <Footer />
        </div>
      )}
    </>
  );
}
