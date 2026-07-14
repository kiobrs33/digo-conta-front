import {
  Card,
  Col,
  Divider,
  Row,
  Statistic,
  Table,
  Tag,
  Typography,
} from "antd";
import {
  BankOutlined,
  DollarOutlined,
  RiseOutlined,
  TeamOutlined,
} from "@ant-design/icons";

const { Title } = Typography;

export const DashboardPage = () => {
  const kpiCardStyle = {
    borderRadius: 12,
    // boxShadow: "0 6px 16px rgba(0,0,0,0.08)",
  };

  return (
    <>
      {/* ===== HEADER ===== */}
      <Card
        bordered={false}
        style={{
          marginBottom: 16,
          background: "linear-gradient(135deg, #1677ff, #69b1ff)",
          borderRadius: 12,
        }}
      >
        <Title level={3} style={{ color: "#fff", margin: 0 }}>
          Dashboard
        </Title>
      </Card>

      {/* ===== KPIs ===== */}
      <Row gutter={[16, 16]}>
        <Col xs={24} sm={12} md={6}>
          <Card
            bordered={false}
            style={{ ...kpiCardStyle, background: "#e6f4ff" }}
          >
            <Statistic
              title="Clientes Corporativos"
              value={28}
              prefix={
                <BankOutlined style={{ color: "#1677ff", fontSize: 22 }} />
              }
            />
          </Card>
        </Col>

        <Col xs={24} sm={12} md={6}>
          <Card
            bordered={false}
            style={{ ...kpiCardStyle, background: "#f6ffed" }}
          >
            <Statistic
              title="Ingresos del Mes"
              value={18500}
              precision={2}
              prefix={
                <DollarOutlined style={{ color: "#52c41a", fontSize: 22 }} />
              }
            />
          </Card>
        </Col>

        <Col xs={24} sm={12} md={6}>
          <Card
            bordered={false}
            style={{ ...kpiCardStyle, background: "#fff7e6" }}
          >
            <Statistic
              title="Gastos del Mes"
              value={7200}
              precision={2}
              prefix={
                <RiseOutlined style={{ color: "#fa8c16", fontSize: 22 }} />
              }
            />
          </Card>
        </Col>

        <Col xs={24} sm={12} md={6}>
          <Card
            bordered={false}
            style={{ ...kpiCardStyle, background: "#f9f0ff" }}
          >
            <Statistic
              title="Empleados"
              value={12}
              prefix={
                <TeamOutlined style={{ color: "#722ed1", fontSize: 22 }} />
              }
            />
          </Card>
        </Col>
      </Row>

      <Divider />

      {/* ===== TABLAS ===== */}
      <Row gutter={[16, 16]}>
        {/* Últimos Pagos */}
        <Col xs={24} md={12}>
          <Card
            title="Últimos Pagos Corporativos"
            bordered={false}
            style={kpiCardStyle}
          >
            <Table
              size="small"
              rowKey="id"
              pagination={false}
              dataSource={[
                {
                  id: 1,
                  company: "Empresa ABC",
                  amount: 1200,
                  method: "YAPE",
                },
                {
                  id: 2,
                  company: "Corporación XYZ",
                  amount: 1500,
                  method: "TRANSFERENCIA",
                },
              ]}
              columns={[
                {
                  title: "Empresa",
                  dataIndex: "company",
                },
                {
                  title: "Monto",
                  dataIndex: "amount",
                  render: (v) => `S/ ${v}`,
                },
                {
                  title: "Método",
                  dataIndex: "method",
                  render: (m: string) => {
                    const colors: {
                      YAPE: string;
                      PLIN: string;
                      TRANSFERENCIA: string;
                      EFECTIVO: string;
                    } = {
                      YAPE: "green",
                      PLIN: "blue",
                      TRANSFERENCIA: "purple",
                      EFECTIVO: "gold",
                    };
                    return (
                      <Tag
                        color={colors[m as keyof typeof colors] || "default"}
                      >
                        {m}
                      </Tag>
                    );
                  },
                },
              ]}
            />
          </Card>
        </Col>

        {/* Gastos Recientes */}
        <Col xs={24} md={12}>
          <Card title="Gastos Recientes" bordered={false} style={kpiCardStyle}>
            <Table
              size="small"
              rowKey="id"
              pagination={false}
              dataSource={[
                {
                  id: 1,
                  concept: "Pago de Luz",
                  amount: 850,
                  type: "FIJO",
                },
                {
                  id: 2,
                  concept: "Mantenimiento",
                  amount: 300,
                  type: "VARIABLE",
                },
              ]}
              columns={[
                {
                  title: "Concepto",
                  dataIndex: "concept",
                },
                {
                  title: "Monto",
                  dataIndex: "amount",
                  render: (v) => `S/ ${v}`,
                },
                {
                  title: "Tipo",
                  dataIndex: "type",
                  render: (t) => (
                    <Tag color={t === "FIJO" ? "green" : "volcano"}>{t}</Tag>
                  ),
                },
              ]}
            />
          </Card>
        </Col>
      </Row>
    </>
  );
};
