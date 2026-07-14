import { Card, Row, Col, Typography, Button, Space } from "antd";
import {
  WifiOutlined,
  CustomerServiceOutlined,
  ThunderboltOutlined,
} from "@ant-design/icons";
import { useNavigate } from "react-router";

const { Title, Paragraph } = Typography;

export const WelcomePage = () => {
  const navigate = useNavigate();

  const goToExternalUrl = (url: string) => {
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <div style={{ padding: "32px 24px" }}>
      {/* HERO */}
      <Card
        bordered={false}
        style={{
          background: "linear-gradient(135deg, #1677ff, #4096ff)",
          color: "#fff",
          marginBottom: 40,
          borderRadius: 16,
          boxShadow: "0 12px 30px rgba(0,0,0,0.15)",
          textAlign: "center",
        }}
      >
        <Title
          style={{
            color: "#fff",
            marginBottom: 8,
            fontSize: 32,
          }}
        >
          Bienvenido a DIGO TELECOM
        </Title>

        <Paragraph
          style={{
            color: "#e6f4ff",
            maxWidth: 700,
            margin: "0 auto 24px",
            fontSize: 16,
          }}
        >
          Conectamos personas, empresas y comunidades con soluciones de
          telecomunicaciones confiables, rápidas y seguras.
        </Paragraph>

        <Space size="middle">
          <Button
            type="primary"
            size="large"
            style={{ minWidth: 160 }}
            onClick={() => navigate("/dashboard")}
          >
            Ir al panel
          </Button>

          <Button
            size="large"
            ghost
            style={{ minWidth: 160 }}
            onClick={() => goToExternalUrl("https://digo.net.pe/")}
          >
            Ver servicios
          </Button>
        </Space>
      </Card>

      {/* FEATURES */}
      <Row gutter={[24, 24]}>
        {[
          {
            icon: <WifiOutlined />,
            title: "Internet de Alta Velocidad",
            text: "Conexiones estables y rápidas para hogares y empresas.",
          },
          {
            icon: <ThunderboltOutlined />,
            title: "Tecnología Moderna",
            text: "Infraestructura moderna y escalable para mayor rendimiento.",
          },
          {
            icon: <CustomerServiceOutlined />,
            title: "Soporte 24/7",
            text: "Atención técnica y comercial cuando más lo necesitas.",
          },
        ].map((item, index) => (
          <Col xs={24} md={8} key={index}>
            <Card
              hoverable
              style={{
                height: "100%",
                borderRadius: 14,
                textAlign: "center",
              }}
            >
              <div
                style={{
                  width: 56,
                  height: 56,
                  borderRadius: "50%",
                  background: "#e6f4ff",
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "center",
                  margin: "0 auto 16px",
                }}
              >
                <span style={{ fontSize: 28, color: "#1677ff" }}>
                  {item.icon}
                </span>
              </div>

              <Title level={4}>{item.title}</Title>

              <Paragraph type="secondary">{item.text}</Paragraph>
            </Card>
          </Col>
        ))}
      </Row>
    </div>
  );
};
