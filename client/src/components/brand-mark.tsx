export default function BrandMark({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg viewBox="0 0 48 48" className={className} aria-hidden="true" fill="none" xmlns="http://www.w3.org/2000/svg">
      <path d="M24 3 43 10v13c0 11-8 18-19 22C13 41 5 34 5 23V10L24 3Z" fill="#10243A"/>
      <path d="M24 7 39 13v10c0 8-5.8 14.2-15 18-9.2-3.8-15-10-15-18V13L24 7Z" stroke="#38D6C0" strokeWidth="2"/>
      <path d="M15 24c3-4.5 6-6.5 9-6.5s6 2 9 6.5c-3 4.5-6 6.5-9 6.5s-6-2-9-6.5Z" stroke="#38D6C0" strokeWidth="2.4" strokeLinejoin="round"/>
      <circle cx="24" cy="24" r="3.5" fill="#38D6C0"/>
    </svg>
  );
}
