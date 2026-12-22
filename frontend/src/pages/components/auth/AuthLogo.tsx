import Link from 'next/link';

interface AuthLogoProps {
  /** Show the "Journey Assistance..." sub-line under the brand name */
  showTagline?: boolean;
  /** Link target. Pass null to render without a link */
  href?: string | null;
  size?: number;
}

function JadMark({ size = 28 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 32 32" fill="none" aria-hidden="true">
      <defs>
        <linearGradient id="jadis-auth-logo" x1="0" y1="0" x2="32" y2="32" gradientUnits="userSpaceOnUse">
          <stop stopColor="#8B5CF6" />
          <stop offset="1" stopColor="#6366F1" />
        </linearGradient>
      </defs>
      <rect x="1" y="1" width="30" height="30" rx="9" stroke="url(#jadis-auth-logo)" strokeWidth="1.5" />
      <path
        d="M20.5 9.5C18 9.5 16 11.5 16 14v6.5c0 1.1-.9 2-2 2s-2-.9-2-2"
        stroke="url(#jadis-auth-logo)"
        strokeWidth="2"
        strokeLinecap="round"
      />
      <circle cx="20.5" cy="9.5" r="1.5" fill="#A78BFA" />
    </svg>
  );
}

export default function AuthLogo({ showTagline = false, href = '/', size = 28 }: AuthLogoProps) {
  const content = (
    <span className="inline-flex items-center gap-2.5">
      <JadMark size={size} />
      <span className="flex flex-col leading-none">
        <span className="text-lg font-semibold tracking-tight text-[#F8FAFC]">JADIS</span>
        {showTagline && (
          <span className="mt-1 text-[10px] font-medium uppercase tracking-wider text-[#94A3B8]">
            Journey Assistance &amp; Digital Intelligence
          </span>
        )}
      </span>
    </span>
  );

  if (href === null) return content;

  return (
    <Link href={href} aria-label="JADIS home" className="inline-flex">
      {content}
    </Link>
  );
}