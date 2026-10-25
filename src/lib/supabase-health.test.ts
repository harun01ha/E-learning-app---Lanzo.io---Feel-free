import { describe, expect, it, vi } from "vitest";

import { checkSupabase } from "./supabase-health";

const configured = {
  NEXT_PUBLIC_SUPABASE_URL: "https://example.supabase.co",
  NEXT_PUBLIC_SUPABASE_ANON_KEY: "anon-key",
  NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: undefined,
};

describe("checkSupabase", () => {
  it("reports not_configured when the URL or key is missing", async () => {
    const fetchImpl = vi.fn();
    expect(
      await checkSupabase(
        { ...configured, NEXT_PUBLIC_SUPABASE_URL: undefined },
        fetchImpl,
      ),
    ).toBe("not_configured");
    expect(fetchImpl).not.toHaveBeenCalled();
  });

  it("reports ok when the auth health endpoint answers", async () => {
    const fetchImpl = vi.fn().mockResolvedValue(new Response("{}"));
    expect(await checkSupabase(configured, fetchImpl)).toBe("ok");
    const [url, init] = fetchImpl.mock.calls[0];
    expect(String(url)).toBe("https://example.supabase.co/auth/v1/health");
    expect(init.headers).toEqual({ apikey: "anon-key" });
  });

  it("prefers the publishable key over the anon key", async () => {
    const fetchImpl = vi.fn().mockResolvedValue(new Response("{}"));
    await checkSupabase(
      { ...configured, NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY: "pub-key" },
      fetchImpl,
    );
    expect(fetchImpl.mock.calls[0][1].headers).toEqual({ apikey: "pub-key" });
  });

  it("reports error on a failed response or a network failure", async () => {
    expect(
      await checkSupabase(
        configured,
        vi.fn().mockResolvedValue(new Response("", { status: 500 })),
      ),
    ).toBe("error");
    expect(
      await checkSupabase(
        configured,
        vi.fn().mockRejectedValue(new Error("offline")),
      ),
    ).toBe("error");
  });
});
