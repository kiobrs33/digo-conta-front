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
} from "antd";
import {
  PlusOutlined,
  DownloadOutlined,
  UploadOutlined,
} from "@ant-design/icons";
import { useCorporateClientPage } from "../hooks/useCorporateClientPage";

const { Title } = Typography;

export const CorporateClientPage = () => {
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
  } = useCorporateClientPage();

  return (
    <div
      style={{
        maxWidth: 1200,
        margin: "0 auto",
      }}
    >
      {contextHolder}
      <Space direction="vertical" size="large" style={{ width: "100%" }}>
        <Title level={3}>Lista de Ítems</Title>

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
            position: ["bottomCenter"],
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
          title={editingItem ? "Editar Ítem" : "Nuevo Ítem"}
          width={750}
          onClose={() => setDrawerVisible(false)}
          open={drawerVisible}
          destroyOnHidden={true}
          footer={
            <div style={{ display: "flex", gap: "10px" }}>
              <div style={{ display: "flex", gap: "10px" }}>
                <Button
                  variant="outlined"
                  color="default"
                  onClick={() => setDrawerVisible(false)}
                >
                  Cancelar
                </Button>
                <Button
                  variant="solid"
                  color="primary"
                  onClick={() => form.submit()}
                >
                  {editingItem ? "Actualizar" : "Crear"}
                </Button>
              </div>
            </div>
          }
        >
          <Form
            form={form}
            layout="vertical"
            onFinish={handleSave}
            initialValues={initialValues}
          >
            <Row gutter={16}>
              {/* Razón Social */}
              <Col span={12}>
                <Form.Item
                  name="companyName"
                  label="Razón Social"
                  rules={[
                    { required: true, message: "Ingresa la razón social" },
                  ]}
                >
                  <Input placeholder="Empresa SAC" />
                </Form.Item>
              </Col>

              {/* RUC */}
              <Col span={12}>
                <Form.Item
                  name="ruc"
                  label="RUC"
                  rules={[
                    // { required: true, message: "Ingresa el RUC" },
                    { len: 11, message: "El RUC debe tener 11 dígitos" },
                  ]}
                >
                  <Input placeholder="20123456789" maxLength={11} />
                </Form.Item>
              </Col>

              {/* Dirección */}
              <Col span={12}>
                <Form.Item
                  name="address"
                  label="Dirección"
                  // rules={[{ required: true, message: "Ingresa la dirección" }]}
                >
                  <Input placeholder="Av. Principal 123" />
                </Form.Item>
              </Col>

              {/* Distrito */}
              <Col span={12}>
                <Form.Item
                  name="district"
                  label="Distrito"
                  // rules={[{ required: true, message: "Ingresa el distrito" }]}
                >
                  <Input placeholder="San Isidro" />
                </Form.Item>
              </Col>

              {/* Persona de contacto */}
              <Col span={12}>
                <Form.Item
                  name="contactPerson"
                  label="Persona de contacto"
                  // rules={[{ required: true, message: "Ingresa el contacto" }]}
                >
                  <Input placeholder="Juan Pérez" />
                </Form.Item>
              </Col>

              {/* Teléfono */}
              <Col span={12}>
                <Form.Item
                  name="phone"
                  label="Teléfono"
                  rules={[
                    // { required: true, message: "Ingresa el teléfono" },
                    {
                      pattern: /^9\d{8}$/,
                      message:
                        "Ingresa un número de celular válido (9 dígitos, empieza con 9)",
                    },
                  ]}
                >
                  <Input placeholder="999999999" maxLength={9} />
                </Form.Item>
              </Col>

              {/* Plan */}
              <Col span={12}>
                <Form.Item
                  name="planName"
                  label="Plan contratado"
                  // rules={[{ required: true, message: "Selecciona un plan" }]}
                >
                  <Select placeholder="Selecciona un plan">
                    <Select.Option value="EMPRESARIAL 50 MB">
                      Empresarial 50 MB
                    </Select.Option>
                    <Select.Option value="EMPRESARIAL 100 MB">
                      Empresarial 100 MB
                    </Select.Option>
                    <Select.Option value="CORPORATIVO">
                      Corporativo
                    </Select.Option>
                  </Select>
                </Form.Item>
              </Col>

              {/* Fecha de instalación */}
              <Col span={12}>
                <Form.Item
                  name="installationDate"
                  label="Fecha de instalación"
                  // rules={[{ required: true, message: "Selecciona la fecha" }]}
                >
                  <DatePicker
                    style={{ width: "100%" }}
                    format="YYYY-MM-DD"
                    allowClear
                  />
                </Form.Item>
              </Col>

              {/* Día de facturación */}
              <Col span={12}>
                <Form.Item
                  name="billingDay"
                  label="Día de facturación"
                  rules={[
                    // {
                    //   required: true,
                    //   message: "Ingresa el día de facturación",
                    // },
                    {
                      type: "number",
                      min: 1,
                      max: 31,
                      message: "Debe ser entre 1 y 31",
                    },
                  ]}
                >
                  <InputNumber style={{ width: "100%" }} placeholder="Ej: 15" />
                </Form.Item>
              </Col>

              {/* Observaciones */}
              <Col span={24}>
                <Form.Item name="notes" label="Observaciones">
                  <Input.TextArea
                    rows={3}
                    placeholder="Notas adicionales del cliente"
                  />
                </Form.Item>
              </Col>
            </Row>
          </Form>
        </Drawer>
      </Space>
    </div>
  );
};
