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
} from "antd";
import {
  PlusOutlined,
  DownloadOutlined,
  UploadOutlined,
} from "@ant-design/icons";
import { useUserPage } from "../hooks/useUserPage";

const { Title } = Typography;

export const UserPage = () => {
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
  } = useUserPage();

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
              {/* Nombre */}
              <Col span={12}>
                <Form.Item
                  name="firstName"
                  label="Nombre"
                  rules={[{ required: true, message: "Ingresa el nombre" }]}
                >
                  <Input placeholder="Nombre del usuario" />
                </Form.Item>
              </Col>

              {/* Apellido */}
              <Col span={12}>
                <Form.Item
                  name="lastName"
                  label="Apellido"
                  rules={[{ required: true, message: "Ingresa el apellido" }]}
                >
                  <Input placeholder="Apellido del usuario" />
                </Form.Item>
              </Col>

              {/* Email */}
              <Col span={12}>
                <Form.Item
                  name="email"
                  label="Correo electrónico"
                  rules={[
                    { required: true, message: "Ingresa el correo" },
                    { type: "email", message: "Correo no válido" },
                  ]}
                >
                  <Input placeholder="correo@ejemplo.com" />
                </Form.Item>
              </Col>

              {/* Username */}
              <Col span={12}>
                <Form.Item
                  name="username"
                  label="Nombre de usuario"
                  rules={[
                    { required: true, message: "Ingresa el nombre de usuario" },
                  ]}
                >
                  <Input placeholder="Ejemplo: jlopez" />
                </Form.Item>
              </Col>

              {/* Password */}
              <Col span={12}>
                <Form.Item
                  name="password"
                  label="Contraseña"
                  rules={[
                    {
                      required: !editingItem,
                      message: "Ingresa la contraseña",
                    },
                    { min: 8, message: "Mínimo 6 caracteres" },
                  ]}
                >
                  <Input.Password placeholder="********" />
                </Form.Item>
              </Col>

              {/* Rol */}
              <Col span={12}>
                <Form.Item
                  name="role"
                  label="Rol"
                  rules={[{ required: true, message: "Selecciona un rol" }]}
                >
                  <Select placeholder="Selecciona un rol">
                    <Select.Option value="ADMIN">Administrador</Select.Option>
                    <Select.Option value="USER">Usuario</Select.Option>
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
