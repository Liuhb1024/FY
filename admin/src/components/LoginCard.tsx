import { Alert, Button, Card, Form, Input, Layout, Typography } from "antd";
import type { FormInstance } from "antd";

type LoginCardProps = {
  errorText: string;
  loggingIn: boolean;
  loginForm: FormInstance<{ username: string; password: string }>;
  onSubmit: (values: { username: string; password: string }) => void | Promise<void>;
};

export function LoginCard({
  errorText,
  loggingIn,
  loginForm,
  onSubmit,
}: LoginCardProps) {
  return (
    <Layout className="layout">
      <Layout.Content className="content">
        <div className="login-shell">
          <Card className="login-card">
            <Typography.Text className="tag">FENGYUN ADMIN</Typography.Text>
            <Typography.Title level={1}>后台管理系统</Typography.Title>
            <Typography.Paragraph>
              这一版后台已经升级成“门户页面 + 内容资产 + 运营管理”的结构。登录后可以按页面模块逐块维护门户内容，而不是面对通用 JSON。
            </Typography.Paragraph>
            <Typography.Paragraph type="secondary">
              默认账号：`admin` / `admin123456`
            </Typography.Paragraph>
            {errorText ? <Alert type="error" showIcon message={errorText} /> : null}
            <Form
              className="login-form"
              form={loginForm}
              layout="vertical"
              onFinish={onSubmit}
              size="large"
            >
              <Form.Item
                label="账号"
                name="username"
                rules={[{ required: true, message: "请输入管理员账号" }]}
              >
                <Input autoComplete="username" placeholder="admin" />
              </Form.Item>
              <Form.Item
                label="密码"
                name="password"
                rules={[{ required: true, message: "请输入密码" }]}
              >
                <Input.Password autoComplete="current-password" placeholder="admin123456" />
              </Form.Item>
              <Button block htmlType="submit" loading={loggingIn} type="primary">
                登录并进入后台
              </Button>
            </Form>
          </Card>
        </div>
      </Layout.Content>
    </Layout>
  );
}
