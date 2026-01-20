interface SkeletonBoxProps {
	width?: string | number;
	height?: string | number;
	animationScale?: number;
	className?: string;
	rounded?: boolean | string;
}

export function SkeletonBox({
	width = "100%",
	height = "1rem",
	animationScale = 1.05,
	className = "",
	rounded = true,
}: SkeletonBoxProps) {
	const widthStyle = typeof width === "number" ? `${width}px` : width;
	const heightStyle = typeof height === "number" ? `${height}px` : height;
	const roundedClass =
		typeof rounded === "boolean" ? (rounded ? "rounded" : "") : rounded;

	return (
		<div
			className={`bg-gray-200 animate-pulse ${roundedClass} ${className}`}
			style={{
				width: widthStyle,
				height: heightStyle,
				transform: `scale(${animationScale})`,
			}}
		/>
	);
}
