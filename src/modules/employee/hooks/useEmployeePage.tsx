import { useEffect, useState } from "react";
import { Button, Form, message, Space, Tooltip } from "antd";
import type { ColumnsType } from "antd/es/table";
import { EditOutlined, DeleteOutlined } from "@ant-design/icons";
import type { Employee, EmployeeDto } from "../types/employeeType";
import {
  createEmployee,
  deleteEmployee,
  getEmployees,
  updateEmployee,
} from "../services/employeeService";
import dayjs from "dayjs";

export const useEmployeePage = () => {
  const [deleteModalVisible, setDeleteModalVisible] = useState(false);
  const [selectedItemId, setSelectedItemId] = useState<number | null>(null);
  const [drawerVisible, setDrawerVisible] = useState(false);
  const [editingItem, setEditingItem] = useState<Employee | null>(null);

  // Pagination and data states
  const [items, setItems] = useState<Employee[]>([]);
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
    documentNumber: "",
    salaryAccount: "",
    hireDate: null,
    acceptsPlan: false,
    baseSalary: 0,
    payDay: "",
    declaredSalary: 0,
    pensionSystem: "",
    healthInsurance: 0,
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

      const response = await getEmployees({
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

  const fetchCreateItem = async (body: EmployeeDto) => {
    try {
      const response = await createEmployee(body);
      const createdItem = response.data;

      setItems((prev) => [createdItem, ...prev]);
      messageApi.success("Ítem creado");
    } catch (error) {
      console.log(error);
      messageApi.error("Error al crear ítem");
    }
  };

  const fetchUpdateItem = async (id: number, body: EmployeeDto) => {
    try {
      const response = await updateEmployee(id, body);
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
      await deleteEmployee(id);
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

  const openEditItemDrawer = (item: Employee) => {
    const payload = {
      ...item,
      hireDate: item.hireDate ? dayjs(item.hireDate) : null,
    };

    setEditingItem(payload);
    form.setFieldsValue(payload);
    setDrawerVisible(true);
  };

  const handleSave = async (values: EmployeeDto) => {
    const payload = {
      ...values,
      hireDate: values.hireDate ? values.hireDate : null,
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

  const columns: ColumnsType<Employee> = [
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
      fixed: "left",
      sorter: (a, b) => a.firstName.localeCompare(b.firstName),
    },
    {
      title: "Apellidos",
      dataIndex: "lastName",
      key: "lastName",
      sorter: (a, b) => a.lastName.localeCompare(b.lastName),
    },
    {
      title: "Salario Base",
      dataIndex: "baseSalary",
      key: "baseSalary",
      sorter: (a, b) =>
        a.baseSalary.toString().localeCompare(b.baseSalary.toString()),
    },
    {
      title: "Dia de Pago",
      dataIndex: "payDay",
      key: "payDay",
      sorter: (a, b) => a.payDay.localeCompare(b.payDay),
    },
    {
      title: "Salario declarado",
      dataIndex: "declaredSalary",
      key: "declaredSalary",
      sorter: (a, b) =>
        a.declaredSalary.toString().localeCompare(b.declaredSalary.toString()),
    },
    {
      title: "Sistema de Pensión",
      dataIndex: "pensionSystem",
      key: "pensionSystem",
      sorter: (a, b) => a.pensionSystem.localeCompare(b.pensionSystem),
    },
    {
      title: "Seguro de salud",
      dataIndex: "healthInsurance",
      key: "healthInsurance",
      sorter: (a, b) =>
        a.healthInsurance
          .toString()
          .localeCompare(b.healthInsurance.toString()),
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
