"use client";

import { memo } from "react";
import Image from "next/image";

function ModalInfoPane({ onMigrateClick }: { onMigrateClick?: () => void }) {
  return (
    <div className="relative col-span-1 hidden flex-col justify-start text-white lg:flex lg:min-w-0 lg:min-w-1/2 lg:flex-1">
      <div className="absolute inset-0">
        <div className="relative h-full w-full">
          <Image
            src="/images/quote/background.avif"
            alt="Illustration of a person holding a laptop with a cloud and server icons"
            fill
            className="object-cover object-center"
          />
        </div>
      </div>

      <div className="relative z-10 flex flex-1 flex-col justify-between gap-6">
        <div>
          <h2 className="mb-2 w-full text-2xl font-bold tracking-tight text-white! sm:text-3xl">
            Get a Quotation!
          </h2>
        </div>
      </div>
      <div className="p-4 sm:p-6 md:p-8">
        <h2 className="mb-2 w-full text-2xl font-bold tracking-tight text-white! sm:text-3xl">
          Get a Quotation!
        </h2>

        <p className="text-sm leading-relaxed text-gray-100">
          Connect with Nest Nepal to scale your digital infrastructure. We provide customized,
          high-performance cloud server environments designed specifically for your business
          goals.{" "}
        </p>
      </div>

      <div className="absolute inset-0 flex flex-1 items-end justify-end">
        <Image
          src="/images/quote/sms_modal.avif"
          alt="Illustration of a person holding a laptop with a cloud and server icons"
          width={450}
          height={300}
          className="mt-10 object-contain object-bottom drop-shadow-2xl"
        />
      </div>
    </div>
  );
}

export default memo(ModalInfoPane);
