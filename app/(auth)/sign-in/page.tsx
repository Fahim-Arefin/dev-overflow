import { signInWithCredentials } from "@/actions/auth/auth";
import AuthForm from "@/components/Form/AuthForm";

export default function SignIn() {
  return <AuthForm mode="sign-in" action={signInWithCredentials} />;
}
