import type { ReactNode } from "react";

type Props = {
  children: ReactNode;
  className?: string;
};

/** Centers content and applies the shared max width and side padding. */
export function Container({ children, className = "" }: Props) {
  return (
    <div className={`mx-auto w-full max-w-content px-6 ${className}`}>
      {children}
    </div>
  );
}
