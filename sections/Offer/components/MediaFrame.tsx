import type { ReactNode } from "react";

type MediaFrameProps = {
	children: ReactNode;
	accent: string;
	rotationClass?: string;
	neutral?: boolean;
};

export default function MediaFrame({ children, accent, rotationClass, neutral = false }: MediaFrameProps) {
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