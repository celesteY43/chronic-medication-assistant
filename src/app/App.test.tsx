import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { App } from "./App";

test("显示应用标题", () => {
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>,
  );

  expect(screen.getAllByText("慢病用药小管家").length).toBeGreaterThan(0);
  expect(screen.getAllByText("首页").length).toBeGreaterThan(0);
});
