interface DirectAnswerProps {
  text: string;
  className?: string;
}

export function DirectAnswer({ text, className = "" }: DirectAnswerProps) {
  return (
    <div className={`rounded-2xl bg-[#FAF5EB] border border-[#ECD9BD] p-5 sm:p-6 shadow-2xs my-6 ${className}`}>
      <div className="flex items-start gap-4">
        <div className="w-10 h-10 rounded-full bg-gold/15 flex items-center justify-center text-gold shrink-0 mt-0.5">
          <svg width="22" height="22" viewBox="0 0 32 32" fill="none" className="text-gold" aria-hidden="true">
            <path d="M16 4 C16 4 12 11 12 17 C12 20.3 13.7 23 16 24.5 C18.3 23 20 20.3 20 17 C20 11 16 4 16 4Z" fill="currentColor"/>
            <path d="M8 7 C8 7 6 14 8 19 C9.5 22.5 13 24 14 24 C13 21 12.5 18 13 15 C13.5 12 15 9 15 9 C13 8 8 7 8 7Z" fill="currentColor" fillOpacity="0.75"/>
            <path d="M24 7 C24 7 19 8 17 9 C17 9 18.5 12 19 15 C19.5 18 19 21 18 24 C19 24 22.5 22.5 24 19 C26 14 24 7 24 7Z" fill="currentColor" fillOpacity="0.75"/>
          </svg>
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="font-heading font-medium text-base sm:text-lg text-vermilion mb-1">
            Direct Answer
          </h3>
          <p className="text-xs sm:text-sm md:text-[15px] leading-relaxed text-charcoal/85 font-body">
            {text}
          </p>
        </div>
      </div>
    </div>
  );
}
