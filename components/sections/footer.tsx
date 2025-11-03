import React from "react";
import { LogoFull } from "../ui/logo";
import Link from "next/link";
import Image from "next/image";

const Footer = () => {
  return (
    <section className="w-full py-12 md:py-12 lg:py-24 px-12 md:px-12 lg:px-24 flex flex-col gap-12 md:gap-16 lg:gap-32 overflow-hidden relative border-[#71717A] border">
      <div className="w-full flex lg:flex-row flex-col">
        <div className="left-0 bottom-0 w-full absolute -z-10">
          <Image
            src="/asci_4.svg"
            alt="Ascii Art"
            width={1200}
            height={1200}
            className="w-full"
          />
        </div>
        <div className="flex flex-col gap-6">
          <LogoFull className="w-64" />
          <p className="text-[#E4E4E7] text-2xl font-medium leading-[1.1]">
            Email infrastructure
            <br></br>
            for AI agents
          </p>
          <Link href={"https://trust.delve.co/agentmail"} target="_blank">
            <Image src="/delve.svg" alt="SOC2 Type 1" width={80} height={80} />
          </Link>
        </div>
        <div className="w-full flex lg:justify-end items-start mt-12 lg:mt-0 gap-24">
          <div className="flex flex-col gap-3">
            <p className="text-base font-mono font-medium text-[#A1A1AA] uppercase">
              Navigation
            </p>
            <Link className="text-xl font-medium text-[#E4E4E7]" href={"/"}>
              Home
            </Link>
            <Link
              className="text-xl font-medium text-[#E4E4E7]"
              href={"#features"}
            >
              Features
            </Link>
            <Link
              className="text-xl font-medium text-[#E4E4E7]"
              href={"#use-cases"}
            >
              Use cases
            </Link>
            <Link
              className="text-xl font-medium text-[#E4E4E7]"
              href={"/pricing"}
            >
              Pricing
            </Link>
            <Link className="text-xl font-medium text-[#E4E4E7]" href={"/docs"}>
              Docs
            </Link>
          </div>
          <div className="flex flex-col gap-3">
            <p className="text-base font-mono font-medium text-[#A1A1AA] uppercase">
              Social
            </p>
            <div className="flex gap-4">
              <Link
                className="text-xl font-medium text-[#E4E4E7]"
                href={"https://x.com/agentmail"}
                target="_blank"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    d="M13.969 10.1571L22.7069 0H20.6363L13.0491 8.81931L6.9893 0H0L9.16366 13.3364L0 23.9877H2.07073L10.083 14.6742L16.4826 23.9877H23.4719L13.9684 10.1571H13.969ZM11.1328 13.4538L10.2043 12.1258L2.81684 1.55881H5.99736L11.9592 10.0867L12.8876 11.4147L20.6373 22.4998H17.4567L11.1328 13.4544V13.4538Z"
                    fill="#E4E4E7"
                  />
                </svg>
              </Link>

              <Link
                className="text-xl font-medium text-[#E4E4E7]"
                href={"https://www.linkedin.com/company/agentmailto/"}
                target="_blank"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g clipPath="url(#clip0_105_3403)">
                    <path
                      d="M20.4491 20.4495H16.8931V14.8804C16.8931 13.5525 16.8694 11.8429 15.0436 11.8429C13.1915 11.8429 12.9081 13.2899 12.9081 14.7838V20.4491H9.35213V8.99697H12.7658V10.562H12.8137C13.1553 9.97787 13.649 9.49732 14.2421 9.17154C14.8353 8.84577 15.5057 8.68697 16.1819 8.71206C19.7861 8.71206 20.4506 11.0828 20.4506 14.167L20.4491 20.4495ZM5.33963 7.43162C4.19991 7.43181 3.27581 6.508 3.27562 5.36828C3.27544 4.22856 4.19916 3.30447 5.33887 3.30428C6.47859 3.304 7.40269 4.22781 7.40287 5.36753C7.40297 5.91484 7.18566 6.43978 6.79872 6.82687C6.41179 7.21396 5.88694 7.4315 5.33963 7.43162ZM7.11769 20.4496H3.55791V8.99697H7.11759V20.4495L7.11769 20.4496ZM22.2219 0.00174674H1.77103C0.804469 -0.00912826 0.0118125 0.765153 0 1.73172V22.2679C0.0114375 23.235 0.804 24.01 1.77094 23.9999H22.2219C23.1909 24.0119 23.9866 23.2368 24 22.2679V1.73012C23.9862 0.761684 23.1905 -0.0125033 22.2219 0.00015299"
                      fill="#E4E4E7"
                    />
                  </g>
                  <defs>
                    <clipPath id="clip0_105_3403">
                      <rect width="24" height="24" fill="white" />
                    </clipPath>
                  </defs>
                </svg>
              </Link>

              <Link
                className="text-xl font-medium text-[#E4E4E7]"
                href={"https://www.ycombinator.com/companies/agentmail"}
                target="_blank"
              >
                <svg
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <g clipPath="url(#clip0_105_3405)">
                    <path d="M24 0H0V24H24V0Z" fill="#E4E4E7" />
                    <path
                      d="M11.1937 13.57L7.07422 5.85303H8.95686L11.3801 10.7367C11.4173 10.8237 11.4608 10.9138 11.5105 11.007C11.5602 11.1002 11.6037 11.1965 11.641 11.2959C11.6659 11.3332 11.6845 11.3674 11.6969 11.3984C11.7094 11.4295 11.7218 11.4575 11.7342 11.4823C11.7964 11.6066 11.8523 11.7277 11.902 11.8458C11.9517 11.9638 11.9952 12.0726 12.0325 12.172C12.1319 11.9607 12.2406 11.7339 12.3587 11.4916C12.4767 11.2493 12.5979 10.9977 12.7221 10.7367L15.1826 5.85303H16.9348L12.7781 13.6632V18.6401H11.1937V13.57Z"
                      fill="#18181B"
                    />
                  </g>
                  <defs>
                    <clipPath id="clip0_105_3405">
                      <rect width="24" height="24" fill="white" />
                    </clipPath>
                  </defs>
                </svg>
              </Link>
            </div>
          </div>
        </div>
      </div>
      <div className="flex flex-col gap-3">
        <p className="text-base font-normal text-[#a1a1aa]">
          © {new Date().getFullYear()} AgentMail, Inc. All rights reserved.
        </p>
        <div className="flex gap-2">
          <Link
            href="/privacy-policy"
            className="text-base font-normal text-[#a1a1aa]"
          >
            Privacy Policy
          </Link>
          <p className="text-base font-normal text-[#a1a1aa]">・</p>
          <Link href="/tos" className="text-base font-normal text-[#a1a1aa]">
            Terms of Service
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Footer;
