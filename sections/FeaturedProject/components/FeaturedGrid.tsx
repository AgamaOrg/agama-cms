import ProjectCard from "@/components/ui/ProjectCard";
import type { FeaturedProjectItem } from "./featuredData";

type FeaturedGridProps = {
	items: FeaturedProjectItem[];
};

export default function FeaturedGrid({ items }: FeaturedGridProps) {
	const marqueeGroups = [items, items];

	return (
		<div className="featured-marquee sr-child sr-child--3" aria-label="Featured projects marquee">
			<div className="featured-marquee-track">
				{marqueeGroups.map((group, groupIndex) => (
					<div key={`group-${groupIndex}`} className="featured-grid featured-grid--marquee" aria-hidden={groupIndex === 1}>
						{group.map((item) => (
							<div key={`${item.id}-${groupIndex}`} className={`featured-item featured-item--${item.size}`}>
								<ProjectCard
									title={item.title}
									src={item.src}
									variant={item.size === "large" ? "wide" : "default"}
									href="/projects"
									priority={item.id === 1 && groupIndex === 0}
									sizes={item.size === "large" ? "(min-width:1024px) 60vw, 100vw" : "(max-width:640px) 100vw, 50vw"}
									interactive={groupIndex === 0}
								/>
							</div>
						))}
					</div>
				))}
			</div>
		</div>
	);
}