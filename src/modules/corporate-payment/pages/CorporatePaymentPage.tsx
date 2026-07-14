import {
  Table,
  Input,
  Button,
  Space,
  Typography,
  Modal,
  Drawer,
  Form,
  Row,
  Col,
  Select,
  DatePicker,
  InputNumber,
  Checkbox,
} from "antd";
import {
  PlusOutlined,
  DownloadOutlined,
  UploadOutlined,
} from "@ant-design/icons";
import { useCorporatePaymentPage } from "../hooks/useCorporatePaymentPage";
import dayjs from "dayjs";

const { Title } = Typography;

export const CorporatePaymentPage = () => {
  const {
    deleteModalVisible,
    setDeleteModalVisible,
    drawerVisible,
    setDrawerVisible,
    editingItem,
    loading,
    form,
    openNewItemDrawer,
    handleSave,
    handleDeleteConfirm,
    columns,
    handleSearch,
    pageSize,
    setPageSize,
    page,
    total,
    setPage,
    items,
    initialValues,
    contextHolder,
  } = useCorporatePaymentPage();

  const clients = [
    {
      id: 30,
      companyName: "Papas SAC",
      ruc: null,
      address: "",
      contactPerson: "",
      district: "",
      phone: "",
      planName: "",
      installationDate: null,
      billingDay: 1,
      notes: "",
    },
    {
      id: 29,
      companyName: "Pepinos SAC",
      ruc: null,
      address: "",
      contactPerson: "",
      district: "",
      phone: "",
      planName: "",
      installationDate: null,
      billingDay: 1,
      notes: "",
    },
    {
      id: 28,
      companyName: "Futbol SAC",
      ruc: null,
      address: "",
      contactPerson: "",
      district: "",
      phone: "",
      planName: "",
      installationDate: null,
      billingDay: 1,
      notes: "",
    },
    {
      id: 27,
      companyName: "Tomate SAC",
      ruc: null,
      address: "",
      contactPerson: "",
      district: "",
      phone: "",
      planName: "",
      installationDate: null,
      billingDay: 1,
      notes: "",
    },
    {
      id: 26,
      companyName: "Uvas SAC",
      ruc: null,
      address: "",
      contactPerson: "",
      district: "",
      phone: "",
      planName: "",
      installationDate: null,
      billingDay: 1,
      notes: "",
    },
    {
      id: 25,
      companyName: "Carpita SAC",
      ruc: null,
      address: "",
      contactPerson: "",
      district: "",
      phone: "",
      planName: "",
      installationDate: null,
      billingDay: 1,
      notes: "",
    },
    {
      id: 24,
      companyName: "Lomito Saltado SAC",
      ruc: "12312312312",
      address: "",
      contactPerson: "",
      district: "",
      phone: "912371231",
      planName: "CORPORATIVO",
      installationDate: "2025-12-31T05:00:00.000Z",
      billingDay: 1,
      notes: "",
    },
    {
      id: 23,
      companyName: "Chaufa SAC",
      ruc: null,
      address: "",
      contactPerson: "",
      district: "",
      phone: "923456789",
      planName: "EMPRESARIAL 100 MB",
      installationDate: null,
      billingDay: 17,
      notes: "",
    },
    {
      id: 22,
      companyName: "Rock SAC",
      ruc: null,
      address: "",
      contactPerson: "",
      district: "",
      phone: "923456789",
      planName: "",
      installationDate: null,
      billingDay: 1,
      notes: "",
    },
    {
      id: 21,
      companyName: "Peritas SAC",
      ruc: "12345678912",
      address: "",
      contactPerson: "",
      district: "Melgar",
      phone: "974563636",
      planName: "CORPORATIVO",
      installationDate: "2026-01-07T05:00:00.000Z",
      billingDay: 4,
      notes: "",
    },
    {
      id: 20,
      companyName: "Lentejas SAC",
      ruc: "12345678909",
      address: "Socabaya",
      contactPerson: "Rene Lozano",
      district: "Socabaya",
      phone: "123456789",
      planName: "EMPRESARIAL 50 MB",
      installationDate: "2026-01-07T05:00:00.000Z",
      billingDay: 1,
      notes: "Nada",
    },
  ];

  return (
    <div
      style={{
        maxWidth: 1200,
        margin: "0 auto",
      }}
    >
      {contextHolder}
      <Space orientation="vertical" size="large" style={{ width: "100%" }}>
        <Title level={3}>Lista de Pagos Corporativos</Title>

        <Space
          style={{
            width: "100%",
            justifyContent: "space-between",
            flexWrap: "wrap",
          }}
        >
          <Input.Search
            placeholder="Buscar usuario"
            allowClear
            enterButton
            onSearch={handleSearch}
            style={{ maxWidth: 400 }}
          />
          <Space
            style={{
              flexWrap: "wrap",
            }}
          >
            <Button icon={<DownloadOutlined />}>Exportar</Button>
            <Button icon={<UploadOutlined />}>Importar</Button>
            <Button
              type="primary"
              icon={<PlusOutlined />}
              onClick={openNewItemDrawer}
            >
              Nuevo
            </Button>
          </Space>
        </Space>

        <Table
          columns={columns}
          dataSource={items}
          loading={loading}
          rowKey="id"
          pagination={{
            current: page,
            pageSize,
            total,
            showSizeChanger: true,
            pageSizeOptions: ["10", "20", "50"],
            placement: ["bottomCenter"],
            showTotal: (total, range) =>
              `${range[0]}-${range[1]} de ${total} ítems`,
            onChange: (newPage, newSize) => {
              setPage(newPage);
              setPageSize(newSize);
            },
          }}
          rowSelection={{
            type: "checkbox",
            // selectedRowKeys: [1, 2, 3],
            onChange: (value) => {
              console.log(value);
            },
          }}
          // expandable={{
          //   expandedRowRender: (record) => <p>{record.lastName}</p>,
          // }}
          onRow={(record) => ({
            onClick: () => console.log(record),
          })}
          locale={{
            emptyText: "No hay registros",
          }}
          // onChange={(pagination, filters, sorter) => {
          //   console.log(pagination, filters, sorter);
          // }}
          scroll={{ x: "max-content" }}
          // scroll={{ x: "max-content", y: 500 }}
          // rowHoverable={false}
          size="small"
          tableLayout="fixed"
          sticky
          bordered
        />

        <Modal
          title="Confirmar eliminación"
          open={deleteModalVisible}
          onOk={handleDeleteConfirm}
          onCancel={() => setDeleteModalVisible(false)}
          okText="Eliminar"
          cancelText="Cancelar"
          okButtonProps={{ danger: true }}
        >
          <p>¿Estás seguro de que deseas eliminar este ítem?</p>
        </Modal>

        <Drawer
          title={
            editingItem ? "Editar Pago Corporativo" : "Nuevo Pago Corporativo"
          }
          size={750}
          onClose={() => setDrawerVisible(false)}
          open={drawerVisible}
          destroyOnHidden
          footer={
            <div
              style={{ display: "flex", justifyContent: "flex-end", gap: 10 }}
            >
              <Button onClick={() => setDrawerVisible(false)}>Cancelar</Button>
              <Button type="primary" onClick={() => form.submit()}>
                {editingItem ? "Actualizar" : "Crear"}
              </Button>
            </div>
          }
        >
          <Form form={form} layout="vertical" onFinish={handleSave}>
            <Row gutter={16}>
              {/* Cliente */}
              <Col span={24}>
                <Form.Item
                  name="clientId"
                  label="Cliente"
                  rules={[{ required: true, message: "Selecciona el cliente" }]}
                >
                  <Select
                    showSearch
                    placeholder="Selecciona un cliente"
                    optionFilterProp="children"
                  >
                    {clients.map((c) => (
                      <Select.Option key={c.id} value={c.id}>
                        {c.companyName}
                      </Select.Option>
                    ))}
                  </Select>
                </Form.Item>
              </Col>

              {/* Fecha de pago */}
              <Col span={12}>
                <Form.Item
                  name="paymentDate"
                  label="Fecha de Pago"
                  rules={[{ required: true, message: "Selecciona la fecha" }]}
                >
                  <DatePicker style={{ width: "100%" }} format="YYYY-MM-DD" />
                </Form.Item>
              </Col>

              {/* Año */}
              <Col span={6}>
                <Form.Item
                  name="billingYear"
                  label="Año de Facturación"
                  rules={[{ required: true, message: "Ingresa el año" }]}
                >
                  <InputNumber
                    style={{ width: "100%" }}
                    min={2000}
                    max={2100}
                  />
                </Form.Item>
              </Col>

              {/* Mes */}
              <Col span={6}>
                <Form.Item
                  name="billingMonth"
                  label="Mes"
                  rules={[{ required: true, message: "Selecciona el mes" }]}
                >
                  <Select placeholder="Mes">
                    {Array.from({ length: 12 }, (_, i) => (
                      <Select.Option key={i + 1} value={i + 1}>
                        {dayjs().month(i).format("MMMM")}
                      </Select.Option>
                    ))}
                  </Select>
                </Form.Item>
              </Col>

              {/* Cuota mensual */}
              <Col span={12}>
                <Form.Item
                  name="monthlyFee"
                  label="Cuota Mensual"
                  rules={[{ required: true, message: "Ingresa la cuota" }]}
                >
                  <InputNumber style={{ width: "100%" }} min={0} prefix="S/ " />
                </Form.Item>
              </Col>

              {/* Subtotal */}
              <Col span={12}>
                <Form.Item
                  name="subtotal"
                  label="Subtotal"
                  rules={[{ required: true, message: "Ingresa el subtotal" }]}
                >
                  <InputNumber style={{ width: "100%" }} min={0} prefix="S/ " />
                </Form.Item>
              </Col>

              {/* Alquiler */}
              <Col span={12}>
                <Form.Item name="rentAmount" label="Monto de Alquiler">
                  <InputNumber style={{ width: "100%" }} min={0} prefix="S/ " />
                </Form.Item>
              </Col>

              {/* Descuento */}
              <Col span={12}>
                <Form.Item name="discount" label="Descuento">
                  <InputNumber style={{ width: "100%" }} min={0} prefix="S/ " />
                </Form.Item>
              </Col>

              {/* Total pagado */}
              <Col span={12}>
                <Form.Item
                  name="totalPaid"
                  label="Total Pagado"
                  rules={[
                    { required: true, message: "Ingresa el total pagado" },
                  ]}
                >
                  <InputNumber style={{ width: "100%" }} min={0} prefix="S/ " />
                </Form.Item>
              </Col>

              {/* Método de pago */}
              <Col span={12}>
                <Form.Item
                  name="paymentMethod"
                  label="Método de Pago"
                  rules={[{ required: true, message: "Selecciona el método" }]}
                >
                  <Select placeholder="Selecciona">
                    <Select.Option value="TRANSFER">
                      Transferencia
                    </Select.Option>
                    <Select.Option value="YAPE">Yape</Select.Option>
                    <Select.Option value="PLIN">Plin</Select.Option>
                    <Select.Option value="CASH">Efectivo</Select.Option>
                  </Select>
                </Form.Item>
              </Col>

              {/* Número de operación */}
              <Col span={12}>
                <Form.Item name="operationNumber" label="Número de Operación">
                  <Input placeholder="Ej: 98456123" />
                </Form.Item>
              </Col>

              {/* Tipo de comprobante */}
              <Col span={12}>
                <Form.Item
                  name="receiptType"
                  label="Tipo de Comprobante"
                  rules={[
                    { required: true, message: "Selecciona el comprobante" },
                  ]}
                >
                  <Select placeholder="Selecciona">
                    <Select.Option value="FACTURA">Factura</Select.Option>
                    <Select.Option value="BOLETA">Boleta</Select.Option>
                    <Select.Option value="RECIBO">Recibo</Select.Option>
                  </Select>
                </Form.Item>
              </Col>
            </Row>
          </Form>
        </Drawer>
      </Space>
    </div>
  );
};
