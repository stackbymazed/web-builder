import { createChatBotMessage } from 'react-chatbot-kit';

const config = {
  initialMessages: [createChatBotMessage(`Hi! I'm ZenithAI. How can I help you build your website today?`)],
  botName: "ZenithAI",
  customStyles: {
    botMessageBox: {
      backgroundColor: '#2563eb',
    },
    chatButton: {
      backgroundColor: '#2563eb',
    },
  },
};

export default config;
