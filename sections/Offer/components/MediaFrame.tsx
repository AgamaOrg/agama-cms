import type { ReactNode } from "react";

type MediaFrameProps = {
	children: ReactNode;
};

export default function MediaFrame({ children }: MediaFrameProps) {
	return (
		<div className="relative w-full overflow-hidden rounded-[1.2rem] bg-zinc-100 shadow-[0_14px_30px_rgba(17,22,29,0.12)]">
			<div className="relative aspect-[1.12/0.92] overflow-hidden rounded-[1.2rem] bg-zinc-100">
				{children}
			</div>
		</div>
	);
}