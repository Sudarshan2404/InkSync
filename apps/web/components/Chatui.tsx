"use client";

import { useRef, useState } from "react";

interface ChatUiProps {
  roomId: string;
}
export default function ChatUi(roomId: ChatUiProps) {
  const [message, setMessage] = useState(null);
  const messageRef = useRef<HTMLInputElement>(null);

  return (
    <>
      <div className="w-[25%] h-screen bg-[#555555] flex flex-col">
        <div className="flex h-full items-end p-2 justify-center gap-2">
          <input
            className="w-[75%] h-fit px-2 py-4 border-white outline-none border-1 text-white"
            ref={messageRef}
            type="text"
            name="message"
            id="msg"
            placeholder="Message"
          />
          <button className="w-[25%] h-fit px-2 py-4 bg-white">Send</button>
        </div>
      </div>
    </>
  );
}
