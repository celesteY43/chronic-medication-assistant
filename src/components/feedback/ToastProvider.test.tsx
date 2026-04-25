import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { ToastProvider, useToast } from "./ToastProvider";

function Demo() {
  const { showSuccess } = useToast();
  return <button onClick={() => showSuccess()}>触发</button>;
}

test("触发后显示操作成功 toast", async () => {
  const user = userEvent.setup();

  render(
    <ToastProvider>
      <Demo />
    </ToastProvider>,
  );

  await user.click(screen.getByRole("button", { name: "触发" }));

  expect(screen.getByText("操作成功")).toBeInTheDocument();
});

function CustomDemo() {
  const { showSuccess } = useToast();
  return <button onClick={() => showSuccess("已复制，可直接发给家属/医生")}>自定义触发</button>;
}

test("支持显示自定义成功提示", async () => {
  const user = userEvent.setup();

  render(
    <ToastProvider>
      <CustomDemo />
    </ToastProvider>,
  );

  await user.click(screen.getByRole("button", { name: "自定义触发" }));

  expect(screen.getByText("已复制，可直接发给家属/医生")).toBeInTheDocument();
});
