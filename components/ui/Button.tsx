import type {
	AnchorHTMLAttributes,
	ButtonHTMLAttributes,
	ReactNode,
} from "react";

type SharedProps = {
	children: ReactNode;
	className?: string;
};

type AnchorButtonProps = SharedProps &
	Omit<AnchorHTMLAttributes<HTMLAnchorElement>, "children" | "className"> & {
		href: string;
	};

type NativeButtonProps = SharedProps &
	Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className"> & {
		href?: undefined;
	};

type ButtonProps = AnchorButtonProps | NativeButtonProps;

const baseClasses =
	"inline-flex items-center justify-center rounded-full bg-black px-6 py-3 text-[0.625rem] font-semibold uppercase tracking-[0.38em] text-white shadow-[0_18px_35px_rgba(0,0,0,0.18)] cursor-pointer transition-all duration-300 hover:-translate-y-1 hover:scale-[1.03] hover:bg-zinc-800 hover:shadow-[0_24px_48px_rgba(0,0,0,0.32)] active:translate-y-0 active:scale-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 focus-visible:ring-offset-2";

export default function Button(props: ButtonProps) {
	const { children, className = "", ...rest } = props;
	const mergedClassName = `${baseClasses} ${className}`.trim();

	if ("href" in props) {
		const { href, target, rel, ...anchorProps } = rest as AnchorButtonProps;

		return (
			<a href={href} target={target} rel={rel} className={mergedClassName} {...anchorProps}>
				{children}
			</a>
		);
	}

	return (
		<button type="button" className={mergedClassName} {...(rest as NativeButtonProps)}>
			{children}
		</button>
	);
}
