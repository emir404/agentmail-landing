import React from "react";
import { Button } from "../ui/button";
import Image from "next/image";
import CodeBlock from "../ui/codeblock";

const Hero = () => {
  return (
    <div className="w-full min-h-[calc(100vh-10rem)] py-12 sm:py-20 md:py-24 lg:py-40 px-8 md:px-12 lg:px-24 flex flex-col gap-12 lg:flex-row justify-between overflow-hidden relative border-[#71717A] border border-t-0">
      <div className="left-0 bottom-0 w-full absolute -z-10">
        <Image
          src="/asci_1.svg"
          alt="Ascii Art"
          width={1200}
          height={1200}
          className="w-full"
        />
      </div>
      <div className="right-0 bottom-0 absolute -z-10">
        <Image src="/asci_2.svg" alt="Ascii Art 2" width={700} height={900} />
      </div>
      <div className="flex flex-col gap-10 mt-8">
        <div className="flex flex-col gap-5">
          <div className="px-3 py-2 bg-[#27272a] flex gap-4 items-center uppercase font-mono w-fit">
            <p className="font-medium leading-[1] text-[#d4d4d8]">Backed by</p>
            <div className="flex gap-3 items-center">
              <svg
                width="18"
                height="18"
                viewBox="0 0 18 18"
                fill="none"
                xmlns="http://www.w3.org/2000/svg"
              >
                <g clipPath="url(#clip0_53_3538)">
                  <path d="M18 0H0V18H18V0Z" fill="#FB651E" />
                  <path
                    d="M8.39427 10.1774L5.30469 4.38971H6.71667L8.53407 8.05247C8.56203 8.11771 8.59465 8.18528 8.63193 8.25518C8.66921 8.32508 8.70183 8.39731 8.72979 8.47187C8.74843 8.49983 8.76241 8.52546 8.77173 8.54876C8.78105 8.57206 8.79037 8.59303 8.79969 8.61167C8.84629 8.70487 8.88823 8.79574 8.92551 8.88428C8.96279 8.97282 8.99541 9.05437 9.02337 9.12893C9.09793 8.97049 9.17948 8.8004 9.26802 8.61866C9.35656 8.43692 9.44743 8.24819 9.54063 8.05247L11.386 4.38971H12.7001L9.58257 10.2473V13.98H8.39427V10.1774Z"
                    fill="white"
                  />
                </g>
                <defs>
                  <clipPath id="clip0_53_3538">
                    <rect width="18" height="18" fill="white" />
                  </clipPath>
                </defs>
              </svg>
              <p className="font-medium leading-[1] text-[#d4d4d8]">
                Combinator
              </p>
            </div>
          </div>
          <div className="flex flex-col gap-6">
            <h1 className="text-7xl tracking-[-0.03em] leading-[1] font-semibold">
              Email Inboxes
              <br />
              for AI Agents
            </h1>
            <p className="text-lg text-[#a1a1aa] leading-[1.5] max-w-lg">
              AgentMail is the email inbox API for AI agents. It gives agents
              their own email inboxes, like Gmail does for humans.
            </p>
          </div>
        </div>
        <div className="flex gap-5 items-center">
          <Button>Get Started</Button>
          <Button variant={"ghost"}>Docs</Button>
        </div>
      </div>
      <div className="flex flex-col max-w-xl">
        <div className="p-4 lg:p-8 flex flex-col gap-4 md:gap-6 lg:gap-8 bg-[#202023] shadow-[inset_0_0_0_1px_#71717A] relative">
          <svg className="absolute left-0 top-0 -z-10" width={1000} height={2}>
            {/* Dashed line color same as border, stroke width 2*/}
            <line
              x1="0"
              y1="0"
              x2="1000"
              y2="0"
              stroke="#71717A"
              strokeWidth={2}
              strokeDasharray="16,6"
            />
          </svg>
          <svg className="absolute left-0 top-0 -z-10" width={2} height={1000}>
            {/* Dashed line color same as border, stroke width 2*/}
            <line
              x1="0"
              y1="0"
              x2="0"
              y2="1000"
              stroke="#71717A"
              strokeWidth={2}
              strokeDasharray="16,6"
            />
          </svg>
          <svg className="absolute right-0 top-0 -z-10" width={2} height={1000}>
            {/* Dashed line color same as border, stroke width 2*/}
            <line
              x1="2"
              y1="0"
              x2="2"
              y2="1000"
              stroke="#71717A"
              strokeWidth={2}
              strokeDasharray="16,6"
            />
          </svg>
          <svg
            className="absolute left-0 bottom-0 -z-10"
            width={1000}
            height={2}
          >
            {/* Dashed line color same as border, stroke width 2*/}
            <line
              x1="0"
              y1="2"
              x2="1000"
              y2="2"
              stroke="#71717A"
              strokeWidth={2}
              strokeDasharray="16,6"
            />
          </svg>
          <div className="p-4 flex flex-col gap-4 bg-[#27272A]/50">
            <CodeBlock
              code={`from agentmail import AgentMail

const client = AgentMail()
inbox = client.inboxes.create(
      username="hello",
      domain="agentmail.to"
)`}
            />
          </div>
          <div className="flex flex-col w-full gap-4 md:gap-6 lg:gap-8">
            <div className="flex gap-3">
              <div className="w-full flex flex-col gap-4">
                <p className="uppercase font-medium font-mono text-[#D4D4D8] text-[1.2rem]">
                  Username
                </p>
                <input
                  type="text"
                  placeholder="hello"
                  className="bg-[#27272A]/50 p-4 font-mono w-full"
                />
              </div>
              <div className="w-max px-0 flex justify-end flex-col gap-4">
                <input
                  type="text"
                  placeholder="@"
                  className="p-4 w-12"
                  disabled
                />
              </div>
              <div className="w-full flex flex-col gap-4">
                <p className="uppercase font-medium font-mono text-[#D4D4D8] text-[1.2rem]">
                  domain
                </p>
                <input
                  type="text"
                  placeholder="agentmail.to"
                  className="bg-[#27272A]/50 p-4 font-mono w-full"
                />
              </div>
            </div>
            <Button variant={"secondary"}>Create Inbox</Button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Hero;
