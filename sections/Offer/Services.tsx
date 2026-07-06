"use client";

import Button from "@/components/ui/Button";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import ServiceItem from "./components/ServiceItem";
import { eyebrow, heading, services } from "./components/servicesData";

export default function Services() {
  const [ref, isRevealed] = useScrollReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      id="services"
      className={`relative overflow-hidden bg-[#fcf9f8] px-6 py-12 text-zinc-950 sm:px-8 lg:px-12 lg:py-16 scroll-reveal${isRevealed ? " revealed" : ""}`}
    >
      <div className="mx-auto w-full max-w-[1180px]">
        <header className="max-w-[30rem] text-left sr-child sr-child--1 whitespace-pre-line">
          <p className="text-[0.68rem] font-extrabold tracking-[0.5em] text-[#f5a341]">
            {eyebrow}
          </p>
          <h2 className="mt-3 text-[clamp(34px,4.5vw,54px)] font-extrabold leading-[0.95] tracking-[-0.04em] text-[#202124]">
            {heading}
          </h2>
        </header>

        <div className="mt-10 lg:mt-12">
          <ol className="space-y-12 lg:space-y-16 text-[#202124]">
            {services.map((service, i) => (
              <ServiceItem key={service.number} service={service} index={i} />
            ))}
          </ol>

          <div className="mt-12 flex justify-center lg:mt-16">
            <Button className="px-7 py-3 text-[0.58rem] tracking-[0.42em]" type="button">
              SEE ALL SERVICES
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

