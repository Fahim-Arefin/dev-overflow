import { buttonVariants } from "@/components/ui/button";
import {
  Sheet,
  SheetClose,
  SheetContent,
  SheetTrigger,
} from "@/components/ui/sheet";
import Image from "next/image";
import Link from "next/link";
import NavLinks from "./NavLinks";
import ROUTES from "@/constants/routes";

function MobileNavbar() {
  return (
    <Sheet>
      <SheetTrigger>
        <Image
          src="/icons/hamburger.svg"
          alt="Hamburger Icon (Menu)"
          width={36}
          height={36}
          className="invert-colors sm:hidden"
        />
      </SheetTrigger>
      <SheetContent
        side="left"
        className="background-light900_dark200 border-none p-5"
      >
        {/* Logo */}
        <div className="">
          <Link href="/" className="flex items-center gap-1">
            <Image
              src="/images/site-logo.svg"
              alt="Logo"
              width={23}
              height={23}
            />
            <p className="h2-bold font-space-grotesk text-dark-100 dark:text-light-900 ">
              Dev<span className="text-primary-500">Flow</span>
            </p>
          </Link>
        </div>

        <div className="flex flex-col justify-between h-[calc(100vh-80px)] overflow-y-auto">
          {/* Links */}
          <section className="flex h-full flex-col gap-6 pt-16">
            <NavLinks isMobile />
          </section>
          {/* Log in and sign up btn */}
          <div className="space-y-2">
            <SheetClose
              nativeButton={false}
              render={
                <Link
                  href={ROUTES.SIGN_IN}
                  className={buttonVariants({
                    className:
                      "small-medium btn-secondary min-h-[41px] w-full rounded-lg px-4 py-3 shadow-none",
                  })}
                />
              }
            >
              <span className="primary-text-gradient">Log In</span>
            </SheetClose>
            <SheetClose
              nativeButton={false}
              render={
                <Link
                  href={ROUTES.SIGN_UP}
                  className={buttonVariants({
                    className:
                      "small-medium btn-tertiary min-h-[41px] w-full rounded-lg px-4 py-3 shadow-none",
                  })}
                />
              }
            >
              <span className="text-dark400_light900">Sign Up</span>
            </SheetClose>
          </div>
        </div>
      </SheetContent>
    </Sheet>
  );
}

export default MobileNavbar;
