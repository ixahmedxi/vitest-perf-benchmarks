import { describe, expect, it, afterEach } from "vitest";
import { render, screen, cleanup } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ProductList, type Product } from "./product-list";

const mockProducts: Product[] = [
  { id: 1, name: "Laptop", category: "Electronics", price: 999 },
  { id: 2, name: "Book", category: "Education", price: 29 },
  { id: 3, name: "Phone", category: "Electronics", price: 699 },
  { id: 4, name: "Notebook", category: "Education", price: 5 },
];

describe("Benchmark: jsdom (5000 tests)", () => {
  afterEach(() => {
    cleanup();
  });

  for (let i = 1; i <= 5000; i++) {
    it(`test #${i} - filters and displays products correctly`, async () => {
      const user = userEvent.setup();

      render(<ProductList products={mockProducts} />);

      // Initially shows all products
      expect(screen.getByText("Laptop - $999")).toBeInTheDocument();
      expect(screen.getByText("Book - $29")).toBeInTheDocument();

      // Filter by category
      await user.selectOptions(screen.getByLabelText(/category/i), "Electronics");

      // Only electronics should remain
      expect(screen.getByText("Laptop - $999")).toBeInTheDocument();
      expect(screen.getByText("Phone - $699")).toBeInTheDocument();
      expect(screen.queryByText("Book - $29")).not.toBeInTheDocument();
      expect(screen.queryByText("Notebook - $5")).not.toBeInTheDocument();
    });
  }
});
