import { render, screen } from "@testing-library/react";
import App from "./App";

test("renders portfolio hero and sections", () => {
  render(<App />);
  expect(
    screen.getByText(/Available for Full-Time Opportunities/i)
  ).toBeInTheDocument();
  expect(screen.getAllByText(/Sahil Sigar/i).length).toBeGreaterThan(0);
  expect(screen.getByText(/GitHub Automation Bot/i)).toBeInTheDocument();
});
