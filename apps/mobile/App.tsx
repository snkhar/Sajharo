import { StatusBar } from "expo-status-bar";
import { SafeAreaProvider } from "react-native-safe-area-context";
import { AppNavigator } from "./src/navigation/AppNavigator";
import { AppShell, useAppMode } from "./src/shell";
import { CustomerProvider, useCustomer } from "./src/theme/customer-context";
import { WorkerNavigator } from "./src/worker/WorkerNavigator";
import { WorkerProvider } from "./src/worker/worker-context";

function Root() {
  const { appearance } = useCustomer();
  const { area } = useAppMode();
  return (
    <>
      <StatusBar style={appearance === "dark" ? "light" : "dark"} />
      {area === "worker" ? (
        <WorkerProvider>
          <WorkerNavigator />
        </WorkerProvider>
      ) : (
        <AppNavigator />
      )}
    </>
  );
}

export default function App() {
  return (
    <SafeAreaProvider>
      <CustomerProvider>
        <AppShell>
          <Root />
        </AppShell>
      </CustomerProvider>
    </SafeAreaProvider>
  );
}
