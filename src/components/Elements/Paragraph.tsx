import { ReactNode } from 'react';

export default function Paragraph({ children }: { children?: ReactNode }) {
    return (
        <p className="mt-2.5 text-sm sm:text-[0.9375rem] leading-[1.8] text-ink-secondary">
            {children}
        </p>
    );
}