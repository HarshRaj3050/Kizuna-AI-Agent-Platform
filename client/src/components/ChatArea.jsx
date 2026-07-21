import getMessages from "@/features/getMessages";
import { setSelectConversation } from "@/redux/conversationSlice";
import { setMessages } from "@/redux/messagesSlice";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";
import MessageList from "./MessageList";
import { AiOutlinePlus } from "react-icons/ai";
import { FaArrowUp } from "react-icons/fa6";

import { useState } from "react";
import TextareaAutosize from "react-textarea-autosize";
import sendMessage from "@/features/sendMessage";

const ChatArea = () => {
  const { selectedConversation } = useSelector((state) => state.conversation);

  const dispatch = useDispatch();

  useEffect(() => {
    const getMesg = async () => {
      if (setSelectConversation) {
        const data = await getMessages(selectedConversation?._id);
        dispatch(setMessages(data));
      }
    };
    getMesg();
  }, [dispatch, selectedConversation]);

  const [value, setValue] = useState("");


  const handleSendMessage = async ()=>{
    const payload = {
      prompt: value,
      conversationId: selectedConversation?._id
    }
    setValue("")
    const data = await sendMessage(payload)
    console.log(data)
  }

  return (
    <div className="h-full flex flex-col">
      <div className="h-[88%]">
        <MessageList />
      </div>
      <div className="h-[12%]  relative">
        <div className="absolute bottom-5 left-1/2 -translate-x-1/2 w-full max-w-4xl px-4">
          <div className="flex items-end gap-2 rounded-4xl bg-[#1a1a1a] px-4 ">
            <span className="mb-1.5 hover:bg-gray-900 p-2 rounded-2xl">
              <AiOutlinePlus size={20} />
            </span>

            {/* Input Text Area */}
            <div className="flex-1 mt-1.5">
              <TextareaAutosize
                minRows={1}
                maxRows={10}
                onChange={(e) => setValue(e.target.value)}
                value={value}
                placeholder="Type a message..."
                className="w-full resize-none rounded-lg  px-3 py-2 text-sm outline-none"
              />
            </div>

            <button className="mb-2 bg-[#fafafa] text-black p-2 rounded-3xl"
                    onClick={handleSendMessage}>
              <FaArrowUp />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ChatArea;
