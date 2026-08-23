import LogoutButon from "@/components/auth/LogoutButon";
import { Suspense } from "react";

function page() {
  return (
    <div>
      <Suspense fallback={<p>Loading...</p>}>
        <LogoutButon />
      </Suspense>
    </div>
  );
}

export default page;
