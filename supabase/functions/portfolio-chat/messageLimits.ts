export const isMessageWithinLimit = (message: { role: "user" | "assistant"; content: string }) =>
  message.content.length <= (message.role === "user" ? 500 : 12000);