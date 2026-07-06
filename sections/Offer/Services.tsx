"use client";

import Button from "@/components/ui/Button";
import { useScrollReveal } from "@/hooks/useScrollReveal";
import { Badge } from "./components/ServiceDecorations";
import ServiceItem from "./components/ServiceItem";
import { eyebrow, heading, services } from "./servicesData";

export default function Services() {
  const [ref, isRevealed] = useScrollReveal<HTMLElement>();

  return (
    <section
      ref={ref}
      id="services"
      className={`relative overflow-hidden bg-white px-6 py-16 text-zinc-950 sm:px-8 lg:px-12 lg:py-24 scroll-reveal${isRevealed ? " revealed" : ""}`}
    >
      <div className="mx-auto w-full max-w-7xl">
        <header className="mx-auto max-w-3xl text-center sr-child sr-child--1">
          <p className="text-[0.68rem] font-semibold tracking-[0.5em] text-[#f5a55c]">
            {eyebrow}
          </p>
          <h2 className="mt-2 text-[clamp(36px,4.2vw,54px)] font-extrabold leading-[0.95] tracking-[-0.04em] text-zinc-900">
            {heading}
          </h2>
        </header>

        <div className="relative mt-14 lg:mt-20">
          <div className="pointer-events-none absolute inset-y-0 left-1/2 hidden w-px -translate-x-1/2 bg-zinc-300/90 lg:block" />
          <div className="pointer-events-none absolute left-1/2 top-0 hidden -translate-x-1/2 -translate-y-1/2 lg:block">
            <Badge />
          </div>
          <div className="pointer-events-none absolute left-1/2 bottom-24 hidden -translate-x-1/2 translate-y-1/2 lg:block">
            <Badge />
          </div>

          <ol className="space-y-12 lg:space-y-16">
            {services.map((service, i) => (
              <ServiceItem key={service.number} service={service} index={i} />
            ))}
          </ol>

          <div className="relative mt-52 flex justify-center lg:mt-72">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute left-1/2 top-1/2 h-28 w-[20rem] -translate-x-1/2 -translate-y-1/2 bg-white"
            />
            <Button className="relative z-10 px-7 py-3 text-[0.58rem] tracking-[0.42em]" type="button">
              see all services
            </Button>
          </div>
        </div>
      </div>
    </section>
  );
}

