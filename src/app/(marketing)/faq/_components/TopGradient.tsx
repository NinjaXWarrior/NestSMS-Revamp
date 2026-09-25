import Image from "next/image";

export default function TopGradient() {
  return (
    <div className="">
      <div className="absolute top-0 right-0 left-0 z-30 h-screen overflow-hidden bg-linear-to-t from-white lg:top-2 lg:right-2 lg:left-2 lg:rounded-t-2xl" />
      <div className="absolute top-0 right-0 left-0 z-20 h-screen overflow-hidden from-[#AACEFF] via-[#AACEFF]/20 lg:top-2 lg:right-2 lg:left-2 lg:rounded-t-2xl lg:bg-linear-to-b">
        <Image
          src={"/images/shared/backgrounds/sms_background.avif"}
          alt="Clouds background"
          width={1920}
          height={1080}
          className="w-full!"
          fetchPriority="high"
        />
      </div>
    </div>
  );
}
