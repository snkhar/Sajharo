import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AppNavigator } from "./src/navigation/AppNavigator";
import { CustomerProvider, useCustomer } from "./src/theme/customer-context";

function Root() {
  const { appearance } = useCustomer();
  return (
    <>
      <StatusBar style={appearance === "dark" ? "light" : "dark"} />
      <AppNavigator />
    </>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <CustomerProvider>
        <Root />
      </CustomerProvider>
    </SafeAreaProvider>
  );
}
