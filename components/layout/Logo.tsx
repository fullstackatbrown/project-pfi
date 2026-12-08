import Image from "next/image";
import Link from "next/link";

type LogoProps = {
  className?: string;
};

export function Logo({ className = "" }: LogoProps) {
  return (
    <Link
      href="/"
      aria-label="PFI home"
      className={className ? `brand ${className}` : "brand"}
    >
      <Image
        src="/pfi-pig-logo.png"
        alt=""
        aria-hidden="true"
        width={60}
        height={60}
        className="brand-logo"
      />
      <span className="brand-divider" aria-hidden="true" />
      <span className="brand-wordmark">Personal Finance Initiative</span>
    </Link>
  );
}