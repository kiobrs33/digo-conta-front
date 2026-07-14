import { ConfigProvider } from "antd";
import esES from "antd/locale/es_ES";

export const AppProviders = ({ children }: { children: React.ReactNode }) => {
  return (
    <ConfigProvider
      locale={esES}
      theme={{
        token: {
          colorPrimary: "#1677ff",
          // colorPrimary: "#011B7C",
          borderRadius: 5,
        },
      }}
    >
      {children}
    </ConfigProvider>
  );
};
