import { render, screen } from "@testing-library/react";
import { describe, expect, it } from "vitest";
import { Badge, Breadcrumb, Button, FormError } from "@/components/ui";
import {
  clearToast,
  showToast,
  toggleMobileMenu,
  uiInitialState,
  uiReducer,
} from "@/store/slices/uiSlice";

describe("Reusable UI components", () => {
  it("renders Button as a link when href is provided", () => {
    render(<Button href="/contact">Get Started</Button>);
    const link = screen.getByRole("link", { name: "Get Started" });
    expect(link).toHaveAttribute("href", "/contact");
  });

  it("renders Badge text", () => {
    render(<Badge variant="cyan">Ready</Badge>);
    expect(screen.getByText("Ready")).toBeInTheDocument();
  });

  it("renders FormError alert only when message exists", () => {
    const { rerender } = render(<FormError />);
    expect(screen.queryByRole("alert")).not.toBeInTheDocument();

    rerender(<FormError message="Required field" />);
    expect(screen.getByRole("alert")).toHaveTextContent("Required field");
  });

  it("renders Breadcrumb with current page marker", () => {
    render(
      <Breadcrumb
        items={[{ label: "Home", href: "/" }, { label: "Services" }]}
      />
    );
    expect(screen.getByRole("link", { name: "Home" })).toHaveAttribute(
      "href",
      "/"
    );
    expect(screen.getByText("Services")).toHaveAttribute(
      "aria-current",
      "page"
    );
  });
});

describe("uiSlice reducer", () => {
  it("toggles mobile menu and manages toast state", () => {
    const opened = uiReducer(uiInitialState, toggleMobileMenu());
    expect(opened.isMobileMenuOpen).toBe(true);

    const toasted = uiReducer(
      opened,
      showToast({ message: "Saved", type: "success" })
    );
    expect(toasted.activeToast).toEqual({ message: "Saved", type: "success" });

    const cleared = uiReducer(toasted, clearToast());
    expect(cleared.activeToast).toBeNull();
  });
});
