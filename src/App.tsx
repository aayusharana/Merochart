import { BrowserRouter } from "react-router-dom";
import AppContextProvider from "@crema/context/AppContextProvider";
import AppThemeProvider from "@crema/context/AppThemeProvider";
import AppLocaleProvider from "@crema/context/AppLocaleProvider";
// import AppAuthProvider from "@crema/core/AppAuthProvider";
import AuthRoutes from "@crema/components/AuthRoutes";
import AppLayout from "@crema/core/AppLayout";
import "@crema/mockapi";
import { GlobalStyles } from "@crema/core/theme/GlobalStyle";
import { Normalize } from "styled-normalize";
import { useThemeContext } from "@crema/context/AppContextProvider/ThemeContextProvider";
import "./styles/index.css";
import { PersistGate } from "redux-persist/integration/react";
// import { persistor, store } from "src/Redux/store";
// import { Provider as ReduxProvider } from 'react-redux';
// import { PersistGate } from 'redux-persist/integration/react';
import {Provider as ReduxProvider} from "react-redux";
import {store, persistor} from "./Redux/store";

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
                <AuthRoutes>
                  <GlobalStyles theme={theme} />
                  <Normalize />
                  <AppLayout />
                </AuthRoutes>
                {/* </AppAuthProvider> */}
              </BrowserRouter>
              {/* </Switch> */}
            </AppLocaleProvider>
          </AppThemeProvider>
        </AppContextProvider>
      </PersistGate>
    </ReduxProvider>
  );
}

export default App;
