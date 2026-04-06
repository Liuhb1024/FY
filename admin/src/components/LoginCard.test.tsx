import { render, screen } from "@testing-library/react";
import { Form } from "antd";

import { LoginCard } from "./LoginCard";

function LoginCardHarness() {
  const [form] = Form.useForm<{ username: string; password: string }>();

  return (
    <LoginCard
      errorText=""
      loggingIn={false}
      loginForm={form}
      onSubmit={() => {}}
    />
  );
}

describe("LoginCard", () => {
  test("provides autocomplete hints for username and password fields", () => {
    render(<LoginCardHarness />);

    expect(screen.getByRole("textbox", { name: "账号" })).toHaveAttribute("autocomplete", "username");
    expect(screen.getByLabelText("密码")).toHaveAttribute("autocomplete", "current-password");
  });
});
