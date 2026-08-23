"use client";
import Image from "next/image";
import { Button } from "../ui/button";
import { toast } from "../ui/toast";
import { signIn } from "next-auth/react";
import ROUTES from "@/constants/routes";

type Provider = "github" | "google";

function SocialAuthForm() {
  const handleSignIn = async (provider: Provider) => {
    try {
      //   throw new Error(`${provider} sign in is not implemented yet`);
      await signIn(provider, {
        redirectTo: ROUTES.HOME,
      });
    } catch (error) {
      toast.add({
        type: "error",
        title: "Sign in failed",
        description:
          error instanceof Error
            ? error?.message
            : "An error occured during sign in",
      });
    }
  };

  return (
    <div className="mt-10 flex flex-wrap gap-2.5">
      <Button
        onClick={() => handleSignIn("github")}
        className="background-dark400_light900 body-medium text-dark200_light800 min-h-12 flex-1 rounded-2 px-4 py-3.5"
      >
        <Image
          src="/icons/github.svg"
          alt="Github Logo"
          width={20}
          height={20}
          className="invert-colors mr-2.5 object-contain"
        />
        <span>Log in with Github</span>
      </Button>
      <Button
        onClick={() => handleSignIn("google")}
        className="background-dark400_light900 body-medium text-dark200_light800 min-h-12 flex-1 rounded-2 px-4 py-3.5"
      >
        <Image
          src="/icons/google.svg"
          alt="Google Logo"
          width={20}
          height={20}
          className=" mr-2.5 object-contain"
        />
        <span>Log in with Google</span>
      </Button>
    </div>
  );
}

export default SocialAuthForm;
