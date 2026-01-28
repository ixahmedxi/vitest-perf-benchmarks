import { render } from "vitest-browser-react";
import { describe, expect, it } from "vitest";
import { userEvent } from "@vitest/browser/context";
import { ProductList, type Product } from "./product-list";

const mockProducts: Product[] = [
  { id: 1, name: "Laptop", category: "Electronics", price: 999 },
  { id: 2, name: "Book", category: "Education", price: 29 },
  { id: 3, name: "Phone", category: "Electronics", price: 699 },
  { id: 4, name: "Notebook", category: "Education", price: 5 },
];

describe("Benchmark: browser mode (5000 tests)", () => {
  for (let i = 1; i <= 5000; i++) {
    it(`test #${i} - filters and displays products correctly`, async () => {
      const screen = await render(<ProductList products={mockProducts} />);

      // Initially shows all products
      await expect.element(screen.getByText("Laptop - $999")).toBeInTheDocument();
      await expect.element(screen.getByText("Book - $29")).toBeInTheDocument();

      // Filter by category
      await userEvent.selectOptions(
        screen.getByLabelText(/category/i),
        "Electronics"
      );

      // Only electronics should remain
      await expect.element(screen.getByText("Laptop - $999")).toBeInTheDocument();
      await expect.element(screen.getByText("Phone - $699")).toBeInTheDocument();
      await expect.element(screen.getByText("Book - $29")).not.toBeInTheDocument();
      await expect.element(screen.getByText("Notebook - $5")).not.toBeInTheDocument();
    });
  }
});
