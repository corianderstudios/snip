import { render, screen } from "@testing-library/react";
import { describe, expect, it, vi } from "vitest";

import LinkContainer from "./LinkContainer";

vi.mock("./Link", () => ({
  default: ({ id, shortUrl, setFormattedLinks }) => (
    <div
      data-testid={`link-${id}`}
      data-short-url={shortUrl}
      data-set-links={typeof setFormattedLinks}
    />
  ),
}));

describe("LinkContainer", () => {
  it("shows an empty-state prompt when no links exist", () => {
    render(<LinkContainer formattedLinks={[]} setFormattedLinks={vi.fn()} />);

    expect(
      screen.getByText("Paste a link above to create your first short link."),
    ).toHaveClass("links-empty");
    expect(screen.queryByRole("heading", { name: /your links/i })).not.toBeInTheDocument();
  });

  it("shows the link count and renders each link", () => {
    const setFormattedLinks = vi.fn();
    const formattedLinks = [
      { id: "link-1", shortUrl: "https://snip.test/one", url: "https://one.test" },
      { id: "link-2", shortUrl: "https://snip.test/two", url: "https://two.test" },
    ];

    render(
      <LinkContainer
        formattedLinks={formattedLinks}
        setFormattedLinks={setFormattedLinks}
      />,
    );

    expect(screen.getByRole("heading", { name: "Your Links 2" })).toHaveClass(
      "links-title",
    );
    expect(screen.getByText("2")).toHaveClass("links-count");
    expect(screen.getByTestId("link-link-1")).toHaveAttribute(
      "data-short-url",
      "https://snip.test/one",
    );
    expect(screen.getByTestId("link-link-2")).toHaveAttribute(
      "data-short-url",
      "https://snip.test/two",
    );
    expect(screen.getAllByTestId(/^link-/)).toHaveLength(2);
  });

  it("passes setFormattedLinks to every rendered link", () => {
    const setFormattedLinks = vi.fn();

    render(
      <LinkContainer
        formattedLinks={[{ id: "one", shortUrl: "https://snip.test/one" }]}
        setFormattedLinks={setFormattedLinks}
      />,
    );

    expect(screen.getByTestId("link-one")).toHaveAttribute(
      "data-set-links",
      "function",
    );
  });
});
