import { loadAnswers } from "@/lib/answers/answers";
import { loadGuides } from "@/lib/guides/guides";
import { llmsTxt } from "@/lib/guides/llms";
import { siteUrl } from "@/lib/guides/site";

export async function GET() {
  const body = llmsTxt(
    await loadGuides(),
    siteUrl(),
    false,
    await loadAnswers(),
  );
  return new Response(body, {
    headers: { "Content-Type": "text/plain; charset=utf-8" },
  });
}
