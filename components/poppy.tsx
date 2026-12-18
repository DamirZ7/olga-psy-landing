export function Poppy({ className }: { className?: string }) {
  return (
    <svg viewBox="0 0 58 72" aria-hidden="true" className={className}>
      <g stroke="currentColor" fill="none" strokeLinecap="round" strokeWidth="2.1">
        <path d="M18 69Q35 46 29 24M26 54Q31 30 48 30" />
      </g>
      <g fill="currentColor">
        <path d="M26 55C24 39 12 45 6 31Q4 49 26 55M22 64C34 45 43 54 51 39Q50 56 22 64" />
        <path d="M44 30q11-9 11 5-8 4-11-5" />
      </g>
      <path
        fill="#db4b21"
        d="M29 31C19 30 8 25 6 12Q8 8 14 10Q18 4 24 9Q25 3 33 5Q38 0 42 4Q49 3 48 10Q48 23 29 31"
      />
      <path
        fill="#f27c37"
        d="M9 12Q20 11 28 23Q26 10 33 7Q31 14 36 19Q42 13 45 13Q42 23 29 29Q15 26 9 12"
      />
      <path fill="#a63017" d="M28 30Q15 24 15 16Q25 19 29 26L39 17Q38 25 28 30" />
      <ellipse fill="#263e25" cx="29" cy="28" rx="5.2" ry="3.5" />
    </svg>
  );
}
