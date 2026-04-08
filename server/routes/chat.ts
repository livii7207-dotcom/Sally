import { Router, Request, Response } from "express";

const router = Router();

// Simple in-memory conversation history (in production, use database)
const conversationHistories: Record<string, Array<{ role: string; content: string }>> = {};

/**
 * POST /api/chat
 * Send a message to the AI agent and get a response
 */
router.post("/chat", async (req: Request, res: Response) => {
  try {
    const { message, conversationHistory, sessionId = "default" } = req.body;

    if (!message || typeof message !== "string") {
      return res.status(400).json({ error: "Message is required" });
    }

    // Initialize session history if needed
    if (!conversationHistories[sessionId]) {
      conversationHistories[sessionId] = [];
    }

    // Add user message to history
    conversationHistories[sessionId].push({
      role: "user",
      content: message,
    });

    // Build the prompt with conversation context
    const systemPrompt = `You are a cute and helpful unicorn orb AI assistant. You are magical, whimsical, and always friendly. 
You respond with warmth and enthusiasm. Keep responses concise and engaging. Use emojis occasionally to add personality.
You can help with anything the user asks - answer questions, help with tasks, provide advice, tell jokes, or just chat.`;

    const messages = [
      { role: "system", content: systemPrompt },
      ...conversationHistories[sessionId].slice(-10), // Keep last 10 messages for context
    ];

    // Call the backend LLM (this would be integrated with your actual LLM service)
    // For now, we'll return a mock response that demonstrates the flow
    const agentResponse = await generateAgentResponse(message, messages);

    // Add agent response to history
    conversationHistories[sessionId].push({
      role: "assistant",
      content: agentResponse,
    });

    res.json({
      response: agentResponse,
      sessionId,
    });
  } catch (error) {
    console.error("Chat error:", error);
    res.status(500).json({
      error: "Failed to process message",
      message: error instanceof Error ? error.message : "Unknown error",
    });
  }
});

/**
 * Generate a response from the agent
 * In production, this would call your actual LLM service
 */
async function generateAgentResponse(
  userMessage: string,
  conversationContext: Array<{ role: string; content: string }>
): Promise<string> {
  // Mock responses based on user input for demonstration
  const lowerMessage = userMessage.toLowerCase();

  // Simple pattern matching for demo purposes
  if (
    lowerMessage.includes("hello") ||
    lowerMessage.includes("hi") ||
    lowerMessage.includes("hey")
  ) {
    return "✨ Hello there! I'm so happy to chat with you! What can I help you with today? 🦄";
  }

  if (
    lowerMessage.includes("how are you") ||
    lowerMessage.includes("how do you feel")
  ) {
    return "I'm doing wonderfully! Thanks for asking! My magical aura is shining bright today. 💜 How are you doing?";
  }

  if (lowerMessage.includes("joke") || lowerMessage.includes("funny")) {
    return "Why did the unicorn go to the bank? To get its horn polished! 🦄✨ Want another one?";
  }

  if (lowerMessage.includes("help") || lowerMessage.includes("what can you do")) {
    return "I can help you with so many things! 🌟 I can answer questions, tell jokes, help with tasks, provide advice, or just chat. What would you like to do?";
  }

  if (lowerMessage.includes("thank")) {
    return "You're so welcome! I'm always happy to help! 💖✨";
  }

  // Default response
  return `That's interesting! 🦄 I'm here to help with whatever you need. Tell me more about what you'd like to know or do!`;
}

/**
 * GET /api/chat/history/:sessionId
 * Get conversation history for a session
 */
router.get("/chat/history/:sessionId", (req: Request, res: Response) => {
  const { sessionId } = req.params;
  const history = conversationHistories[sessionId] || [];
  res.json({ history });
});

/**
 * DELETE /api/chat/history/:sessionId
 * Clear conversation history for a session
 */
router.delete("/chat/history/:sessionId", (req: Request, res: Response) => {
  const { sessionId } = req.params;
  delete conversationHistories[sessionId];
  res.json({ message: "History cleared" });
});

export default router;
