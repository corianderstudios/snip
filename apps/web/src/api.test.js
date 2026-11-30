import { afterEach, beforeEach, describe, expect, it, vi } from "vitest";

import { api, ApiError } from "./api";

const validLink = {
  id: "link-1",
  url: "https://example.com",
  shortCode: "abc123",
  shortUrl: "https://snip.test/abc123",
  createdAt: "2026-11-29T12:00:00.000Z",
};

function jsonResponse(body, { status = 200, ok = true } = {}) {
  return {
    ok,
    status,
    json: vi.fn().mockResolvedValue(body),
  };
}

describe("api", () => {
  beforeEach(() => {
    vi.stubGlobal("fetch", vi.fn());
  });

  afterEach(() => {
    vi.unstubAllGlobals();
  });

  it("lists and validates links", async () => {
    fetch.mockResolvedValue(jsonResponse([validLink]));

    await expect(api.listLinks()).resolves.toEqual([validLink]);
    expect(fetch).toHaveBeenCalledWith("/api/links", {
      headers: { "content-type": "application/json" },
    });
  });

  it("creates a link with JSON request data", async () => {
    fetch.mockResolvedValue(jsonResponse(validLink, { status: 201 }));

    await expect(api.createLink(validLink.url)).resolves.toEqual(validLink);
    expect(fetch).toHaveBeenCalledWith("/api/links", {
      headers: { "content-type": "application/json" },
      method: "POST",
      body: JSON.stringify({ url: validLink.url }),
    });
  });

  it("deletes a link and returns null for a 204 response", async () => {
    fetch.mockResolvedValue(jsonResponse(undefined, { status: 204, ok: true }));

    await expect(api.deleteLink("link-1")).resolves.toBeNull();
    expect(fetch).toHaveBeenCalledWith("/api/links/link-1", {
      headers: { "content-type": "application/json" },
      method: "DELETE",
    });
  });

  it("throws ApiError with status and server issues", async () => {
    fetch.mockResolvedValue(
      jsonResponse(
        { error: "Validation failed", issues: [{ path: ["url"], message: "Invalid URL" }] },
        { status: 422, ok: false },
      ),
    );

    await expect(api.createLink("not-a-url")).rejects.toMatchObject({
      status: 422,
      message: "Validation failed",
      issues: [{ path: ["url"], message: "Invalid URL" }],
    });
  });

  it("uses a generic ApiError message for non-JSON error responses", async () => {
    fetch.mockResolvedValue({
      ok: false,
      status: 502,
      json: vi.fn().mockRejectedValue(new SyntaxError("invalid json")),
    });

    try {
      await api.listLinks();
      throw new Error("Expected api.listLinks to reject");
    } catch (error) {
      expect(error).toBeInstanceOf(ApiError);
      expect(error.status).toBe(502);
      expect(error.message).toBe("Request failed");
      expect(error.issues).toEqual([]);
    }
  });

  it("rejects invalid response data with the shared schema parser", async () => {
    fetch.mockResolvedValue(jsonResponse([{}]));

    await expect(api.listLinks()).rejects.toBeDefined();
  });
});
