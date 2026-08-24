import { signUpWithCredentials } from "@/actions/auth/auth";
import AuthForm from "@/components/Form/AuthForm";

function SignUp() {
  return <AuthForm mode="sign-up" action={signUpWithCredentials} />;
}

export default SignUp;
