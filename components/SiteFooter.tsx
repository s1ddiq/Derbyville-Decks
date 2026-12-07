import Image from "next/image";
import Link from "next/link";

const SiteFooter = () => {
  return (
    <footer className="text-center p-4 md:p-6 flex flex-col md:flex-row items-center border-t border-white/20 bg-background gap-4 md:gap-0">
      <div className="text-xs md:text-sm w-full md:w-1/3 text-center md:text-left order-2 md:order-1">
        <p>
          &copy; {new Date().getFullYear()} - Derbyville Decks Company. All
          rights reserved.
        </p>

        <div className="flex justify-center md:justify-start gap-x-3 mt-2">
          <Link
            href="/privacy-policy"
            className="hover:text-primary transition-colors"
          >
            Privacy Policy
          </Link>
          <span className="text-border" aria-hidden="true">
            |
          </span>
          <Link
            href="/terms-of-service"
            className="hover:text-primary transition-colors"
          >
            Terms of Service
          </Link>
        </div>
      </div>

      <div className="flex justify-center w-full md:w-1/3 order-1 md:order-2">
        <Link href="/" aria-label="Derbyville Decks home">
          <Image
            src="/MAINLOGO.svg"
            alt="Derbyville Decks"
            width={1000}
            height={274}
            sizes="120px 48px"
            className="w-[48px] h-auto"
          />
        </Link>
      </div>

      <div className="text-xs md:text-sm w-full md:w-1/3 text-center md:text-right order-3">
        <Link
          href="https://github.com/s1ddiq"
          className="hover:text-primary transition-colors"
          target="_blank"
          rel="noopener noreferrer"
        >
          Made with <span className="text-red-500">❤️</span> in Stamford, Conn.
        </Link>
      </div>
    </footer>
  );
};

export default SiteFooter;
