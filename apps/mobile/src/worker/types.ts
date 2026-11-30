import type { NavigatorScreenParams } from "@react-navigation/native";

export type GateParamList = {
  Login: undefined;
  Register: undefined;
};

export type WorkerRequestStackParamList = {
  RequestList: undefined;
  JobDetail: { jobId: string };
};

export type WorkerJobStackParamList = {
  JobList: undefined;
  JobHistory: undefined;
  JobDetail: { jobId: string };
};

export type WorkerProfileStackParamList = {
  WorkerProfileMain: undefined;
  WorkerPersonal: undefined;
  WorkerSkills: undefined;
  WorkerVerification: undefined;
  WorkerSettings: undefined;
};

export type WorkerTabParamList = {
  WorkerHome: undefined;
  WorkerRequests: NavigatorScreenParams<WorkerRequestStackParamList>;
  WorkerJobs: NavigatorScreenParams<WorkerJobStackParamList>;
  WorkerEarnings: undefined;
  WorkerProfile: NavigatorScreenParams<WorkerProfileStackParamList>;
};
