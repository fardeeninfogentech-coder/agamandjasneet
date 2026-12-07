"use client";
import { useEffect, useRef, useState } from "react";
import RSVPForm from "./RSVPForm";
import Wardrobe from "./Wardrobe";
export default function CoupleMessage() {
  const [isRSVPOpen, setIsRSVPOpen] = useState(false);

  useEffect(() => {
    if (!isRSVPOpen) return;

    const handleKeyDown = (event) => {
      if (event.key === "Escape") setIsRSVPOpen(false);
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isRSVPOpen]);
  return (
    <div className="bg-[url('/assets/couple_bg.webp')] bg-cover bg-no-repeat">
      <div className="">
        <h1 className="text-[17px] md:text-2xl lg:text-[36px] text-center text-[#15528A] lg:pt-40 pt-20 jacques-francois px-4">
          It's happening — the wedding bells, the big celebrations and a whole
          lot of pyaar! ❤️
        </h1>
        <h2 className="text-[14px] md:text-xl lg:text-[32px] text-center text-[#15528A] md:px-17 lg:px-51 3xl:px-103 mt-4 lg:mt-36 jacques-francois leading-5 md:leading-tight px-4">
          Two people who found their kind of crazy in each other are finally
          tying the knot, and we'd love for you to be part of it! Get ready for
          a weekend of dance floor madness, filmy moments, happy tears, warm
          hugs, endless laughter and all things love. Let's make some shaadi
          memories together. See you there!
        </h2>
        <div className="relative flex flex-col items-center mt-12 md:mt-12 lg:mt-20 3xl:mt-30">
          <h2 className=" text-[#15528A] text-left text-xl md:text-4xl lg:text-[68px] 3xl:text-[78px] pl-64 md:pl-114 lg:pl-210 3xl:pl-280 md:mt-2 lg:mt-3 3xl:mt-5 flex flex-col justify-end ">
            <span className="jacques-francois">AGAM</span>
            <span className="lavishly-yours-regular opacity-50 text-[#6CB9FF] text-5xl md:text-7xl lg:text-[150px] tracking-widest -mt-6 pl-5 md:-mt-9 md:pl-10 lg:-mt-19 lg:pl-18">
              &
            </span>
            <span className="jacques-francois -mt-4 md:-mt-6 lg:-mt-10">
             JASNEET
            </span>
          </h2>

          <img
            src="/assets/couple_3.webp"
            alt="couple"
            className="absolute right-40 w-35 h-28 md:right-78 md:w-60 md:h-46 
                              lg:right-143 lg:w-106 lg:h-83 3xl:right-167 3xl:w-146 3xl:h-103 z-20"
          />
          <img
            src="/assets/couple_1.webp"
            alt="couple_one"
            className="absolute top-15 left-6 w-32 h-55 md:left-21 
                               md:top-24 md:w-54 md:h-90 lg:left-50 lg:top-45 lg:w-97 lg:h-166 3xl:left-68 3xl:top-60 3xl:w-117 3xl:h-186 z-10"
          />

          <img
            src="/assets/couple_2.webp"
            alt="couple"
            className="absolute right-9 top-18 w-39 h-59 md:right-22 md:top-30 md:w-69 
                               md:h-98 lg:right-49 lg:top-55 lg:w-118 lg:h-176 3xl:right-61 3xl:top-67 3xl:w-138 3xl:h-196 z-30"
          />
          <img
            src="/assets/couple_4.webp"
            alt="couple"
            className="absolute top-60 right-38 w-40 h-30 md:right-76 md:top-97 md:w-70 
                               md:h-50 lg:right-142 lg:top-181 lg:w-120 lg:h-91 3xl:top-212 3xl:right-170 3xl:w-160 3xl:h-111 z-20"
          />
        </div>

        <h1 className="text-5xl md:text-6xl lg:text-[122px] text-center text-[#15528A] pt-86 md:pt-130 lg:pt-250 3xl:pt-320 leading-tight jacques-francois">
          Things to <br /> know
        </h1>
        <h2 className="text-xs md:text-xl lg:text-[32px] text-center text-[#15528A] px-4 md:px-20 lg:px-56 3xl:px-107 pt-10 md:pt-6 lg:pt-6 3xl:pt-16 mt-2 lg:mt-4 lg:leading-tight jacques-francois">
          To help you feel at ease and enjoy every moment of the celebrations,
          we’ve gathered a few thoughtful details we’d love for you to know
          before the big day.
        </h2>
        <div className="flex justify-center mt-20 pb-24 md:pb-0">
          <div className="grid grid-cols-1 sm:grid-cols-3 lg:grid-cols-3 gap-10 md:gap-14 lg:gap-50 3xl:gap-60">
            <div className="flex flex-col items-center justify-center text-center">
              <img
                src="/assets/weather.webp"
                alt="weather"
                className="w-31 h-25 md:w-24 md:h-22 lg:w-28 lg:h-26"
              />
              <h2 className="text-[40px] md:text-3xl lg:text-[42px] text-[#15528A] mt-1 jacques-francois">
                Weather
              </h2>
              <p className="text-[14px] lg:text-[15px] text-[#15528A] mt-1 jacques-francois md:leading-5">
                Weather is winter saying goodbye, <br /> put up glam outfits but
                carry a Jacket. <br /> Slight chance of rain.
              </p>
            </div>
            <div className="flex flex-col items-center justify-center text-center">
              <img
                src="/assets/aadhar.png"
                alt="drive"
                className="w-40 h-35 md:w-17 md:h-23 lg:w-40 lg:h-32"
              />
              <h2 className="text-[40px] md:text-3xl lg:text-[42px] text-[#15528A] mt-1 jacques-francois">
              Aadhar Card
              </h2>
              <p className="text-[14px] lg:text-[15px] md:leading-5 text-[#15528A] mt-1 jacques-francois">
                Send Aadhar Card by this
                <br /> week so we can book your hotel room.
                <br /> At arrival give your name the keys
                <br /> to your room will be provided.
              </p>
            </div>
            <div className="flex flex-col items-center justify-center text-center">
              <img
                src="/assets/parking.webp"
                alt="car"
                className="w-31 h-25 md:w-26 md:h-23 lg:w-30 lg:h-27"
              />
              <h2 className="text-[40px] md:text-3xl lg:text-[42px] text-[#15528A] mt-1 jacques-francois">
                Parking
              </h2>
              <p className="text-[14px] lg:text-[15px] md:leading-5 text-[#15528A] mt-1 jacques-francois">
                Parking available at the <br /> Venue
              </p>
            </div>
          </div>
        </div>

        <h1 className="text-4xl md:text-6xl lg:text-[122px] text-center text-[#15528A] pt-6 md:pt-30 lg:pt-30 3xl:pt-30 leading-tight jacques-francois">
          Wedding Theme
          <br />
          Moodboards
        </h1>

        <h2 className="text-[17px] md:text-xl lg:text-[32px] text-center text-[#15528A] px-4 md:px-20 lg:px-56 3xl:px-107 pt-3 lg:leading-tight jacques-francois">
          Explore the atmosphere, floral styling, and curated colour stories
          crafted for each chapter of our celebration.
        </h2>
         <Wardrobe />
       {/* <div className="flex flex-col justify-center items-center mt-6">
          <img
                src="/assets/ladka_wardrobe.png"
                alt="car"
                className="w-80"
              />
       </div> */}
        {/* <Wardrobe /> */}
        <div className="flex justify-center md:justify-end md:mt-2 md:pr-5 lg:pr-10 3xl:pr-30">
          <div className="">
            <h2 className="text-2xl md:text-2xl lg:text-[40px] text-center text-[#15528A] lg:leading-tight jacques-francois pt-15">
          #Aggukijaggu
        </h2>
            <h2 className="font-cormorant-upright font-semibold text-center text-3xl md:text-4xl lg:text-[64px] text-[#15528A] pt-6 md:leading-8 lg:leading-12 leading-normal">
              Looking forward to <br className="hidden md:block" /> seeing you
            </h2>

            <a
              href="https://wa.me/919839125524"
              target="_blank"
              className="flex flex-col-1 md:gap-0 gap-0 lg:gap-0 justify-center items-center md:not-first:mt-4"
            >
              <img
                src="/assets/whatsapp.webp"
                alt="icon"
                className="h-10 w-10 md:w-10 md:h-10 lg:w-[42px] lg:h-[42px] 3xl:w-20 3xl:h-20"
              />
              <h2 className="font-cormorant font-semibold text-[19px] md:text-sm lg:text-[22px] text-[#15528A]">
                +919839125524
              </h2>
            </a>

             <a
              href="https://wa.me/919918122031"
              target="_blank"
              className="flex flex-col-1 md:gap-0 gap-0 lg:gap-0 justify-center items-center"
            >
              <img
                src="/assets/whatsapp.webp"
                alt="icon"
                className="h-10 w-10 md:w-10 md:h-10 lg:w-[42px] lg:h-[42px] 3xl:w-20 3xl:h-20"
              />
              <h2 className="font-cormorant font-semibold text-[19px] md:text-sm lg:text-[22px] text-[#15528A]">
                +919918122031
              </h2>
            </a>

            <h2 className="font-cormorant font-normal text-[20px] md:text-sm lg:text-[22px] text-[#15528A] text-center mt-6">
              Kindly confirm your presence
            </h2>
            <div className="flex flex-col-1 justify-center pt-3 pb-5 mt-2">
              <button
                type="button"
                onClick={() => setIsRSVPOpen(true)}
                className="bg-[#15528A] rounded-full px-8 py-2.5 text-[14px] font-cormorant text-[#FBF7EF] cursor-pointer"
              >
                Click here
              </button>
            </div>

            {isRSVPOpen && (
              <div
                role="dialog"
                aria-modal="true"
                aria-labelledby="rsvp-title"
                onClick={() => setIsRSVPOpen(false)}
                className="fixed inset-0 z-[9998] flex items-center justify-center bg-[#261411]/55 p-4"
              >
                <div
                  onClick={(event) => event.stopPropagation()}
                  className="relative max-h-[90vh] w-full max-w-[640px] overflow-y-auto rounded-xl bg-[#fff] p-5 shadow-2xl"
                >
                  <button
                    type="button"
                    onClick={() => setIsRSVPOpen(false)}
                    aria-label="Close RSVP form"
                    className="absolute right-4 top-3 z-10 cursor-pointer text-[12px] text-black border border-[#cdcdcd] px-3 py-2 rounded-full"
                  >
                    X
                  </button>
                  <RSVPForm />
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
      <img
        src="/assets/couple_bottom.webp"
        alt="icon"
        className=" w-full mt-20"
      />
    </div>
  );
}
