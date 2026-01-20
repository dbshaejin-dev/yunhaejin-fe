import type { LocationInfo } from "@shared/model";
import { create } from "zustand";
import { createJSONStorage, persist } from "zustand/middleware";
import { applyMaxLimit, isSameLocation } from "../lib/utils/favoriteUtils";

export interface Favorite extends LocationInfo {
	id: string;
	alias: string;
}

//MAP과 고민했지만 경량 데이터라 그냥 짧은 것으로 감
interface FavoriteStore {
	favorites: Favorite[];
	addFavorite: (favorite: Favorite) => void;
	removeFavorite: (id: string) => void;
	findFavoriteByLocation: (locationInfo: LocationInfo) => Favorite | undefined;
	getFavoriteById: (id: string) => Favorite | undefined;
}

const STORAGE_KEY = "favorite-locations";

export const useFavoriteStore = create<FavoriteStore>()(
	persist(
		(set, get) => ({
			favorites: [],
			addFavorite: (favorite) => {
				set((state) => {
					// 중복 체크: fullPath로 이미 추가된 위치인지 확인
					const isAlreadyFavorite = state.favorites.some((f) =>
						isSameLocation(f, favorite),
					);

					if (isAlreadyFavorite) {
						return state; // 이미 있으면 변경하지 않음
					}

					// 최대 개수 제한 적용
					const favoritesWithLimit = applyMaxLimit(state.favorites, favorite);

					return {
						favorites: favoritesWithLimit,
					};
				});
			},
			removeFavorite: (id) => {
				set((state) => ({
					favorites: state.favorites.filter((f) => f.id !== id),
				}));
			},
			findFavoriteByLocation: (locationInfo) => {
				return get().favorites.find((f) => isSameLocation(f, locationInfo));
			},
			getFavoriteById: (id) => {
				return get().favorites.find((f) => f.id === id);
			},
		}),
		{
			name: STORAGE_KEY,
			storage: createJSONStorage(() => localStorage),
		},
	),
);
