import "antd/dist/reset.css";
import { BrowserRouter } from "react-router";
import { AppRouter } from "./router/AppRouter";
import { AppProviders } from "./antd/AppProviders";
import { Provider } from "react-redux";
import { store } from "./store/store";

function App() {
  return (
    <Provider store={store}>
      <AppProviders>
        <BrowserRouter>
          <AppRouter />
        </BrowserRouter>
      </AppProviders>
    </Provider>
  );
}

export default App;
