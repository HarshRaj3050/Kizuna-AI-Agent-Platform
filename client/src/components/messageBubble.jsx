import Markdown from "react-markdown";

const messageBubble = ({ role, content }) => {
  const isUser = role === "user";
  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"}`}>
      <div
        className={`${isUser ? "bg-[#1a1a1a] p-2.5 px-4.5 rounded-full" : "mt-10 mb-10"}`}
      >
        <Markdown>{content}</Markdown>
      </div>
    </div>
  );
};

export default messageBubble;
