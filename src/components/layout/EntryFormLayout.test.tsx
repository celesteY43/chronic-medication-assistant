import { render, screen } from "@testing-library/react";
import { EntryFormLayout } from "./EntryFormLayout";

test("录入页骨架会同时展示标题、主内容和辅助信息", () => {
  render(
    <EntryFormLayout
      aside={<div>辅助信息</div>}
      description="这里是页面说明"
      title="测试录入页"
    >
      <div>主表单区域</div>
    </EntryFormLayout>,
  );

  expect(screen.getByText("测试录入页")).toBeInTheDocument();
  expect(screen.getByText("这里是页面说明")).toBeInTheDocument();
  expect(screen.getByText("主表单区域")).toBeInTheDocument();
  expect(screen.getByText("辅助信息")).toBeInTheDocument();
});

test("没有辅助信息时主表单区域会铺满布局", () => {
  const { container } = render(
    <EntryFormLayout
      aside={null}
      description="这里是页面说明"
      title="测试录入页"
    >
      <div>主表单区域</div>
    </EntryFormLayout>,
  );

  expect(screen.getByText("测试录入页")).toBeInTheDocument();
  expect(screen.getByText("主表单区域")).toBeInTheDocument();
  expect(screen.queryByRole("complementary")).not.toBeInTheDocument();

  const layoutGrid = container.querySelector("div.grid");
  expect(layoutGrid).toHaveClass("grid-cols-1");
  expect(layoutGrid).not.toHaveClass("xl:grid-cols-[1.2fr_0.8fr]");
});
