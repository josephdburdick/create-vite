import type { ChangeEvent } from 'react';
import { Input } from '@/components/ui/input';

type EventSearchInputProps = React.DetailedHTMLProps<
	React.InputHTMLAttributes<HTMLInputElement>,
	HTMLInputElement
> & {
	onChange?: (value: string) => void;
};

export const EventSearchInput = (props: EventSearchInputProps) => {
	const { value, onChange = null, ...rest } = props;
	const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
		const val = event.target.value;

		onChange?.(val);
	};

	return <Input type="search" value={value} onChange={handleChange} {...rest} />;
};
