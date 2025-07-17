import { Provider as ReduxProvider } from "react-redux";
import { BrowserRouter } from "react-router-dom";
import { PersistGate } from "redux-persist/integration/react";
import { Normalize } from "styled-normalize";

// import AppAuthProvider from "@crema/core/AppAuthProvider";
import AuthRoutes from "@crema/components/AuthRoutes";
import AppContextProvider from "@crema/context/AppContextProvider";
import AppLocaleProvider from "@crema/context/AppLocaleProvider";
import AppThemeProvider from "@crema/context/AppThemeProvider";
import AppLayout from "@crema/core/AppLayout";
import "@crema/mockapi";
import { persistor, store } from "@/store/store";
import { useThemeContext } from "@crema/context/AppContextProvider/ThemeContextProvider";
import { GlobalStyles } from "@crema/core/theme/GlobalStyle";

import "./styles/index.css";
import LiveData from "./modules/dashboards/Market/LiveMarket/LiveData";

function App() {
  const { theme } = useThemeContext();

  return (
    <ReduxProvider store={store}>
      <PersistGate persistor={persistor}>
        <AppContextProvider>
          <AppThemeProvider>
            <AppLocaleProvider>
              {/* <Switch> */}
              <BrowserRouter>
                {/* <AppAuthProvider> */}
                {/* <AuthRoutes> */}
                <GlobalStyles theme={theme} />
                <Normalize />
                <AppLayout />
                {/* </AuthRoutes> */}
                {/* </AppAuthProvider> */}
              </BrowserRouter>
              <LiveData />
              {/* </Switch> */}
            </AppLocaleProvider>
          </AppThemeProvider>
        </AppContextProvider>
      </PersistGate>
    </ReduxProvider>
  );
}

export default App;
