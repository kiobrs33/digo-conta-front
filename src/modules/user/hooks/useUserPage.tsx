import { useEffect, useState } from "react";
import { Button, Form, message, Space, Tooltip } from "antd";
import type { ColumnsType } from "antd/es/table";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import type { User, UserDto } from "../types/userType";
import {
  createUser,
  deleteUser,
  getUsers,
  updateUser,
} from "../services/userService";

export const useUserPage = () => {
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [selectedItemId, setSelectedItemId] = useState<number | null>(null);
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [editingItem, setEditingItem] = useState<User | null>(null);

  // Pagination and data states
  const [items, setItems] = useState<User[]>([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [total, setTotal] = useState(0);
  const [searchText, setSearchText] = useState("");

  const [form] = Form.useForm();

  const [messageApi, contextHolder] = message.useMessage();

  const initialValues = {
    firstName: "",
    lastName: "",
    email: "",
    username: "",
    password: "",
    role: "USER",
  };

  useEffect(() => {
    fetchGetItems();
  }, [page, pageSize, searchText]);

  const handleSearch = (value: string) => {
    value = value.trim();
    setPage(1);
    setSearchText(value);
  };

  const fetchGetItems = async () => {
    try {
      setLoading(true);

      const response = await getUsers({
        page,
        limit: pageSize,
        search: searchText || undefined,
      });

      setItems(response.data);
      setTotal(response.meta.total);
    } catch (error) {
      console.error(error);
      messageApi.error("Error al cargar usuarios");
    } finally {
      setLoading(false);
    }
  };

  const fetchCreateItem = async (body: UserDto) => {
    try {
      const response = await createUser(body);
      const createdItem = response.data;

      setItems((prev) => [createdItem, ...prev]);
      messageApi.success("Ítem creado");
    } catch (error) {
      console.log(error);
      messageApi.error("Error al crear ítem");
    }
  };

  const fetchUpdateItem = async (id: number, body: UserDto) => {
    try {
      const response = await updateUser(id, body);
      const updatedItem = response.data;

      setItems((prev) =>
        prev.map((item) => (item.id === updatedItem.id ? updatedItem : item)),
      );

      messageApi.success("Ítem actualizado");
    } catch (error) {
      console.log(error);
      messageApi.error("Error al actualizar ítem");
    }
  };

  const fetchDeleteItem = async (id: number) => {
    try {
      await deleteUser(id);
      const updatedItems = items.filter((item) => item.id !== id);

      setItems(updatedItems);
      messageApi.success("Ítem eliminado");
    } catch (error) {
      console.log(error);
      messageApi.error("Error al eliminar ítem");
    }
  };

  const openNewItemDrawer = () => {
    setEditingItem(null);
    form.resetFields();
    setDrawerVisible(true);
  };

  const openEditItemDrawer = (item: User) => {
    setEditingItem(item);
    form.setFieldsValue(item);
    setDrawerVisible(true);
  };

  const handleSave = async (values: UserDto) => {
    if (editingItem) {
      await fetchUpdateItem(editingItem.id, {
        ...editingItem,
        ...values,
        password: values.password?.trim() || undefined,
      });
    } else {
      await fetchCreateItem(values);
    }

    // Limpiando campos
    setEditingItem(null);
    form.resetFields();
    setDrawerVisible(false);
  };

  const handleDeleteConfirm = async () => {
    if (selectedItemId !== null) {
      await fetchDeleteItem(selectedItemId);
    }
    setDeleteModalVisible(false);
    setSelectedItemId(null);
  };

  const handleDeleteClick = (id: number) => {
    setSelectedItemId(id);
    setDeleteModalVisible(true);
  };

  const columns: ColumnsType<User> = [
    {
      title: "ID",
      dataIndex: "id",
      key: "id",
      fixed: "left",
      sorter: (a, b) => a.id.toString().localeCompare(b.id.toString()),
    },
    {
      title: "Nombres",
      dataIndex: "firstName",
      key: "firstName",
      sorter: (a, b) => a.firstName.localeCompare(b.firstName),
    },
    {
      title: "Apellidos",
      dataIndex: "lastName",
      key: "lastNames",
      sorter: (a, b) => a.lastName.localeCompare(b.lastName),
    },
    {
      title: "Username",
      dataIndex: "username",
      key: "username",
      sorter: (a, b) => a.username.localeCompare(b.username),
    },
    {
      title: "Acciones",
      key: "actions",
      align: "center",
      render: (_, record) => (
        <Space>
          <Tooltip title="Editar">
            <Button
              type="primary"
              icon={<EditOutlined />}
              onClick={() => openEditItemDrawer(record)}
            />
          </Tooltip>
          <Tooltip title="Eliminar">
            <Button
              type="primary"
              variant="solid"
              color="danger"
              icon={<DeleteOutlined />}
              onClick={() => handleDeleteClick(record.id)}
            />
          </Tooltip>
        </Space>
      ),
    },
  ];

  return {
    items,
    setItems,
    searchText,
    setSearchText,
    pageSize,
    setPageSize,
    deleteModalVisible,
    setDeleteModalVisible,
    selectedItemId,
    setSelectedItemId,
    drawerVisible,
    setDrawerVisible,
    editingItem,
    setEditingItem,
    loading,
    setLoading,
    form,
    fetchGetItems,
    fetchCreateItem,
    fetchUpdateItem,
    fetchDeleteItem,
    openNewItemDrawer,
    openEditItemDrawer,
    handleSave,
    handleDeleteConfirm,
    handleDeleteClick,
    columns,
    handleSearch,
    page,
    total,
    setPage,
    initialValues,
    contextHolder,
  };
};
