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
        src="/logo.png"
        alt=""
        aria-hidden="true"
        width={34}
        height={34}
        className="brand-logo"
      />
      <span>PFI</span>
    </Link>
  );
}