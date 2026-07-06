import ProjectCard from "@/components/ui/ProjectCard";
import type { FeaturedProjectItem } from "./featuredData";

type FeaturedGridProps = {
	items: FeaturedProjectItem[];
};

export default function FeaturedGrid({ items }: FeaturedGridProps) {
	return (
		<div className="featured-grid sr-child sr-child--3" role="list">
			{items.map((item) => (
				<div key={item.id} role="listitem" className={`featured-item featured-item--${item.size}`}>
					<ProjectCard
						title={item.title}
						src={item.src}
						variant={item.size === "large" ? "wide" : "default"}
						priority={item.id === 1}
						sizes={item.size === "large" ? "(min-width:1024px) 60vw, 100vw" : "(max-width:640px) 100vw, 50vw"}
					/>
				</div>
			))}
		</div>
	);
}