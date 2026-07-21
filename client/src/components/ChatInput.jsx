

import { useState } from "react";
import TextareaAutosize from "react-textarea-autosize";

export default function ChatInput() {
  
  const [value, setValue] = useState("")

  return (
    <TextareaAutosize
      minRows={1}
      maxRows={10}
      onChange={(e)=>setValue(e.target.value)}
      value={value.trim()}
      placeholder="Type a message..."
      className="w-full resize-none rounded-lg  px-3 py-2 text-sm outline-none"
    />
  );
}