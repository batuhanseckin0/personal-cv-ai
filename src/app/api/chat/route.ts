import { handleChatRequest } from "@/lib/chatHandler";

export async function POST(request: Request): Promise<Response> {
  return handleChatRequest(request);
}
