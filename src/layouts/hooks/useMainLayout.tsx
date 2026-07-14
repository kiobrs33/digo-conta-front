import { theme } from "antd";
import React, { useState } from "react";
import { useNavigate } from "react-router";
import { useAppDispatch, useAppSelector } from "../../store/hooks/useRedux";
import { LogoutOutlined, UserOutlined } from "@ant-design/icons";
import { logout } from "../../modules/auth/store/authSlice";
import { layoutMenuItems } from "../../config/menu.config";

// Definición del tipo MenuItem para tipar los elementos del menú
type MenuItem = {
  key: string;
  label: string;
  icon?: React.ReactNode;
  path?: string;
  children?: MenuItem[];
};

export const useMainLayout = () => {
  const {
    token: { colorBgContainer },
  } = theme.useToken();
  const [collapsed, setCollapsed] = useState(false);
  const navigate = useNavigate();
  const dispatch = useAppDispatch();
  const { user } = useAppSelector((state) => state.auth);

  // Menú desplegable del usuario (Header)
  const userMenuItems = {
    items: [
      {
        key: "profile",
        label: "Ver perfil",
        icon: <UserOutlined />,
        onClick: () => navigate("/profile"),
      },
      {
        key: "logout",
        label: "Cerrar sesión",
        icon: <LogoutOutlined />,
        onClick: () => handleLogout(),
      },
    ],
  };

  const handleMenuClick = (key: string, items: MenuItem[]): void => {
    const findPath = (items: MenuItem[]): string | undefined => {
      for (const item of items) {
        if (item.key === key && item.path) return item.path;
        if (item.children) {
          const result = findPath(item.children);
          if (result) return result;
        }
      }
      return undefined;
    };

    const path = findPath(items);
    if (path) navigate(path);
  };

  const handleLogout = () => {
    dispatch(logout());
  };

  return {
    collapsed,
    setCollapsed,
    layoutMenuItems,
    colorBgContainer,
    userMenuItems,
    handleMenuClick,
    user,
  };
};
