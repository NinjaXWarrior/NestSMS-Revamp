import Image from "next/image";

export default function TopGradient() {
  return (
    <div className="">
      <div className="absolute top-2 right-2 left-2 z-30 h-screen overflow-hidden bg-linear-to-t from-white lg:rounded-t-2xl" />
      <div className="absolute top-2 right-2 left-2 z-20 h-screen overflow-hidden bg-linear-to-b from-[#AACEFF] via-[#AACEFF]/20 lg:rounded-t-2xl">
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
