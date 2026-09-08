import Image from "next/image";
import { CLOUD_BG_URL } from "@/constants/global";

export default function TopGradient() {
  return (
    <>
      <div className="absolute inset-0 z-10">
        <div className="relative h-[50vh] w-full">
          <Image src={CLOUD_BG_URL} fill alt="decoration" className="object-cover object-top" />
        </div>
      </div>
      <div className="absolute inset-0 z-15">
        <div className="relative h-[50vh] w-full bg-linear-to-t from-white via-transparent"></div>
      </div>
    </>
  );
}
