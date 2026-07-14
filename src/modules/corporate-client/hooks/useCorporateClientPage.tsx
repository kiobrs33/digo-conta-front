import { useEffect, useState } from "react";
import { Button, Form, message, Space, Tooltip } from "antd";
import type { ColumnsType } from "antd/es/table";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import type {
  CorporateClient,
  CorporateClientDto,
} from "../types/corporateClientType";
import {
  createCorporateClient,
  deleteCorporateClient,
  getCorporateClients,
  updateCorporateClient,
} from "../services/corporateClientService";
import dayjs from "dayjs";

export const useCorporateClientPage = () => {
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [selectedItemId, setSelectedItemId] = useState<number | null>(null);
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [editingItem, setEditingItem] = useState<CorporateClient | null>(null);

  // Pagination and data states
  const [items, setItems] = useState<CorporateClient[]>([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [total, setTotal] = useState(0);
  const [searchText, setSearchText] = useState("");

  const [form] = Form.useForm();

  const [messageApi, contextHolder] = message.useMessage();

  const initialValues = {
    companyName: "",
    ruc: "",
    address: "",
    contactPerson: "",
    district: "",
    phone: "",
    planName: "",
    installationDate: null,
    billingDay: 1,
    notes: "",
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

      const response = await getCorporateClients({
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

  const fetchCreateItem = async (body: CorporateClientDto) => {
    try {
      const response = await createCorporateClient(body);
      const createdItem = response.data;

      setItems((prev) => [createdItem, ...prev]);
      messageApi.success("Ítem creado");
    } catch (error) {
      console.log(error);
      messageApi.error("Error al crear ítem");
    }
  };

  const fetchUpdateItem = async (id: number, body: CorporateClientDto) => {
    try {
      const response = await updateCorporateClient(id, body);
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
      await deleteCorporateClient(id);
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

  const openEditItemDrawer = (item: CorporateClient) => {
    const payload = {
      ...item,
      installationDate: item.installationDate
        ? dayjs(item.installationDate)
        : null,
    };

    console.log(
      dayjs(item.installationDate).toString(),
      dayjs(item.installationDate),
    );

    setEditingItem(payload);
    form.setFieldsValue(payload);
    setDrawerVisible(true);
  };

  const handleSave = async (values: CorporateClientDto) => {
    const payload = {
      ...values,
      installationDate: values.installationDate
        ? values.installationDate
        : null,
    };

    if (editingItem) {
      await fetchUpdateItem(editingItem.id, {
        ...editingItem,
        ...payload,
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

  const columns: ColumnsType<CorporateClient> = [
    {
      title: "ID",
      dataIndex: "id",
      key: "id",
      fixed: "left",
      sorter: (a, b) => a.id.toString().localeCompare(b.id.toString()),
    },
    {
      title: "Nombre",
      dataIndex: "companyName",
      key: "companyName",
      fixed: "left",
      sorter: (a, b) => a.companyName.localeCompare(b.companyName),
    },
    {
      title: "Ruc",
      dataIndex: "ruc",
      key: "ruc",
      sorter: (a, b) => a.ruc.localeCompare(b.ruc),
    },
    {
      title: "Distrito",
      dataIndex: "district",
      key: "district",
      sorter: (a, b) => a.district.localeCompare(b.district),
    },
    {
      title: "Telefono",
      dataIndex: "phone",
      key: "phone",
      sorter: (a, b) => a.phone.localeCompare(b.phone),
    },
    {
      title: "Plan",
      dataIndex: "planName",
      key: "planName",
      sorter: (a, b) => a.planName.localeCompare(b.planName),
    },
    {
      title: "Dia de Pago",
      dataIndex: "billingDay",
      key: "billingDay",
      sorter: (a, b) =>
        a.billingDay.toString().localeCompare(b.billingDay.toString()),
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
