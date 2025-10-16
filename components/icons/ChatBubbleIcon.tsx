
import React from 'react';

interface ChatBubbleIconProps {
  className?: string;
}

const ChatBubbleIcon: React.FC<ChatBubbleIconProps> = ({ className }) => (
  <svg
    xmlns="http://www.w3.org/2000/svg"
    fill="none"
    viewBox="0 0 24 24"
    strokeWidth={1.5}
    stroke="currentColor"
    className={className || "w-6 h-6"}
  >
    <path
      strokeLinecap="round"
      strokeLinejoin="round"
      d="M20.25 8.511c.884.284 1.5 1.128 1.5 2.097v4.286c0 1.136-.847 2.1-1.98 2.193-.34.027-.68.052-1.02.072v3.091l-3.68-3.091a1.993 1.993 0 0 0-1.055-.328H8.221c-1.908 0-3.471-1.633-3.471-3.72V6.221c0-2.086 1.563-3.72 3.471-3.72h6.402c1.237 0 2.34.723 2.895 1.838Z"
    />
  </svg>
);

export default ChatBubbleIcon;
