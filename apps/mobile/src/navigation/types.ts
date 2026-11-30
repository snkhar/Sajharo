import type { NavigatorScreenParams } from "@react-navigation/native";

export type HomeStackParamList = {
  HomeMain: undefined;
  DailyWage: undefined;
};

export type ExploreStackParamList = {
  ExploreMain: undefined;
  ServiceDetail: { categoryId: string };
  Professional: { professionalId: string };
};

export type RequestsStackParamList = {
  RequestsMain: undefined;
  RequestDetail: { requestId: string };
};

export type ProfileStackParamList = {
  ProfileMain: undefined;
  PersonalInfo: undefined;
  Addresses: undefined;
  Language: undefined;
  NotificationSettings: undefined;
  Settings: undefined;
  Help: undefined;
};

export type TabParamList = {
  Home: NavigatorScreenParams<HomeStackParamList>;
  Explore: NavigatorScreenParams<ExploreStackParamList>;
  Requests: NavigatorScreenParams<RequestsStackParamList>;
  Notifications: undefined;
  Profile: NavigatorScreenParams<ProfileStackParamList>;
};
