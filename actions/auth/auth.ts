"use server";

import { signOut } from "@/auth";
import ROUTES from "@/constants/routes";

export const handleLogout = async () => {
  await signOut({
    redirectTo: ROUTES.SIGN_IN,
  });
};
