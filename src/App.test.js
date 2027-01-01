import { fireEvent, render, screen } from "@testing-library/react";
import App from "./App";

test("builds a recipe with a derived total and review summary", () => {
  render(<App />);

  const review = screen.getByRole("button", { name: "Review my build" });
  expect(review).toBeDisabled();
  expect(screen.getByText("$6.50")).toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: "Add Cheese" }));
  fireEvent.click(screen.getByRole("button", { name: "Add Patty" }));

  expect(screen.getByRole("img", { name: "Burger with 2 ingredient layers" })).toBeInTheDocument();
  expect(screen.getByText("$10.00")).toBeInTheDocument();
  expect(review).toBeEnabled();

  fireEvent.click(review);
  const dialog = screen.getByRole("dialog", { name: "Looking good." });
  expect(dialog).toHaveTextContent("Cheese × 1");
  expect(dialog).toHaveTextContent("Patty × 1");
  expect(dialog).toHaveTextContent("$10.00");
  expect(dialog).toHaveTextContent("No order or payment is submitted.");

  fireEvent.keyDown(window, { key: "Escape" });
  expect(screen.queryByRole("dialog")).not.toBeInTheDocument();
});

test("respects ingredient limits and clears the recipe", () => {
  render(<App />);

  const addPatty = screen.getByRole("button", { name: "Add Patty" });
  const addCheese = screen.getByRole("button", { name: "Add Cheese" });
  for (let i = 0; i < 5; i += 1) fireEvent.click(addPatty);
  expect(addPatty).toBeDisabled();
  for (let i = 0; i < 5; i += 1) fireEvent.click(addCheese);
  expect(screen.getByRole("button", { name: "Add Bacon" })).toBeDisabled();
  expect(screen.getByText("10 tasty layers")).toBeInTheDocument();

  fireEvent.click(screen.getByRole("button", { name: "Start over" }));
  expect(screen.getByText("$6.50")).toBeInTheDocument();
  expect(screen.getByRole("button", { name: "Remove Patty" })).toBeDisabled();
  expect(screen.getByRole("button", { name: "Review my build" })).toBeDisabled();
});

test("keeps keyboard focus in the recipe review and returns it to the opener", () => {
  render(<App />);
  fireEvent.click(screen.getByRole("button", { name: "Add Cheese" }));

  const review = screen.getByRole("button", { name: "Review my build" });
  review.focus();
  fireEvent.click(review);

  const close = screen.getByRole("button", { name: "Close build summary" });
  const keepBuilding = screen.getByRole("button", { name: "Keep building" });
  expect(close).toHaveFocus();

  fireEvent.keyDown(window, { key: "Tab", shiftKey: true });
  expect(keepBuilding).toHaveFocus();
  fireEvent.keyDown(window, { key: "Tab" });
  expect(close).toHaveFocus();

  fireEvent.keyDown(window, { key: "Escape" });
  expect(review).toHaveFocus();
});
