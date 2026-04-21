class MessageParser {
  constructor(actionProvider) {
    this.actionProvider = actionProvider;
  }

  parse(message) {
    if (message.trim()) {
      this.actionProvider.handleAIResponse(message);
    }
  }
}

export default MessageParser;
