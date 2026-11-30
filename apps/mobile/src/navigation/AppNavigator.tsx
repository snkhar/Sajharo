import { DarkTheme, DefaultTheme, NavigationContainer } from "@react-navigation/native";
import { createBottomTabNavigator } from "@react-navigation/bottom-tabs";
import { createNativeStackNavigator } from "@react-navigation/native-stack";
import { Ionicons } from "@expo/vector-icons";
import { useSafeAreaInsets } from "react-native-safe-area-context";
import { useTokens } from "../components/ui";
import { HomeScreen } from "../screens/HomeScreen";
import { DailyWageScreen } from "../screens/DailyWageScreen";
import { ExploreScreen, ProfessionalScreen, ServiceDetailScreen } from "../screens/ExploreScreens";
import { RequestDetailScreen, RequestsScreen } from "../screens/RequestScreens";
import {
  AddressesScreen,
  HelpScreen,
  LanguageScreen,
  NotificationSettingsScreen,
  NotificationsScreen,
  PersonalInfoScreen,
  ProfileScreen,
  SettingsScreen,
} from "../screens/ProfileScreens";
import type {
  ExploreStackParamList,
  HomeStackParamList,
  ProfileStackParamList,
  RequestsStackParamList,
  TabParamList,
} from "./types";

const Tab = createBottomTabNavigator<TabParamList>();
const HomeStack = createNativeStackNavigator<HomeStackParamList>();
const ExploreStack = createNativeStackNavigator<ExploreStackParamList>();
const RequestsStack = createNativeStackNavigator<RequestsStackParamList>();
const ProfileStack = createNativeStackNavigator<ProfileStackParamList>();

export function AppNavigator() {
  const { colors, appearance, copy } = useTokens();
  const insets = useSafeAreaInsets();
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
          name="Home"
          component={HomeNavigator}
          options={{ title: copy.tabs.home, tabBarIcon: ({ color, size }) => <Ionicons name="home" color={color} size={size} /> }}
        />
        <Tab.Screen
          name="Explore"
          component={ExploreNavigator}
          options={{ title: copy.tabs.explore, tabBarIcon: ({ color, size }) => <Ionicons name="compass" color={color} size={size} /> }}
        />
        <Tab.Screen
          name="Requests"
          component={RequestsNavigator}
          options={{
            title: copy.tabs.requests,
            tabBarIcon: ({ color, size }) => <Ionicons name="documents" color={color} size={size} />,
          }}
        />
        <Tab.Screen
          name="Notifications"
          component={NotificationsScreen}
          options={{ title: copy.tabs.notifications, tabBarIcon: ({ color, size }) => <Ionicons name="notifications" color={color} size={size} /> }}
        />
        <Tab.Screen
          name="Profile"
          component={ProfileNavigator}
          options={{ title: copy.tabs.profile, tabBarIcon: ({ color, size }) => <Ionicons name="person" color={color} size={size} /> }}
        />
      </Tab.Navigator>
    </NavigationContainer>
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

function HomeNavigator() {
  const { colors, copy } = useTokens();
  const options = stackScreenOptions(colors.canvas, colors.text);
  return (
    <HomeStack.Navigator screenOptions={options}>
      <HomeStack.Screen name="HomeMain" component={HomeScreen} options={{ headerShown: false }} />
      <HomeStack.Screen name="DailyWage" component={DailyWageScreen} options={{ title: copy.headers.labour }} />
    </HomeStack.Navigator>
  );
}

function ExploreNavigator() {
  const { colors, copy } = useTokens();
  const options = stackScreenOptions(colors.canvas, colors.text);
  return (
    <ExploreStack.Navigator screenOptions={options}>
      <ExploreStack.Screen name="ExploreMain" component={ExploreScreen} options={{ headerShown: false }} />
      <ExploreStack.Screen name="ServiceDetail" component={ServiceDetailScreen} options={{ title: copy.headers.service }} />
      <ExploreStack.Screen name="Professional" component={ProfessionalScreen} options={{ title: copy.headers.sampleProfile }} />
    </ExploreStack.Navigator>
  );
}

function RequestsNavigator() {
  const { colors, copy } = useTokens();
  const options = stackScreenOptions(colors.canvas, colors.text);
  return (
    <RequestsStack.Navigator screenOptions={options}>
      <RequestsStack.Screen name="RequestsMain" component={RequestsScreen} options={{ headerShown: false }} />
      <RequestsStack.Screen name="RequestDetail" component={RequestDetailScreen} options={{ title: copy.headers.request }} />
    </RequestsStack.Navigator>
  );
}

function ProfileNavigator() {
  const { colors, copy } = useTokens();
  const options = stackScreenOptions(colors.canvas, colors.text);
  return (
    <ProfileStack.Navigator screenOptions={options}>
      <ProfileStack.Screen name="ProfileMain" component={ProfileScreen} options={{ headerShown: false }} />
      <ProfileStack.Screen name="PersonalInfo" component={PersonalInfoScreen} options={{ title: copy.headers.personal }} />
      <ProfileStack.Screen name="Addresses" component={AddressesScreen} options={{ title: copy.headers.addresses }} />
      <ProfileStack.Screen name="Language" component={LanguageScreen} options={{ title: copy.headers.language }} />
      <ProfileStack.Screen name="NotificationSettings" component={NotificationSettingsScreen} options={{ title: copy.headers.notificationSettings }} />
      <ProfileStack.Screen name="Settings" component={SettingsScreen} options={{ title: copy.headers.settings }} />
      <ProfileStack.Screen name="Help" component={HelpScreen} options={{ title: copy.headers.help }} />
    </ProfileStack.Navigator>
  );
}
