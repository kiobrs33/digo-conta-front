import { Button, Card, Form, Input, Typography, message } from "antd";
import { LockOutlined, UserOutlined } from "@ant-design/icons";
import { useAppDispatch, useAppSelector } from "../../../store/hooks/useRedux";
import { loginThunk } from "../store/authThunks";
import type { AuthCredentials } from "../types/authTypes";

const { Title, Text } = Typography;

export const LoginPage = () => {
  const dispatch = useAppDispatch();
  const { isLoading } = useAppSelector((state) => state.auth);

  const onFinish = async (values: AuthCredentials) => {
    try {
      const result = await dispatch(loginThunk(values)).unwrap();
      message.success(result.message || "Login exitoso");
    } catch (error) {
      message.error(error as string);
    }
  };

  return (
    <div
      style={{
        minHeight: "100vh",
        display: "flex",
        justifyContent: "center",
        alignItems: "center",
        background: "#f5f5f5",
      }}
    >
      <Card style={{ width: 380 }} bordered={false}>
        <div style={{ textAlign: "center", marginBottom: 24 }}>
          <Title level={3}>DIGO TELECOM</Title>
          <Text type="secondary">Inicia sesión en tu cuenta</Text>
        </div>

        <Form layout="vertical" onFinish={onFinish} requiredMark={false}>
          <Form.Item
            label="Usuario"
            name="username"
            rules={[{ required: true, message: "Ingresa tu usuario" }]}
          >
            <Input prefix={<UserOutlined />} placeholder="rene" size="large" />
          </Form.Item>

          <Form.Item
            label="Contraseña"
            name="password"
            rules={[{ required: true, message: "Ingresa tu contraseña" }]}
          >
            <Input.Password
              prefix={<LockOutlined />}
              placeholder="********"
              size="large"
            />
          </Form.Item>

          <Form.Item>
            <Button
              type="primary"
              htmlType="submit"
              block
              size="large"
              loading={isLoading}
            >
              Ingresar
            </Button>
          </Form.Item>
        </Form>
      </Card>
    </div>
  );
};
