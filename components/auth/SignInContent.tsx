import { auth } from "@/auth";
import ROUTES from "@/constants/routes";
import { redirect } from "next/navigation";

export default async function SignInContent() {
  const session = await auth();
  console.log("user inside sign in page", session);
  if (session?.user) {
    redirect(ROUTES.HOME);
  }

  return <div>SignIn</div>;
}
