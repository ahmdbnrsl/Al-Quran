import { ChangeEventHandler } from 'react';

interface InputProps {
    type?: string;
    text?: string;
    identify?: string;
    value?: string;
    onChanges?: ChangeEventHandler<HTMLInputElement>;
    styles?: string;
}

export default function Input({ type = 'text', text, identify, value, onChanges, styles = '' }: InputProps) {
    return (
        <input
            className={`reading-input ${styles}`}
            type={type}
            placeholder={text}
            id={identify}
            name={identify}
            value={value}
            onChange={onChanges}
        />
    );
}