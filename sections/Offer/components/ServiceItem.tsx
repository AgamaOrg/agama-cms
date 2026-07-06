import type { ServiceRow } from "../servicesData";
import MediaFrame from "./MediaFrame";
import { LineArtLaptop } from "./ServiceDecorations";

type ServiceItemProps = {
	service: ServiceRow;
	index: number;
};

export default function ServiceItem({ service, index }: ServiceItemProps) {
	return (
		<li className={`relative w-full sr-child sr-child--${index + 2}`}>
			<div className="relative grid items-center gap-8 lg:min-h-80 lg:grid-cols-[minmax(0,1fr)_minmax(0,1fr)]">
				{service.imagePosition === "left" ? (
					<>
						<div className="relative z-10 flex justify-center lg:justify-self-start">
							<FrameForService service={service} />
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
							<FrameForService service={service} />
						</div>
					</>
				)}
			</div>

			<span className="pointer-events-none absolute left-1/2 top-1/2 hidden h-4 w-4 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#46da21] shadow-[0_0_0_8px_rgba(255,255,255,0.95)] lg:block" />
		</li>
	);
}

function FrameForService({ service }: { service: ServiceRow }) {
	if (service.media.kind === "photo") {
		return (
			<MediaFrame accent={service.media.frameColor ?? "#ffad4d"} rotationClass={service.media.rotationClass}>
				<div className="h-full w-full bg-zinc-300" />
			</MediaFrame>
		);
	}

	return (
		<MediaFrame accent={service.media.frameColor ?? "#ece4d6"} rotationClass={service.media.rotationClass} neutral>
			<div className="h-full w-full bg-zinc-300" />
		</MediaFrame>
	);
}