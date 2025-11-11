import Footer from "@/components/common/Footer";
import NavBar from "@/components/common/NavBar";
import NewsletterSignup from "@/components/common/NewsletterSignup";
import DimgCard from "@/components/ui/DimgCard";
import SocialBar from "@/components/ui/SocialBar";
import Image from "next/image";
import { useEffect, useState } from "react";

const index = () => {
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
          <SocialBar />

          {/*☑️ Main-Img */}
          <div className="w-full h-screen overflow-hidden flex">
            <Image
              className="w-full h-full object-cover"
              src={"/imags/detailimg/dimg1.jpg"}
              width={1000}
              height={1000}
              alt="Main Detail Image"
            />
          </div>

          {/* Page Info */}
          <div className="w-full h-fit max-w-[1300px] m-auto px-[30px] py-[40px] mt-[30px] flex flex-col">
            {/* Title */}
            <div className="w-full h-fit flex justify-center items-center">
              <h1 className="text-[3rem] leading-[3rem] text-center tracking-tight">
                Jacob Elordi Stars In Bottega Veneta's New Dreamlike Campaign
              </h1>
            </div>

            {/* Desc */}
            <div className="w-full h-fit flex justify-center items-center pt-[20px]">
              <p className="text-[1.5rem] leading-[1.5rem] text-center tracking-tight">
                Jacob Elordi Stars In Bottega Veneta's New Dreamlike Campaign
              </p>
            </div>

            {/* Sub-Desc */}
            <div className="w-full h-fit flex justify-center items-center pt-[20px]">
              <p className="text-[0.8rem] leading-[0.8rem] text-center tracking-tight">
                By Abhya Adlakha | LAST UPDATED: NOV 10, 2025
              </p>
            </div>
          </div>

          {/* Contant- Container */}
          <div className="w-full h-[600px] max-w-[900px] m-auto flex flex-col">
            {/* t1 */}
            <div className="w-full h-fit flex">
              <div className="w-fit h-fit flex">
                <h1 className="text-[6rem] leading-[6rem]">S</h1>
                <div className="w-full h-fit flex flex-wrap text-wrap">
                  <p className="text-[1.2rem] ">
                    omewhere between airport sightings and Milan fashion weeks,
                    Jacob Elordi became the new face of Bottega Veneta. You`re
                    seen him: tall, brooding, clutching a Bottega Veneta Andiamo
                    like it`s an extension of him.
                  </p>
                </div>
              </div>
            </div>

            {/* Img-2 */}
            <DimgCard src={`/imags/detailimg/dimg2.jpg`} />

            {/* p1 */}
            <p className="text-[1.2rem] tracking-tight mt-[20px]">
              By the time Bottega made it official in May 2024, naming him brand
              ambassador, the relationship already felt inevitable. Elordi had
              been living in Bottega – the way most of us live in our worn-out
              denims. Every paparazzi shot this year – the coffee runs, the
              airport fits, always looks like someone walking out of an
              Antonioni film – looked like unpaid movie stills. And voila, the
              brand that made Intrecciato iconic had found its new poster boy.
            </p>

            {/* p2 */}
            <p className="text-[1.2rem] tracking-tight mt-[40px]">
              But Bottega isn’t just cashing in on another celebrity moment.
              Under creative director Louise Trotter, the brand has been quietly
              rewriting its playbook — slower, moodier, more cinematic. Instead,
              there’s narrative: the romance of motion, texture, and solitute.
            </p>

            {/* p3 */}
            <p className="text-[1.2rem] tracking-tight mt-[40px] mb-[30px]">
              Which brings us to What Are Dreams, Bottega’s latest campaign —
              and perhaps its most introspective yet.
            </p>

            {/* Img-3 */}
            <DimgCard src={`/imags/detailimg/dimg3.jpg`} />

            {/* p4 */}
            <p className="text-[1.2rem] tracking-tight mt-[40px] mb-[30px]">
              In the short film, Elordi recites Michals’ 2001 poem of the same
              name:
            </p>

            {/* p5 */}
            <p className="text-[1.2rem] tracking-tight mt-[0px] mb-[30px]">
              “Dreams are the midnight movies of the mind / where the sphinx
              recites his riddles to the blind…”
            </p>

            {/* p6 */}
            <p className="text-[1.2rem] tracking-tight mt-[0px] mb-[30px]">
              The words hang in the air like smoke, his voice measured and
              melancholy. Michals’ surrealist props — part poetry, part
              provocation.
            </p>

            {/* p7 */}
            <p className="text-[1.2rem] tracking-tight mt-[0px] mb-[30px]">
              Elordi lingers. He stares into distorted reflections, his face
              doubled, inverted, disappearing. Michals directs from behind the
              camera, like a philosopher, letting the images bleed between the
              real and the imagined. The result is eerie, sensual, and hypnotic
              — a meditation on beauty, desire, and the way men learn to perform
              both.
            </p>

            {/* sub- Heading  */}
            <h2 className="text-[2rem] tracking-tight">
              The Perfect Convergence
            </h2>

            {/* p8 */}
            <p className="text-[1.2rem] tracking-tight mt-[30px] mb-[20px]">
              The collaboration marks a generational collision: Michals’
              surrealist eye meeting Elordi’s golden-age movie-star sensuality.
              One made art out of ambiguity; the other has built a career out of
              it. There’s something almost decadent about watching them work
              together — a shared fascination with duality, restraint, and the
              unspoken.
            </p>

            {/* Img-4 */}
            <DimgCard src={`/imags/detailimg/dimg4.jpg`} />

            {/* p9 */}
            <p className="text-[1.2rem] tracking-tight mt-[30px] mb-[0px]">
              For Bottega, this isn’t an aesthetic choice; it’s a strategy. As
              other luxury houses drown in maximalist branding and viral hooks,
              Bottega leans into the anti-sell. It’s building myth through
              texture and mood. By working with Michals — who last shot for
              Bottega back in 1985 — Trotter nods to the house’s past while
              reimagining it for a generation raised on hyperclarity.
            </p>

            {/* p10 */}
            <p className="text-[1.2rem] tracking-tight mt-[30px] mb-[0px]">
              And then there’s Elordi. He represents that sweet spot where
              classic cinema and contemporary culture meet — part Brando, part
              Tumblr nostalgia. Fresh off Priscilla and now stepping into
              Guillermo del Toro’s Frankenstein, he brings a kind of bruised
              elegance that feels tailor-made for Bottega’s world.
            </p>

            {/* p11 */}
            <p className="text-[1.2rem] tracking-tight mt-[30px] mb-[30px]">
              And then there’s Elordi. He represents that sweet spot where
              classic cinema and contemporary culture meet — part Brando, part
              Tumblr nostalgia. Fresh off Priscilla and now stepping into
              Guillermo del Toro’s Frankenstein, he brings a kind of bruised
              elegance that feels tailor-made for Bottega’s world.
            </p>

            {/* Img-5 */}
            <DimgCard src={`/imags/detailimg/dimg5.jpg`} />

            {/* sub- Heading  */}
            <h2 className="text-[2rem] tracking-tight mt-[30px]">
              The Brand Angle
            </h2>

            {/* p12 */}
            <p className="text-[1.2rem] tracking-tight mt-[30px] mb-[0px]">
              Luxury has always been about control. But perhaps what Bottega and
              Elordi are doing here is letting go — leaning into the blur. The
              result is hypnotic. It’s not fashion trying to be art; it is art,
              disguised as a dream sequence.
            </p>

            {/* p13 */}
            <p className="text-[1.2rem] tracking-tight mt-[30px] mb-[50px]">
              Elordi once joked that he’s “just a guy who likes big bags.”
              Maybe. But in What Are Dreams, he’s something else entirely — the
              vessel through which Bottega reminds us that the most powerful
              images aren’t the ones that explain, but the ones that haunt.
            </p>
          </div>
        </div>
      )}

      </>
  );
};

export default index;
