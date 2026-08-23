import { handleLogout } from "@/actions/auth/auth";
import { auth } from "@/auth";
import { Button } from "../ui/button";

async function LogoutButon() {
  const session = await auth();
  console.log("user inside Home page", session);

  return (
    <div>
      {session?.user ? (
        <form action={handleLogout} className="px-10 pt-28">
          <Button type="submit">Log out</Button>
        </form>
      ) : (
        <h1>
          Hello <span>{session?.user?.name}</span>
        </h1>
      )}
    </div>
  );
}

export default LogoutButon;
