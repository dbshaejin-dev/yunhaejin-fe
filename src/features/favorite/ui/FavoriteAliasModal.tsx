import { useFavorite } from "@features/favorite";
import type { LocationInfo } from "@shared/model";
import { Input } from "@shared/ui/Input";
import { X } from "lucide-react";
import { type FormEvent, useState } from "react";

interface FavoriteAliasModalProps {
	locationInfo: LocationInfo;
	close: () => void;
}

export function FavoriteAliasModal({
	locationInfo,
	close,
}: FavoriteAliasModalProps) {
	const [alias, setAlias] = useState("");
	const { addFavoriteWithAlias, checkIsFavorite } = useFavorite();

	const isAlreadyFavorite = checkIsFavorite(locationInfo);
	console.log(isAlreadyFavorite);

	const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
		e.preventDefault();

		if (!alias.trim()) {
			return;
		}

		if (isAlreadyFavorite) {
			// 이미 즐겨찾기에 있으면 별칭만 업데이트하거나 경고
			alert("이미 즐겨찾기에 추가된 위치입니다.");
			return;
		}

		addFavoriteWithAlias(locationInfo, alias.trim());
		close();
	};

	return (
		<div className="p-6 flex flex-col gap-y-[16px]">
			<div className="flex items-center justify-between mb-4">
				<h2 className="text-xl font-semibold text-gray-900">즐겨찾기 추가</h2>
				<button
					type="button"
					onClick={close}
					className="text-gray-400 hover:text-gray-600 transition-colors"
					aria-label="닫기"
				>
					<X className="w-5 h-5" />
				</button>
			</div>

			<div className="mb-4">
				<p className="text-sm text-gray-600 mb-1">위치</p>
				<p className="text-base font-medium text-gray-900">
					{locationInfo.displayName}
				</p>
			</div>

			<form onSubmit={handleSubmit} className="flex flex-col gap-y-[16px]">
				<div className="mb-4">
					{/* <label
						htmlFor="alias"
						className="block text-sm font-medium text-gray-700 mb-2"
					>
						별칭
					</label> */}
					{/* <input
						id="alias"
						type="text"
						value={alias}
						onChange={(e) => setAlias(e.target.value)}
						placeholder="별칭을 입력하세요"
						className="w-full px-3 py-2 border border-gray-300 rounded-md focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
						// autoFocus
					/> */}

					<Input
						value={alias}
						onChange={(value: string) => setAlias(value)}
						placeholder="별칭을 입력하세요"
						label="별칭"
						disabled={false}
					/>
				</div>

				<div className="flex gap-2 justify-end mt-4">
					<button
						type="button"
						onClick={close}
						className="px-4 py-2 text-gray-700 bg-gray-100 rounded-md hover:bg-gray-200 transition-colors"
					>
						취소
					</button>
					<button
						type="submit"
						disabled={!alias.trim() || isAlreadyFavorite}
						className="px-4 py-2 text-white bg-blue-600 rounded-md hover:bg-blue-700 disabled:bg-gray-300 disabled:cursor-not-allowed transition-colors"
					>
						추가
					</button>
				</div>
			</form>
		</div>
	);
}
