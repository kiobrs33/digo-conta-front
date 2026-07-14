import { useEffect, useState } from "react";
import { Button, Form, message, Space, Tooltip } from "antd";
import type { ColumnsType } from "antd/es/table";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import dayjs from "dayjs";
import type { CorporatePayment } from "../types/corporatePaymentType";
import {
  createCorporatePayment,
  deleteCorporatePayment,
  getCorporatePayments,
  updateCorporatePayment,
} from "../services/corporatePayment";

export const useCorporatePaymentPage = () => {
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [selectedItemId, setSelectedItemId] = useState<number | null>(null);
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [editingItem, setEditingItem] = useState<CorporatePayment | null>(null);

  // Pagination and data states
  const [items, setItems] = useState<CorporatePayment[]>([]);
  const [loading, setLoading] = useState(false);
  const [page, setPage] = useState(1);
  const [pageSize, setPageSize] = useState(10);
  const [total, setTotal] = useState(0);
  const [searchText, setSearchText] = useState("");

  const [form] = Form.useForm();

  const [messageApi, contextHolder] = message.useMessage();

  const initialValues = {
    clientId: 0,
    paymentDate: null,
    billingYear: 0,
    billingMonth: 0,
    monthlyFee: 0,
    subtotal: 0,
    rentAmount: 0,
    discount: 0,
    paymentMethod: "",
    operationNumber: "",
    totalPaid: 0,
    receiptType: "", // TODO: agregar ENUMS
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

      const response = await getCorporatePayments({
        page,
        limit: pageSize,
        search: searchText || undefined,
      });

      setItems(response.data);
      setTotal(response.meta.total);
    } catch (error) {
      console.error(error);
      messageApi.error("Error al cargar los Pagos Corporativos");
    } finally {
      setLoading(false);
    }
  };

  const fetchCreateItem = async (body: CorporatePayment) => {
    try {
      const response = await createCorporatePayment(body);
      const createdItem = response.data;

      setItems((prev) => [createdItem, ...prev]);
      messageApi.success("Ítem creado");
    } catch (error) {
      console.log(error);
      messageApi.error("Error al crear ítem");
    }
  };

  const fetchUpdateItem = async (id: number, body: CorporatePayment) => {
    try {
      const response = await updateCorporatePayment(id, body);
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
      await deleteCorporatePayment(id);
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

  const openEditItemDrawer = (item: CorporatePayment) => {
    const payload = {
      ...item,
      paymentDate: item.paymentDate ? dayjs(item.paymentDate) : null,
    };

    setEditingItem(payload);
    form.setFieldsValue(payload);
    setDrawerVisible(true);
  };

  const handleSave = async (values: CorporatePayment) => {
    const payload = {
      ...values,
      paymentDate: values.paymentDate ? values.paymentDate : null,
    };

    if (editingItem) {
      // Other option => selectedItemId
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

  const columns: ColumnsType<CorporatePayment> = [
    {
      title: "ID",
      dataIndex: "id",
      key: "id",
      fixed: "left",
      sorter: (a, b) => a.id.toString().localeCompare(b.id.toString()),
    },
    {
      title: "Empresa",
      dataIndex: ["client", "companyName"],
      key: "companyName",
      fixed: "left",
      sorter: (a, b) =>
        a.client.companyName.localeCompare(b.client.companyName),
    },
    {
      title: "Ruc",
      dataIndex: ["client", "ruc"],
      key: "ruc",
      fixed: "left",
      sorter: (a, b) => a.client.ruc.localeCompare(b.client.ruc),
    },
    {
      title: "Telefono",
      dataIndex: ["client", "phone"],
      key: "phone",
      fixed: "left",
      sorter: (a, b) => a.client.phone.localeCompare(b.client.phone),
    },
    {
      title: "Año/Mes de facturación",
      key: "billingPeriod",
      render: (_, r) =>
        `${r.billingYear}/${String(r.billingMonth).padStart(2, "0")}`,
      sorter: (a, b) =>
        a.billingYear * 100 +
        a.billingMonth -
        (b.billingYear * 100 + b.billingMonth),
    },
    {
      title: "Met. Pago",
      dataIndex: "paymentMethod",
      key: "paymentMethod",
      sorter: (a, b) =>
        a.paymentMethod.toString().localeCompare(b.paymentMethod.toString()),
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
