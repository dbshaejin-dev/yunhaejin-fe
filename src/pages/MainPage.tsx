import { useActiveLocation } from "@entities/weather";
import type { LocationInfo } from "@shared/model";
import { SideLayout } from "@shared/ui";
import { LocationSearchSection } from "@widgets/locationSearch";
import { WeatherInfoSection } from "@widgets/weather";
import { useState } from "react";

export function MainPage() {
	// 사용자가 선택한 위치 정보 (단일 소스)
	const [selectedLocationInfo, setSelectedLocationInfo] =
		useState<LocationInfo>();

	const { lat, lon, currentLat, currentLon, isLoading, error } =
		useActiveLocation({
			selectedCoordinates: selectedLocationInfo?.coordinates,
		});

	return (
		<SideLayout>
			<SideLayout.Sidebar>
				<LocationSearchSection
					selectedLocationInfo={selectedLocationInfo}
					setSelectedLocationInfo={setSelectedLocationInfo}
					currentLat={currentLat}
					currentLon={currentLon}
					isLoading={isLoading}
					error={error}
				/>
			</SideLayout.Sidebar>
			<SideLayout.Content>
				<WeatherInfoSection
					lat={lat}
					lon={lon}
					locationInfo={selectedLocationInfo}
				/>
			</SideLayout.Content>
		</SideLayout>
	);
}

export default MainPage;
