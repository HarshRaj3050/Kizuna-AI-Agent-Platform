import getMessages from "@/features/getMessages";
import { setSelectConversation } from "@/redux/conversationSlice";
import { setMessages } from "@/redux/messagesSlice";
import { useEffect } from "react";
import { useDispatch, useSelector } from "react-redux";


const ChatArea = () => {

  const { selectedConversation } = useSelector(
    (state) => state.conversation
  );

  const dispatch = useDispatch()

  useEffect(()=>{
    const getMesg = async ()=>{
      if(setSelectConversation){
        const data = await getMessages(selectedConversation?._id)
        dispatch(setMessages(data))
      }
    }
    getMesg()
  },[dispatch, selectedConversation])

  return (
    <div>ChatArea</div>
  )
}

export default ChatArea