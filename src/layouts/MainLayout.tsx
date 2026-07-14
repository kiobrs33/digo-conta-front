import {
  MenuFoldOutlined,
  MenuUnfoldOutlined,
  UserOutlined,
} from "@ant-design/icons";
import { Avatar, Button, Dropdown, Layout, Menu } from "antd";
import { Outlet } from "react-router";
import { useMainLayout } from "./hooks/useMainLayout";

const { Header, Sider, Content } = Layout;

export const MainLayout = () => {
  const {
    collapsed,
    setCollapsed,
    layoutMenuItems,
    colorBgContainer,
    userMenuItems,
    handleMenuClick,
    user,
  } = useMainLayout();

  return (
    <Layout style={{ minHeight: "100vh" }}>
      <Sider
        trigger={null}
        collapsible
        collapsed={collapsed}
        onCollapse={(value) => setCollapsed(value)}
        width={250}
      >
        <div className="demo-logo-vertical" />
        <div
          style={{
            height: 32,
            margin: 16,
            background: "#1677ff",
            textAlign: "center",
            lineHeight: "32px",
            color: "white",
            fontWeight: "bold",
            userSelect: "none",
            borderRadius: "10px",
          }}
        >
          {collapsed ? "DC" : "DIGO CONTABILIDAD"}
        </div>
        <Menu
          theme="dark"
          mode="inline"
          defaultSelectedKeys={["1"]}
          onClick={({ key }) => handleMenuClick(key, layoutMenuItems)}
          items={layoutMenuItems.map((item) => {
            if (item.children) {
              return {
                key: item.key,
                icon: item.icon,
                label: item.label,
                children: item.children.map((child) => ({
                  key: child.key,
                  label: child.label,
                })),
              };
            }
            return {
              key: item.key,
              icon: item.icon,
              label: item.label,
            };
          })}
        />
      </Sider>
      <Layout>
        <Header
          style={{
            padding: "0 24px",
            background: colorBgContainer,
            borderBottom: "1px solid #f0f0f0",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
          }}
        >
          <Button
            type="text"
            icon={collapsed ? <MenuUnfoldOutlined /> : <MenuFoldOutlined />}
            onClick={() => setCollapsed(!collapsed)}
            style={{
              fontSize: "16px",
              width: 64,
              height: 64,
            }}
          />
          <h2 style={{ margin: 0 }}>Hola 👋 {user?.firstName}</h2>

          {/* Dropdown del usuario */}
          <Dropdown menu={userMenuItems} placement="bottomRight" arrow>
            <div
              style={{
                cursor: "pointer",
                display: "flex",
                alignItems: "center",
                gap: 8,
              }}
            >
              <span>{user?.username}</span>
              <Avatar icon={<UserOutlined />} />
            </div>
          </Dropdown>
        </Header>
        <Content
          style={{
            margin: "20px 20px",
            padding: 30,
            minHeight: 250,
            background: colorBgContainer,
            borderRadius: 5,
          }}
        >
          <Outlet />
        </Content>
      </Layout>
    </Layout>
  );
};
