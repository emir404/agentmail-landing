import React from "react";
import Image from "next/image";

const UseCases = () => {
  return (
    <section className="w-full py-12 md:py-12 lg:py-24 px-12 md:px-12 lg:px-24 flex flex-col items-center gap-8 lg:gap-12 overflow-hidden relative border-[#71717A] border">
      <div className="flex flex-col items-center gap-4 md:gap-5 lg:gap-6">
        <h2 className="font-semibold text-5xl leading-[1] tracking-tight max-w-xl">
          Use Cases
        </h2>
        <p className="text-base md:text-lg text-center max-w-xl leading-[1.5] text-[#A1A1AA]">
          See how developers and AI platforms use AgentMail to give agents real
          inboxes, automate workflows, and communicate like humans.
        </p>
      </div>

      <div className="left-0 bottom-0 w-full absolute -z-10">
        <Image
          src="/asci_3.svg"
          alt="Ascii Art"
          width={1200}
          height={1200}
          className="w-full"
        />
      </div>

      <div className="flex flex-col lg:grid grid-cols-5 grid-rows-8 gap-4 lg:gap-6 w-full lg:min-h-[64rem] z-10">
        <div className="flex flex-col p-6 col-span-3 row-span-4 bg-[#18181B] border border-[#303036]">
          <div className="w-full h-full min-h-[20rem] lg:min-h-0"></div>
          <div className="w-full flex flex-col gap-3 text-left">
            <p className="text-2xl font-medium leading-[1]">Vertical Agents</p>
            <p className="text-base font-normal max-w-md leading-[1.5] text-[#A1A1AA]">
              AgentMail is used by vertical agents to manage their clients&apos;
              emails, automate workflows, and communicate like humans.
            </p>
          </div>
        </div>
        <div className="flex flex-col p-6 col-span-2 row-span-4 col-start-4 bg-[#18181B] border border-[#303036]">
          <div className="w-full h-full min-h-[20rem] lg:min-h-0"></div>
          <div className="w-full flex flex-col gap-3 text-left">
            <p className="text-2xl font-medium leading-[1]">Email Assistants</p>
            <p className="text-base font-normal max-w-sm leading-[1.5] text-[#A1A1AA]">
              Let any agent send, read, and search emails natively—no custom
              mail setup needed.
            </p>
          </div>
        </div>
        <div className="flex flex-col p-6 col-span-2 row-span-4 row-start-5 bg-[#18181B] border border-[#303036]">
          <div className="w-full h-full min-h-[20rem] lg:min-h-0"></div>
          <div className="w-full flex flex-col gap-3 text-left">
            <p className="text-2xl font-medium leading-[1]">B2B Sales</p>
            <p className="text-base font-normal max-w-sm leading-[1.5] text-[#A1A1AA]">
              Create inboxes for campaigns, track outreach, and retire them
              cleanly after use.
            </p>
          </div>
        </div>
        <div className="flex flex-col p-6 col-span-3 row-span-4 col-start-3 row-start-5 bg-[#18181B] border border-[#303036]">
          <div className="w-full h-full min-h-[20rem] lg:min-h-0"></div>
          <div className="w-full flex flex-col gap-3 text-left">
            <p className="text-2xl font-medium leading-[1]">Customer Support</p>
            <p className="text-base font-normal max-w-sm leading-[1.5] text-[#A1A1AA]">
              AI handles tickets end-to-end—categorizing, responding, and
              closing faster.
            </p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default UseCases;
