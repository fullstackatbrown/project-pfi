import Image from "next/image";
import Link from "next/link";

export default function HomePage() {
  return (
    <main className="home-page">
      <section aria-labelledby="home-title" className="home-hero">
        <Image
          alt="Two PFI presenters beside the Personal Finance Initiative logo"
          className="home-hero__image"
          fill
          priority
          sizes="100vw"
          src="/homepage-frame.png"
        />
        <h1 className="home-hero__title" id="home-title">
          Personal Finance<br />Initiative
        </h1>
        <blockquote className="home-hero__quote-text">
          The Personal Finance Initiative (PFI) is a student-led organization dedicated to making financial literacy and entrepreneurship education accessible, engaging, and practical for middle and high school students.
        </blockquote>
        <Link aria-label="Explore our programs" className="home-hero__cta" href="/curriculum" />
      </section>

      <section aria-labelledby="home-about-title" className="home-about">
        <h2 id="home-about-title">About us</h2>
        <div className="home-about__content">
          <div aria-hidden="true" className="home-about__mascot" />
          <p>
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat. Duis aute irure dolor in reprehenderit in voluptate velit esse cillum dolore eu fugiat nulla pariatur.
          </p>
        </div>
      </section>
    </main>
  );
}
