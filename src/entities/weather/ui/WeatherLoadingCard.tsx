import { SkeletonBox } from "@shared/ui";

export interface WeatherLoadingCardProps {
	forecastCount?: number;
}

export function WeatherLoadingCard({
	forecastCount = 8,
}: WeatherLoadingCardProps) {
	return (
		<div className="flex flex-col gap-6 bg-white p-4 rounded-lg shadow-md w-full max-w-full">
			<div className="flex flex-col gap-1 items-center">
				<SkeletonBox width={120} height={60} className="mb-2" />
				<SkeletonBox width={150} height={28} />
				<SkeletonBox width={180} height={24} />
			</div>
			<div className="flex flex-col gap-3">
				<div className="flex gap-4 overflow-x-auto pb-2">
					{Array.from({ length: forecastCount }).map((_, index: number) => (
						<div
							key={`hourly-forecast-${index.toString()}`}
							className="shrink-0 text-center min-w-[60px]"
						>
							<SkeletonBox width={60} height={80} />
						</div>
					))}
				</div>
			</div>
		</div>
	);
}
