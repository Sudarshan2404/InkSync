import ChatUi from "../components/Chatui";
import { requireAuth } from "../libraries/auth";

export default async function Page() {
  const user = await requireAuth();
  return (
    <div className="flex w-screen h-screen">
      <div className="w-[80%] bg-amber-500"></div>
      <ChatUi />
    </div>
  );
}
