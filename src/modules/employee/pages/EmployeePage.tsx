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
import { useEmployeePage } from "../hooks/useEmployeePage";

const { Title } = Typography;

export const EmployeePage = () => {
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
  } = useEmployeePage();

  return (
    <div
      style={{
        maxWidth: 1200,
        margin: "0 auto",
      }}
    >
      {contextHolder}
      <Space orientation="vertical" size="large" style={{ width: "100%" }}>
        <Title level={3}>Lista de Trabajadores</Title>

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
          title={editingItem ? "Editar Trabajador" : "Nuevo Trabajador"}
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
          <Form
            form={form}
            layout="vertical"
            onFinish={handleSave}
            initialValues={initialValues}
          >
            <Row gutter={16}>
              {/* Nombres */}
              <Col span={12}>
                <Form.Item
                  name="firstName"
                  label="Nombres"
                  rules={[{ required: true, message: "Ingresa los nombres" }]}
                >
                  <Input placeholder="Juan Carlos" />
                </Form.Item>
              </Col>

              {/* Apellidos */}
              <Col span={12}>
                <Form.Item
                  name="lastName"
                  label="Apellidos"
                  rules={[{ required: true, message: "Ingresa los apellidos" }]}
                >
                  <Input placeholder="Pérez Gómez" />
                </Form.Item>
              </Col>

              {/* Documento */}
              <Col span={12}>
                <Form.Item
                  name="documentNumber"
                  label="Documento"
                  rules={[
                    { required: true, message: "Ingresa el documento" },
                    { len: 8, message: "Debe tener 8 dígitos" },
                  ]}
                >
                  <Input placeholder="12345678" maxLength={8} />
                </Form.Item>
              </Col>

              {/* Cuenta sueldo */}
              <Col span={12}>
                <Form.Item
                  label="Cuenta Sueldo"
                  name="salaryAccount"
                  rules={[
                    {
                      required: true,
                      message: "La cuenta sueldo es obligatoria",
                    },
                    {
                      pattern: /^[0-9]{10,20}$/,
                      message: "Debe tener entre 10 y 20 dígitos",
                    },
                  ]}
                >
                  <Input
                    placeholder="Ingrese número de cuenta"
                    inputMode="numeric"
                    maxLength={20}
                    onChange={(e) => {
                      e.target.value = e.target.value.replace(/\D/g, "");
                    }}
                  />
                </Form.Item>
              </Col>

              {/* Fecha de ingreso */}
              <Col span={12}>
                <Form.Item
                  name="hireDate"
                  label="Fecha de Ingreso"
                  rules={[{ required: true, message: "Selecciona la fecha" }]}
                >
                  <DatePicker style={{ width: "100%" }} format="YYYY-MM-DD" />
                </Form.Item>
              </Col>

              {/* Día de pago */}
              <Col span={12}>
                <Form.Item
                  name="payDay"
                  label="Día de Pago"
                  rules={[
                    { required: true, message: "Selecciona el día de pago" },
                  ]}
                >
                  <Select placeholder="Selecciona">
                    <Select.Option value="15">15</Select.Option>
                    <Select.Option value="30">30</Select.Option>
                  </Select>
                </Form.Item>
              </Col>

              {/* Sueldo base */}
              <Col span={12}>
                <Form.Item
                  name="baseSalary"
                  label="Sueldo Base"
                  rules={[
                    { required: true, message: "Ingresa el sueldo base" },
                  ]}
                >
                  <InputNumber style={{ width: "100%" }} min={0} prefix="S/ " />
                </Form.Item>
              </Col>

              {/* Sueldo declarado */}
              <Col span={12}>
                <Form.Item
                  name="declaredSalary"
                  label="Sueldo Declarado"
                  rules={[
                    { required: true, message: "Ingresa el sueldo declarado" },
                  ]}
                >
                  <InputNumber style={{ width: "100%" }} min={0} prefix="S/ " />
                </Form.Item>
              </Col>

              {/* Sistema de pensiones */}
              <Col span={12}>
                <Form.Item
                  name="pensionSystem"
                  label="Sistema de Pensiones"
                  rules={[{ required: true, message: "Selecciona el sistema" }]}
                >
                  <Select placeholder="Selecciona">
                    <Select.Option value="AFP">AFP</Select.Option>
                    <Select.Option value="ONP">ONP</Select.Option>
                  </Select>
                </Form.Item>
              </Col>

              {/* Seguro de salud */}
              <Col span={12}>
                <Form.Item
                  name="healthInsurance"
                  label="Seguro de Salud"
                  rules={[{ required: true, message: "Ingresa el monto" }]}
                >
                  <InputNumber style={{ width: "100%" }} min={0} prefix="S/ " />
                </Form.Item>
              </Col>

              {/* Acepta plan */}
              <Col span={24}>
                <Form.Item name="acceptsPlan" valuePropName="checked">
                  <Checkbox>Acepta plan corporativo</Checkbox>
                </Form.Item>
              </Col>
            </Row>
          </Form>
        </Drawer>
      </Space>
    </div>
  );
};
