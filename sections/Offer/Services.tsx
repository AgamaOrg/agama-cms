"use client";

import Button from "@/components/ui/Button";
import { useScrollReveal } from "@/hooks/useScrollReveal";

type ServiceRow = {
  number: string;
  title: string;
  description: string;
  imagePosition: "left" | "right";
  hasSupplementalIllustration?: boolean;
  media: {
    src: string;
    alt: string;
    kind: "photo" | "illustration";
    frameColor?: string;
    rotationClass?: string;
    innerRotationClass?: string;
  };
  copyOffsetClassName?: string;
  mediaOffsetClassName?: string;
};

const eyebrow = "CAPABILITIES";
const heading = "Services we provide";

const services: ServiceRow[] = [
  {
    number: "01.",
    title: "service 1 here",
    description:
      "service desc here blablablablablablablablablablabla blablabla blablablablabla",
    media: {
      src: "/placeholder-1.jpg",
      alt: "Service 1 preview placeholder",
      kind: "photo",
      frameColor: "#ffad4d",
      rotationClass: "rotate-[4deg]",
      innerRotationClass: "-rotate-[2deg]",
    },
    imagePosition: "right",
    copyOffsetClassName: "lg:pt-2",
    mediaOffsetClassName: "lg:pt-0",
  },
  {
    number: "02.",
    title: "service 2 here",
    description:
      "service desc here blablablablablablablablablablabla blablabla blablablablabla",
    imagePosition: "left",
    hasSupplementalIllustration: true,
    media: {
      src: "/placeholder-2.jpg",
      alt: "Service 2 preview placeholder",
      kind: "photo",
      frameColor: "#7ea7ff",
      rotationClass: "-rotate-[3deg]",
      innerRotationClass: "rotate-[1deg]",
    },
    copyOffsetClassName: "lg:pt-14 lg:justify-self-end",
  },
  {
    number: "03.",
    title: "service 3 here",
    description:
      "service desc here blablablablablablablablablablabla blablabla blablablablabla",
    media: {
      src: "/placeholder-3.jpg",
      alt: "Service 3 preview placeholder",
      kind: "photo",
      frameColor: "#3de318",
      rotationClass: "-rotate-[4deg]",
      innerRotationClass: "rotate-[2deg]",
    },
    imagePosition: "right",
    copyOffsetClassName: "lg:pt-16",
    mediaOffsetClassName: "lg:pt-8",
  },
];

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
              <li key={service.number} className={`relative w-full sr-child sr-child--${i + 2}`}>
                <div className="relative grid items-center gap-8 lg:min-h-80 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
                  {service.imagePosition === "left" ? (
                    <>
                      <div className="relative z-10 flex justify-center lg:justify-self-start">
                        {service.media.kind === "photo" ? (
                          <MediaFrame
                            accent={service.media.frameColor ?? "#ffad4d"}
                            rotationClass={service.media.rotationClass}
                          >
                              <div className="h-full w-full bg-zinc-300" />
                          </MediaFrame>
                        ) : (
                          <MediaFrame
                            accent={service.media.frameColor ?? "#ece4d6"}
                            rotationClass={service.media.rotationClass}
                            neutral
                          >
                              <div className="h-full w-full bg-zinc-300" />
                          </MediaFrame>
                        )}
                      </div>

                      <div
                        className={`relative z-10 max-w-88 text-left ${service.copyOffsetClassName ?? ""}`.trim()}
                      >
                        <p className="text-[clamp(3.35rem,6vw,4.75rem)] font-light leading-none -tracking-widest text-zinc-300">
                          {service.number}
                        </p>
                        <h3 className="mt-2 whitespace-nowrap text-[clamp(1.45rem,2.2vw,2rem)] font-semibold leading-tight tracking-tighter text-zinc-900">
                          {service.title}
                        </h3>
                        <p className="mt-2 max-w-72 text-[0.72rem] leading-4 text-zinc-500 sm:max-w-76">
                          {service.description}
                        </p>
                        {service.hasSupplementalIllustration ? (
                          <div className="mt-8 hidden lg:block">
                            <LineArtLaptop />
                          </div>
                        ) : null}
                      </div>
                    </>
                  ) : (
                    <>
                      <div
                        className={`relative z-10 max-w-88 text-left ${service.copyOffsetClassName ?? ""}`.trim()}
                      >
                        <p className="text-[clamp(3.35rem,6vw,4.75rem)] font-light leading-none -tracking-widest text-zinc-300">
                          {service.number}
                        </p>
                        <h3 className="mt-2 whitespace-nowrap text-[clamp(1.45rem,2.2vw,2rem)] font-semibold leading-tight tracking-tighter text-zinc-900">
                          {service.title}
                        </h3>
                        <p className="mt-2 max-w-72 text-[0.72rem] leading-4 text-zinc-500 sm:max-w-76">
                          {service.description}
                        </p>
                        {service.hasSupplementalIllustration ? (
                          <div className="mt-8 hidden lg:block">
                            <LineArtLaptop />
                          </div>
                        ) : null}
                      </div>

                      <div className="relative z-10 flex justify-center lg:justify-self-end">
                        {service.media.kind === "photo" ? (
                          <MediaFrame
                            accent={service.media.frameColor ?? "#ffad4d"}
                            rotationClass={service.media.rotationClass}
                          >
                              <div className="h-full w-full bg-zinc-300" />
                          </MediaFrame>
                        ) : (
                          <MediaFrame
                            accent={service.media.frameColor ?? "#ece4d6"}
                            rotationClass={service.media.rotationClass}
                            neutral
                          >
                            <div className="h-full w-full bg-zinc-300" />
                          </MediaFrame>
                        )}
                      </div>
                    </>
                  )}
                </div>

                <span className="pointer-events-none absolute left-1/2 top-1/2 hidden h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#46da21] shadow-[0_0_0_8px_rgba(255,255,255,0.95)] lg:block" />
              </li>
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

function LineArtLaptop() {
  return (
    <svg
      viewBox="0 0 700 420"
      className="h-auto w-full max-w-[24rem] text-zinc-300"
      fill="none"
      aria-hidden="true"
    >
      <path d="M130 128h392l-18 158H112l18-158Z" stroke="currentColor" strokeWidth="3.5" />
      <path d="M84 312h460l112 38H196L84 312Z" stroke="currentColor" strokeWidth="3.5" />
      <path d="M230 328h116l-22 28h-94l0-28Z" stroke="currentColor" strokeWidth="3.5" />
      <path d="M306 150h142l-4 110H288l18-110Z" stroke="currentColor" strokeWidth="3.5" />
      <circle cx="375" cy="137" r="5" fill="currentColor" />
      <path d="M166 286h145l-24 36H142l24-36Z" stroke="currentColor" strokeWidth="2.5" />
    </svg>
  );
}

function Badge() {
  return (
    <div className="flex h-8 w-8 items-center justify-center rounded-full border border-black/10 bg-[radial-gradient(circle_at_top_left,#9d7dff_0%,#6a39ff_52%,#2d0f7a_100%)] text-[0.7rem] font-semibold text-white shadow-[0_10px_30px_rgba(93,55,255,0.35)]">
      Z
    </div>
  );
}

function MediaFrame({
  children,
  accent,
  rotationClass,
  neutral = false,
}: {
  children: React.ReactNode;
  accent: string;
  rotationClass?: string;
  neutral?: boolean;
}) {
  return (
    <div className={`relative w-full max-w-76 ${rotationClass ?? ""}`.trim()}>
      {!neutral ? (
        <div
          aria-hidden="true"
          className="absolute inset-0 translate-x-3 translate-y-3 rounded-[2.2rem]"
          style={{ backgroundColor: accent }}
        />
      ) : (
        <div
          aria-hidden="true"
          className="absolute inset-0 translate-x-2 translate-y-2 rounded-[2.2rem] border border-[#eee4d6] bg-white/80"
        />
      )}
      <div className="relative aspect-[1.05/1] overflow-hidden rounded-[2.2rem] border border-black/5 bg-zinc-100 shadow-[0_22px_50px_rgba(15,23,42,0.16)]">
        {children}
      </div>
    </div>
  );
}

