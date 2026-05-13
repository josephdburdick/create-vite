import { forwardRef } from 'react';
import { Input } from '@/components/ui/input';

type Props = Omit<
	React.ComponentProps<typeof Input>,
	'value' | 'onChange' | 'type'
> & {
	value: string;
	onValueChange: (next: string) => void;
};

// Controlled-only, with a renamed callback to make the contract explicit
// (`onChange` returning a string is a footgun — it shadows the DOM event).
export const EventSearchInput = forwardRef<HTMLInputElement, Props>(
	function EventSearchInput({ value, onValueChange, ...rest }, ref) {
		return (
			<Input
				ref={ref}
				type="date"
				value={value}
				onChange={(e) => onValueChange(e.target.value)}
				aria-label="Center date for weekly event search"
				{...rest}
			/>
		);
	},
);
