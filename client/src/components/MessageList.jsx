import { useSelector } from "react-redux";

const MessageList = () => {
  const { selectedConversation } = useSelector(
    (state) => state.conversation
  );

  const { messages = [] } = useSelector(
    (state) => state.message
  );

  return (
    <div className=" h-full overflow-y-auto px-6 py-6 space-y-5 scrollbar-none [&::-webkit-scrollbar]:hidden ">
      {!selectedConversation || messages.length === 0 ? (
        <div className="h-full flex flex-col items-center justify-center gap-4 text-center">
          <div className="flex flex-col gap-1.5">
            <h1>Kizuna Agent</h1>
            <p>How can I help you?</p>
            <p>
              Ask me anything - code, ideas, explanations, or just a quick
              question.
            </p>
          </div>
        </div>
      ) : (
        <div>
          {messages.map((mes) => (
            <div key={mes._id}>
              {mes.text}
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default MessageList;