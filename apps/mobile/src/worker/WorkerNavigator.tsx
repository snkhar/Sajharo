import { DarkTheme, DefaultTheme, NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTokens } from "../components/ui";
import { EarningsScreen } from "./EarningsScreen";
import { LoginScreen, RegisterScreen } from "./GateScreens";
import { WorkerHomeScreen } from "./HomeScreen";
import { JobDetailScreen, JobHistoryScreen, JobListScreen, RequestListScreen } from "./JobScreens";
import {
  WorkerPersonalScreen,
  WorkerProfileScreen,
  WorkerSettingsScreen,
  WorkerSkillsScreen,
  WorkerVerificationScreen,
} from "./ProfileScreens";
import type {
  GateParamList,
  WorkerJobStackParamList,
  WorkerProfileStackParamList,
  WorkerRequestStackParamList,
  WorkerTabParamList,
} from "./types";
import { useWorker } from "./worker-context";

const Tab = createBottomTabNavigator<WorkerTabParamList>();
const Gate = createNativeStackNavigator<GateParamList>();
const Requests = createNativeStackNavigator<WorkerRequestStackParamList>();
const Jobs = createNativeStackNavigator<WorkerJobStackParamList>();
const Profile = createNativeStackNavigator<WorkerProfileStackParamList>();

export function WorkerNavigator() {
  const { workspace } = useWorker();
  const { colors, appearance } = useTokens();
  const base = appearance === "dark" ? DarkTheme : DefaultTheme;
  const navigationTheme = {
    ...base,
    colors: {
      ...base.colors,
      primary: colors.accent,
      background: colors.canvas,
      card: colors.canvas,
      text: colors.text,
      border: colors.border,
      notification: colors.accent,
    },
  };
  return (
    <NavigationContainer theme={navigationTheme}>
      {workspace.entered ? <WorkerTabs /> : <GateNavigator />}
    </NavigationContainer>
  );
}

function GateNavigator() {
  const { colors, copy } = useTokens();
  return (
    <Gate.Navigator screenOptions={stackScreenOptions(colors.canvas, colors.text)}>
      <Gate.Screen name="Login" component={LoginScreen} options={{ title: copy.worker.gate.loginTitle }} />
      <Gate.Screen name="Register" component={RegisterScreen} options={{ title: copy.worker.gate.registerTitle }} />
    </Gate.Navigator>
  );
}

function WorkerTabs() {
  const { colors, copy } = useTokens();
  const insets = useSafeAreaInsets();
  return (
    <Tab.Navigator
      screenOptions={{
        headerShown: false,
        tabBarActiveTintColor: colors.accent,
        tabBarInactiveTintColor: colors.muted,
        tabBarStyle: {
          backgroundColor: colors.canvas,
          borderTopColor: colors.border,
          height: 78 + insets.bottom,
          paddingTop: 8,
          paddingBottom: Math.max(insets.bottom, 12),
        },
        tabBarItemStyle: { paddingVertical: 2, paddingHorizontal: 0 },
        tabBarLabelStyle: { fontSize: 10, lineHeight: 13, fontWeight: "600" },
      }}
    >
      <Tab.Screen
        name="WorkerHome"
        component={WorkerHomeScreen}
        options={{ title: copy.worker.tabs.home, tabBarIcon: ({ color, size }) => <Ionicons name="home" color={color} size={size} /> }}
      />
      <Tab.Screen
        name="WorkerRequests"
        component={RequestNavigator}
        options={{ title: copy.worker.tabs.requests, tabBarIcon: ({ color, size }) => <Ionicons name="mail" color={color} size={size} /> }}
      />
      <Tab.Screen
        name="WorkerJobs"
        component={JobNavigator}
        options={{ title: copy.worker.tabs.jobs, tabBarIcon: ({ color, size }) => <Ionicons name="briefcase" color={color} size={size} /> }}
      />
      <Tab.Screen
        name="WorkerEarnings"
        component={EarningsScreen}
        options={{ title: copy.worker.tabs.earnings, tabBarIcon: ({ color, size }) => <Ionicons name="wallet" color={color} size={size} /> }}
      />
      <Tab.Screen
        name="WorkerProfile"
        component={ProfileNavigator}
        options={{ title: copy.worker.tabs.profile, tabBarIcon: ({ color, size }) => <Ionicons name="person" color={color} size={size} /> }}
      />
    </Tab.Navigator>
  );
}

function RequestNavigator() {
  const { colors, copy } = useTokens();
  return (
    <Requests.Navigator screenOptions={stackScreenOptions(colors.canvas, colors.text)}>
      <Requests.Screen name="RequestList" component={RequestListScreen} options={{ headerShown: false }} />
      <Requests.Screen name="JobDetail" component={JobDetailScreen} options={{ title: copy.worker.home.openJob }} />
    </Requests.Navigator>
  );
}

function JobNavigator() {
  const { colors, copy } = useTokens();
  return (
    <Jobs.Navigator screenOptions={stackScreenOptions(colors.canvas, colors.text)}>
      <Jobs.Screen name="JobList" component={JobListScreen} options={{ headerShown: false }} />
      <Jobs.Screen name="JobHistory" component={JobHistoryScreen} options={{ title: copy.worker.jobs.history }} />
      <Jobs.Screen name="JobDetail" component={JobDetailScreen} options={{ title: copy.worker.home.openJob }} />
    </Jobs.Navigator>
  );
}

function ProfileNavigator() {
  const { colors, copy } = useTokens();
  return (
    <Profile.Navigator screenOptions={stackScreenOptions(colors.canvas, colors.text)}>
      <Profile.Screen name="WorkerProfileMain" component={WorkerProfileScreen} options={{ headerShown: false }} />
      <Profile.Screen name="WorkerPersonal" component={WorkerPersonalScreen} options={{ title: copy.worker.profile.personal }} />
      <Profile.Screen name="WorkerSkills" component={WorkerSkillsScreen} options={{ title: copy.worker.profile.skills }} />
      <Profile.Screen name="WorkerVerification" component={WorkerVerificationScreen} options={{ title: copy.worker.profile.verification }} />
      <Profile.Screen name="WorkerSettings" component={WorkerSettingsScreen} options={{ title: copy.worker.profile.settings }} />
    </Profile.Navigator>
  );
}

function stackScreenOptions(canvas: string, text: string) {
  return {
    headerStyle: { backgroundColor: canvas },
    headerTintColor: text,
    headerShadowVisible: false,
    headerTitleStyle: { fontWeight: "700" as const },
    contentStyle: { backgroundColor: canvas },
  };
}
