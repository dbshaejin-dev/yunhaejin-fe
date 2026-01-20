import { XIcon } from "lucide-react";
import { useId } from "react";

interface InputProps {
	value: string;
	onChange: (value: string) => void;
	placeholder?: string;
	label?: string;
	disabled?: boolean;
	className?: string;
	resetButton?: boolean;
}

export function Input({
	value,
	onChange,
	placeholder,
	label,
	disabled = false,
	className = "",
	resetButton = false,
}: InputProps) {
	const inputId = useId();

	const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
		const newValue = e.target.value;
		onChange(newValue);
	};

	const handleReset = () => {
		onChange("");
	};

	const isResetButtonVisible = resetButton && value;

	return (
		<div className={`flex flex-col gap-y-[8px] ${className}`}>
			{label && (
				<label htmlFor={inputId} className="text-sm font-medium">
					{label}
				</label>
			)}
			<div
				className={`px-2 py-1 flex items-center rounded-[10px] border border-gray100 transition-colors ${disabled ? "cursor-not-allowed bg-red-500" : "bg-white"}`}
			>
				<input
					id={inputId}
					type="text"
					value={value}
					onChange={handleChange}
					placeholder={placeholder}
					disabled={disabled}
					className="w-full text-body2-regular text-gray900"
				/>

				<button
					type="reset"
					onClick={handleReset}
					className={`flex-shrink-0 transition-opacity ${
						isResetButtonVisible
							? "opacity-100 cursor-pointer"
							: "opacity-0 pointer-events-none"
					}`}
					aria-label="Reset"
				>
					<XIcon />
				</button>
			</div>
		</div>
	);
}
