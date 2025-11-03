import React from "react";
import Image from "next/image";

const Separator = () => {
  return (
    <div className="overflow-hidden w-full h-6 border-r border-l border-[#71717A] border-solid relative">
      <Image
        src="/asci_5.svg"
        alt="Separator"
        layout="fill"
        objectFit="cover"
      />
    </div>
  );
};

export default Separator;
