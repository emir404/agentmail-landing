import React from "react";
import Hero from "@/components/sections/hero";
import Header from "@/components/sections/header";
import Separator from "@/components/sections/separator";
import Features from "@/components/sections/features";
import UseCases from "@/components/sections/use_cases";
import Pricing from "@/components/sections/pricing";
import Footer from "@/components/sections/footer";

const Page = () => {
  return (
    <div className="m-0 p-0 w-full h-full p-0 sm:p-2 md:p-4 lg:p-6">
      <div className="flex flex-col w-full">
        <Header />
        <Hero />
        <Separator />
        <Features />
        <Separator />
        <UseCases />
        <Separator />
        <Pricing />
        <Separator />
        <Footer />
      </div>
    </div>
  );
};

export default Page;
