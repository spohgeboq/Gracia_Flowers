interface GraciaLogoProps {
  compact?: boolean;
  className?: string;
}

export function GraciaLogo({ compact = false, className = '' }: GraciaLogoProps) {
  return (
    <span className={`inline-flex items-center gap-2.5 ${className}`}>
      <span className="w-7 h-7 rounded-full flex items-center justify-center bg-current/10 shrink-0">
        <svg
          viewBox="0 0 28 28"
          className="w-4 h-4"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.35"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          {/* Minimal botanical blossom inspired by Gracia's Instagram mark */}
          <path d="M14 23V12" />
          <path d="M14 17.5C11.2 17.2 9.4 15.6 9 13.5C11.4 13.7 13.1 15 14 17.5Z" />
          <path d="M14 12C11.4 12 9.5 10.2 9.5 7.8C9.5 5.6 11.4 4.2 14 4.2C16.6 4.2 18.5 5.6 18.5 7.8C18.5 10.2 16.6 12 14 12Z" />
          <path d="M12.1 7.6C12.7 6.5 15.3 6.5 15.9 7.6C15.5 8.9 12.5 8.9 12.1 7.6Z" />
        </svg>
      </span>
      <span className="flex flex-col leading-none text-left">
        <span className="font-serif-editorial text-[21px] sm:text-[23px] tracking-[0.06em] font-medium leading-none">
          Gracia
        </span>
        {!compact && (
          <span className="font-mono-meta text-[8.5px] uppercase tracking-[0.26em] opacity-60 mt-0.5">
            flower shop
          </span>
        )}
      </span>
    </span>
  );
}
