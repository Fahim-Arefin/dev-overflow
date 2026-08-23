import SignInContent from "@/components/auth/SignInContent";
import { Suspense } from "react";

export default function SignIn() {
  return (
    <Suspense fallback={<div>Loading...</div>}>
      <SignInContent />
    </Suspense>
  );
}
