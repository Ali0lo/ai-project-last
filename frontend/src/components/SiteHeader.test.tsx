import type { ComponentProps } from "react";
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";
import { SiteHeader } from "@/components/SiteHeader";
import { LanguageProvider } from "@/lib/i18n";

const navMock = vi.hoisted(() => ({
  pathname: "/dim-calculator",
}));

vi.mock("next/navigation", () => ({
  usePathname: () => navMock.pathname,
  useRouter: () => ({ push: vi.fn(), refresh: vi.fn() }),
}));

vi.mock("next/link", () => ({
  default: ({ children, href, onClick, ...rest }: ComponentProps<"a">) => (
    <a
      href={href}
      onClick={(e) => {
        e.preventDefault();
        onClick?.(e);
      }}
      {...rest}
    >
      {children}
    </a>
  ),
}));

vi.mock("next-auth/react", () => ({
  useSession: () => ({ data: null, status: "unauthenticated" }),
  signOut: vi.fn(),
}));

describe("SiteHeader Component", () => {
  beforeEach(() => {
    navMock.pathname = "/dim-calculator";
  });

  it("renders brand logo linking to home", () => {
    render(<SiteHeader />);
    const brandLink = screen.getByRole("link", { name: /AUSA home/i });
    expect(brandLink).toBeInTheDocument();
    expect(brandLink).toHaveAttribute("href", "/");
  });

  it("renders only the two core navigation links without extra dropdown tabs", () => {
    render(<SiteHeader />);
    const primaryNav = screen.getByRole("navigation", { name: "Primary navigation" });
    expect(primaryNav).toBeInTheDocument();

    expect(screen.getByRole("link", { name: "DİM Calculator" })).toHaveAttribute("href", "/dim-calculator");
    expect(screen.getByRole("link", { name: "AI advisor" })).toHaveAttribute("href", "/advisor");
    expect(screen.queryByRole("button", { name: /More/i })).not.toBeInTheDocument();
  });

  it("highlights the active route based on current pathname", () => {
    navMock.pathname = "/dim-calculator";
    render(<SiteHeader />);

    const calcLink = screen.getByRole("link", { name: "DİM Calculator" });
    expect(calcLink).toHaveAttribute("aria-current", "page");
    expect(calcLink.className).toContain("text-white font-semibold");

    const advisorLink = screen.getByRole("link", { name: "AI advisor" });
    expect(advisorLink).not.toHaveAttribute("aria-current");
  });

  it("highlights sub-paths matching parent route", () => {
    navMock.pathname = "/advisor/session";
    render(<SiteHeader />);

    const advisorLink = screen.getByRole("link", { name: "AI advisor" });
    expect(advisorLink).toHaveAttribute("aria-current", "page");
  });

  it("toggles mobile navigation open and closed on menu button click", async () => {
    const user = userEvent.setup();
    render(<SiteHeader />);

    const toggleBtn = screen.getByRole("button", { name: "Open navigation" });
    expect(toggleBtn).toHaveAttribute("aria-expanded", "false");
    expect(screen.queryByRole("navigation", { name: "Mobile navigation" })).not.toBeInTheDocument();

    await user.click(toggleBtn);
    expect(screen.getByRole("button", { name: "Close navigation" })).toHaveAttribute("aria-expanded", "true");
    expect(screen.getByRole("navigation", { name: "Mobile navigation" })).toBeInTheDocument();

    await user.click(screen.getByRole("button", { name: "Close navigation" }));
    expect(screen.queryByRole("navigation", { name: "Mobile navigation" })).not.toBeInTheDocument();
  });

  it("closes mobile menu when clicking a navigation link inside mobile drawer", async () => {
    const user = userEvent.setup();
    render(<SiteHeader />);

    await user.click(screen.getByRole("button", { name: "Open navigation" }));
    expect(screen.getByRole("navigation", { name: "Mobile navigation" })).toBeInTheDocument();

    const mobileLinks = screen.getAllByRole("link", { name: "DİM Calculator" });
    await user.click(mobileLinks[mobileLinks.length - 1]);

    expect(screen.queryByRole("navigation", { name: "Mobile navigation" })).not.toBeInTheDocument();
  });

  it("renders language switcher and switches language correctly", async () => {
    const user = userEvent.setup();
    render(
      <LanguageProvider>
        <SiteHeader />
      </LanguageProvider>
    );

    const enBtn = screen.getByRole("button", { name: "EN" });
    const azBtn = screen.getByRole("button", { name: "AZ" });
    const ruBtn = screen.getByRole("button", { name: "RU" });

    expect(enBtn).toHaveAttribute("aria-pressed", "true");

    await user.click(azBtn);
    expect(azBtn).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("link", { name: "DİM kalkulyatoru" })).toBeInTheDocument();

    await user.click(ruBtn);
    expect(ruBtn).toHaveAttribute("aria-pressed", "true");
    expect(screen.getByRole("link", { name: "Калькулятор DİM" })).toBeInTheDocument();
  });
});
