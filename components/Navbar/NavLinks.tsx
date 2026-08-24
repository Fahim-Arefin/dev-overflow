"use client";
import { sidebarLinks } from "@/constants";
import { cn } from "@/lib/utils";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { SheetClose } from "../ui/sheet";
import React from "react";
import ROUTES from "@/constants/routes";

type Props = {
  isMobile: boolean;
};

function NavLinks({ isMobile }: Props) {
  const path = usePathname();
  const userId = 1;
  return (
    <>
      {sidebarLinks?.map((item) => {
        let route = item.route;

        if (route === ROUTES.PROFILE) {
          if (!userId) return null;

          route = `${route}/${userId}`;
        }

        const isActive =
          (path.includes(route) && route.length > 1) || path === route;

        const LinkComponent = (
          <Link
            href={route}
            className={cn(
              isActive
                ? "primary-gradient rounded-lg text-light-900"
                : "text-dark300_light700",
              "flex items-center justify-start gap-4 bg-transparent p-4",
            )}
          >
            <Image
              src={item?.imgURL}
              alt={item?.label}
              width={20}
              height={20}
              className={cn({ "invert-colors": !isActive })}
            />
            <p
              className={cn(
                isActive ? "base-bold" : "base-medium",
                !isMobile && "max-lg:hidden",
              )}
            >
              {item?.label}
            </p>
          </Link>
        );
        return isMobile ? (
          <SheetClose
            key={item.label}
            nativeButton={false}
            render={LinkComponent}
          />
        ) : (
          <React.Fragment key={item.label}>{LinkComponent}</React.Fragment>
        );
      })}
    </>
  );
}

export default NavLinks;
