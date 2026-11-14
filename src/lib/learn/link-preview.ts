/**
 * Apps that open a link only to draw its preview card (WhatsApp, iMessage,
 * Telegram, Slack and so on) or to index it. Their visit is not the friend
 * opening their invite.
 */
const PREVIEW_BOTS =
  /whatsapp|facebookexternalhit|facebot|facebookcatalog|meta-externalagent|twitterbot|telegrambot|slackbot|slack-imgproxy|discordbot|linkedinbot|skypeuripreview|pinterest|redditbot|embedly|googlebot|google-inspectiontool|bingbot|bingpreview|applebot|yandex|duckduckbot|baiduspider|petalbot|bot\b|crawler|spider|preview|headless|curl|wget|python-requests|go-http-client|okhttp/i;

/** True when a request comes from a link preview or a robot, not a person. */
export function isLinkPreview(headers: Headers) {
  const agent = headers.get("user-agent") ?? "";
  if (!agent) return true;
  if (headers.get("purpose") === "prefetch") return true;
  if (headers.get("sec-purpose")?.includes("prefetch")) return true;
  return PREVIEW_BOTS.test(agent);
}
