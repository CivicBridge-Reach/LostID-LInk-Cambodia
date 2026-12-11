import { cleanup, fireEvent, render, screen } from "@testing-library/react";
import { afterEach, describe, expect, it, vi } from "vitest";
import { RequestPage } from "@/routes/request";
import { setDemo, useDemo } from "@/lib/demo-store";

vi.mock("@tanstack/react-router", () => ({
  createFileRoute: () => (options: unknown) => options,
  Link: ({ children }: { children: React.ReactNode }) => <span>{children}</span>,
}));

afterEach(cleanup);

function Progress() {
  const { stage } = useDemo();
  return <output data-testid="progress">{stage}</output>;
}

describe("Replacement request progress", () => {
  it("keeps progress at 0 when opening the page before a request exists", () => {
    setDemo({ stage: 0 });
    render(<><RequestPage /><Progress /></>);
    expect(screen.getByTestId("progress").textContent).toBe("0");
  });

  it("advances to 1 only after the user submits a replacement request", () => {
    setDemo({ stage: 0 });
    render(<><RequestPage /><Progress /></>);
    fireEvent.click(screen.getByRole("button", { name: /ស្នើសុំឥឡូវនេះ/ }));
    expect(screen.getByTestId("progress").textContent).toBe("1");
  });

  it.each([1, 2, 3])("preserves existing request progress at stage %i", (stage) => {
    setDemo({ stage });
    render(<><RequestPage /><Progress /></>);
    expect(screen.getByTestId("progress").textContent).toBe(String(stage));
  });
});