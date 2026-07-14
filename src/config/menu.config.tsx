import {
  BankOutlined,
  CreditCardOutlined,
  DashboardOutlined,
  DollarOutlined,
  SettingOutlined,
  TeamOutlined,
  UserOutlined,
} from "@ant-design/icons";

export const layoutMenuItems = [
  {
    key: "dashboard",
    icon: <DashboardOutlined />,
    label: "Dashboard",
    path: "/dashboard/",
  },
  {
    key: "users",
    icon: <UserOutlined />,
    label: "Usuarios",
    path: "/dashboard/user",
  },
  {
    key: "corporate-client",
    icon: <BankOutlined />,
    label: "Clientes Corporativos",
    path: "/dashboard/corporate-client",
  },
  {
    key: "employee",
    icon: <TeamOutlined />,
    label: "Trabajadores",
    path: "/dashboard/employee",
  },
  {
    key: "payments",
    icon: <DollarOutlined />,
    label: "Pagos",
    children: [
      {
        key: "payments-list",
        label: "Lista de Pagos",
        path: "/dashboard/corporate-payment",
      },
      {
        key: "payments-create",
        label: "Crear Pago",
        path: "/dashboard/payment/create",
      },
    ],
  },
  {
    key: "expenses",
    icon: <CreditCardOutlined />,
    label: "Gastos",
    children: [
      {
        key: "expenses-list",
        label: "Lista de Gastos",
        path: "/dashboard/expense",
      },
      {
        key: "expenses-categories",
        label: "Categorías de Gastos",
        path: "/dashboard/expense",
      },
      {
        key: "expenses-create",
        label: "Crear Gasto",
        path: "/dashboard/expense/create",
      },
    ],
  },
  {
    key: "settings",
    icon: <SettingOutlined />,
    label: "Configuración",
    path: "/dashboard/setting",
  },
];
