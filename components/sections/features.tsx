"use client";

import React, { useState, useEffect } from "react";
import { cn } from "@/lib/utils";
import {
  MailIcon,
  UserIcon,
  AtSignIcon,
  FunctionSquareIcon,
  PuzzleIcon,
  LinkIcon,
} from "lucide-react";

const FEATURES = [
  {
    icon: <MailIcon className="w-6 h-6" />,
    title: "Scale with Unlimited Inboxes",
    description:
      "Create unlimited agent inboxes at scale with flexible, usage-based pricing instead of fixed subscription fees with built-in support for SPF, DKIM, and DMARC to optimize inbox delivery and prevent spam.",
  },
  {
    icon: <UserIcon className="w-6 h-6" />,
    title: "Identity & Authentication",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
  },
  {
    icon: <AtSignIcon className="w-6 h-6" />,
    title: "Custom Domains for Your Agents",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
  },
  {
    icon: <FunctionSquareIcon className="w-6 h-6" />,
    title: "Smart Parsing",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
  },
  {
    icon: <PuzzleIcon className="w-6 h-6" />,
    title: "Framework Integration",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
  },
  {
    icon: <LinkIcon className="w-6 h-6" />,
    title: "API-First",
    description:
      "Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris.",
  },
];

const Features = () => {
  const [activeFeature, setActiveFeature] = useState(0);

  return (
    <section className="w-full py-12 md:py-12 lg:py-24 px-12 md:pl-12 md:px-0 lg:pl-24 flex flex-col gap-8 md:gap-8 lg:gap-12 overflow-hidden relative border-[#71717A] border">
      <p className="font-semibold text-4xl lg:text-5xl leading-[1] tracking-tight max-w-xl">
        We aren&apos;t agents for email, but email for agents.
      </p>
      <div className="flex w-full gap-8">
        <div className="flex flex-col w-full lg:w-5/12">
          {FEATURES.map((feature, index) => (
            <div
              key={index}
              className={cn(
                "p-5 flex flex-col gap-4 cursor-pointer transition-colors",
                activeFeature === index ? "bg-[#27272A]" : "",
              )}
              onClick={() => setActiveFeature(index)}
            >
              <div className="flex gap-4 items-center">
                {feature.icon}
                <p className="text-xl font-medium leading-[1]">
                  {feature.title}
                </p>
              </div>
              {activeFeature === index && (
                <p className="text-lg font-normal text-[#A1A1AA] leading-[1.5]">
                  {feature.description}
                </p>
              )}
            </div>
          ))}
        </div>
        <div className="hidden md:flex w-7/12 bg-[#18181B] border border-[#303036]"></div>
      </div>
    </section>
  );
};

export default Features;
