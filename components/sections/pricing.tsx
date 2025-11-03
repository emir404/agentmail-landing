import { CheckIcon } from "lucide-react";
import React from "react";
import { Button } from "../ui/button";

const Pricing = () => {
  return (
    <section className="w-full py-12 md:py-12 lg:py-24 px-12 md:px-12 lg:px-24 flex flex-col items-center gap-4 md:gap-8 lg:gap-12 overflow-hidden relative border-[#71717A] border">
      <div className="flex flex-col items-center gap-4 md:gap-5 lg:gap-6">
        <h2 className="font-semibold text-5xl leading-[1] tracking-tight max-w-xl">
          Pricing
        </h2>
        <p className="text-base md:text-lg text-center max-w-lg leading-[1.5] text-[#A1A1AA]">
          Transparent pricing that scales with you.
        </p>
      </div>

      <div className="flex flex-col gap-6 w-full">
        <div className="flex lg:flex-row flex-col w-full gap-6">
          <div className="w-full flex flex-col p-6 gap-6 border border-[#303036]">
            <div className="flex flex-col gap-3">
              <p className="font-medium text-xl leading-[1]">Playground</p>
              <p className="text-base font-normal leading-[1] text-[#a1a1aa]">
                Perfect for getting started
              </p>
            </div>
            <p className="text-3xl font-semibold leading-[1]">Free</p>
            <div className="flex flex-col gap-3 h-full mb-12">
              <div className="flex gap-2 items-center text-[#E4E4E7]">
                <CheckIcon className="w-4 h-4" />
                <p className="text-base font-normal leading-[1.25]">
                  3 inboxes
                </p>
              </div>
              <div className="flex gap-2 items-center text-[#E4E4E7]">
                <CheckIcon className="w-4 h-4" />
                <p className="text-base font-normal leading-[1.25]">
                  3k Emails
                </p>
              </div>
              <div className="flex gap-2 items-center text-[#E4E4E7]">
                <CheckIcon className="w-4 h-4" />
                <p className="text-base font-normal leading-[1.25]">
                  3GB Storage
                </p>
              </div>
            </div>
            <Button variant={"secondary"}>Get Started</Button>
          </div>
          <div className="w-full flex flex-col p-6 gap-6 border border-[#303036]">
            <div className="flex flex-col gap-3">
              <p className="font-medium text-xl leading-[1]">Developer</p>
              <p className="text-base font-normal leading-[1] text-[#a1a1aa]">
                For individual developers
              </p>
            </div>
            <p className="text-3xl font-semibold leading-[1]">$20/month</p>
            <div className="flex flex-col gap-3 h-full mb-12">
              <div className="flex gap-2 items-center text-[#E4E4E7]">
                <CheckIcon className="w-4 h-4" />
                <p className="text-base font-normal leading-[1.25]">
                  10 inboxes
                </p>
              </div>
              <div className="flex gap-2 items-center text-[#E4E4E7]">
                <CheckIcon className="w-4 h-4" />
                <p className="text-base font-normal leading-[1.25]">
                  10k Emails
                </p>
              </div>
              <div className="flex gap-2 items-center text-[#E4E4E7]">
                <CheckIcon className="w-4 h-4" />
                <p className="text-base font-normal leading-[1.25]">
                  10GB Storage
                </p>
              </div>
              <div className="flex gap-2 items-center text-[#E4E4E7]">
                <CheckIcon className="w-4 h-4" />
                <p className="text-base font-normal leading-[1.25]">
                  10 Domains
                </p>
              </div>
              <div className="flex gap-2 items-center text-[#E4E4E7]">
                <CheckIcon className="w-4 h-4" />
                <p className="text-base font-normal leading-[1.25]">
                  API Access
                </p>
              </div>
            </div>
            <Button variant={"secondary"}>Get Started</Button>
          </div>
          <div className="w-full flex flex-col p-6 gap-6 border border-[#303036] bg-[#FAFAFA]">
            <div className="flex flex-col gap-3">
              <p className="font-medium text-xl leading-[1] text-[#3F3F46]">
                Startup
              </p>
              <p className="text-base font-normal leading-[1] text-[#71717A]">
                For large-scale operations
              </p>
            </div>
            <p className="text-3xl font-semibold leading-[1] text-[#27272A]">
              $200/month
            </p>
            <div className="flex flex-col gap-3 h-full mb-12">
              <div className="flex gap-2 items-center text-[#27272A]">
                <CheckIcon className="w-4 h-4" />
                <p className="text-base font-normal leading-[1.25]">
                  100 inboxes
                </p>
              </div>
              <div className="flex gap-2 items-center text-[#27272A]">
                <CheckIcon className="w-4 h-4" />
                <p className="text-base font-normal leading-[1.25]">
                  100k emails sent & received
                </p>
              </div>
              <div className="flex gap-2 items-center text-[#27272A]">
                <CheckIcon className="w-4 h-4" />
                <p className="text-base font-normal leading-[1.25]">
                  100GB Storage
                </p>
              </div>
              <div className="flex gap-2 items-center text-[#27272A]">
                <CheckIcon className="w-4 h-4" />
                <p className="text-base font-normal leading-[1.25]">
                  100 Domains
                </p>
              </div>
              <div className="flex gap-2 items-center text-[#27272A]">
                <CheckIcon className="w-4 h-4" />
                <p className="text-base font-normal leading-[1.25]">
                  Priority support
                </p>
              </div>
            </div>
            <Button variant={"secondary"}>Get Started</Button>
          </div>
        </div>
        <div className="w-full p-6 flex lg:flex-row flex-col gap-8 lg:gap-64 border border-[#303036]">
          <div className="flex flex-col justify-between">
            <div className="flex flex-col gap-3">
              <p className="font-medium text-xl leading-[1]">Enterprise</p>
              <p className="text-base font-normal leading-[1] text-[#a1a1aa]">
                Tailored for your needs
              </p>
            </div>
            <p className="text-3xl leading-[1] font-semibold lg:mb-3 mt-6 lg:mt-0">
              Custom
            </p>
          </div>
          <div className="flex flex-col w-full">
            <div className="flex w-full gap-6 mb-10 lg:flex-row flex-col">
              <div className="flex flex-col gap-5 w-fit">
                <div className="flex gap-2 items-center text-[#E4E4E7]">
                  <CheckIcon className="w-4 h-4" />
                  <p className="text-base font-normal leading-[1.25]">
                    Custom volume pricing
                  </p>
                </div>
                <div className="flex gap-2 items-center text-[#E4E4E7]">
                  <CheckIcon className="w-4 h-4" />
                  <p className="text-base font-normal leading-[1.25]">
                    White-label solutions
                  </p>
                </div>
                <div className="flex gap-2 items-center text-[#E4E4E7]">
                  <CheckIcon className="w-4 h-4" />
                  <p className="text-base font-normal leading-[1.25]">
                    24/7 dedicated support
                  </p>
                </div>
              </div>
              <div className="flex flex-col gap-5 w-fit">
                <div className="flex gap-2 items-center text-[#E4E4E7]">
                  <CheckIcon className="w-4 h-4" />
                  <p className="text-base font-normal leading-[1.25]">
                    Flexible subscription plans
                  </p>
                </div>
                <div className="flex gap-2 items-center text-[#E4E4E7]">
                  <CheckIcon className="w-4 h-4" />
                  <p className="text-base font-normal leading-[1.25]">
                    Analytics and reporting tools
                  </p>
                </div>
                <div className="flex gap-2 items-center text-[#E4E4E7]">
                  <CheckIcon className="w-4 h-4" />
                  <p className="text-base font-normal leading-[1.25]">
                    Onboarding and training services
                  </p>
                </div>
              </div>
              <div className="flex flex-col gap-5 w-fit">
                <div className="flex gap-2 items-center text-[#E4E4E7]">
                  <CheckIcon className="w-4 h-4" />
                  <p className="text-base font-normal leading-[1.25]">
                    Seamless integration options
                  </p>
                </div>
                <div className="flex gap-2 items-center text-[#E4E4E7]">
                  <CheckIcon className="w-4 h-4" />
                  <p className="text-base font-normal leading-[1.25]">
                    Mobile optimization features
                  </p>
                </div>
                <div className="flex gap-2 items-center text-[#E4E4E7]">
                  <CheckIcon className="w-4 h-4" />
                  <p className="text-base font-normal leading-[1.25]">
                    User feedback and improvement loops
                  </p>
                </div>
              </div>
            </div>
            <Button variant={"secondary"}>Book a call</Button>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Pricing;
