import Image from "next/image";
import type { ServiceRow } from "./servicesData";
import MediaFrame from "./MediaFrame";

type ServiceItemProps = {
	service: ServiceRow;
	index: number;
};

export default function ServiceItem({ service, index }: ServiceItemProps) {
	const isImageLeft = service.imagePosition === "left";
	return (
		<li className={`sr-child sr-child--${index + 2} group`}>
			<div className={`offer-service-grid ${isImageLeft ? "offer-service-grid--flip" : ""}`}>
				<div className="offer-service-copy">
					<p className="offer-service-number">{service.number}</p>
					<h3 className="offer-service-title">{service.title}</h3>
					<p className="offer-service-description">{service.description}</p>
					<a className="offer-service-link" href="#">
						LEARN MORE
						<span aria-hidden="true">→</span>
					</a>
				</div>

				<div className="offer-service-media">
					<MediaFrame>
						<Image
							src={service.media.src}
							alt={service.media.alt}
							fill
							sizes="(min-width: 1024px) 38vw, 100vw"
							className={`object-cover grayscale transition duration-300 group-hover:grayscale-0 ${index === 0 ? "object-[center_35%]" : index === 1 ? "object-[center_40%]" : "object-[center_30%]"}`}
						/>
					</MediaFrame>
				</div>
			</div>
		</li>
	);
}
