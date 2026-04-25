import { render, screen } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";
import { App } from "../../app/App";

test("移动端和桌面导航包含中文核心入口", () => {
  render(
    <MemoryRouter>
      <App />
    </MemoryRouter>,
  );

  expect(screen.getAllByText("首页").length).toBeGreaterThan(0);
  expect(screen.getAllByText("今日用药").length).toBeGreaterThan(0);
  expect(screen.getAllByText("我的药箱").length).toBeGreaterThan(0);
  expect(screen.getAllByText("续方中心").length).toBeGreaterThan(0);
  expect(screen.getAllByText("慢病用药小管家")[0].closest("aside")).toHaveClass("sticky");
});
