import { ConnectorConfig, DataConnect, QueryRef, QueryPromise, ExecuteQueryOptions, MutationRef, MutationPromise, DataConnectSettings } from 'firebase/data-connect';

export const connectorConfig: ConnectorConfig;
export const dataConnectSettings: DataConnectSettings;

export type TimestampString = string;
export type UUIDString = string;
export type Int64String = string;
export type DateString = string;




export interface Achievement_Key {
  id: UUIDString;
  __typename?: 'Achievement_Key';
}

export interface CreateAchievementData {
  achievement_insert: Achievement_Key;
}

export interface CreateAchievementVariables {
  name: string;
  iconUrl: string;
  description?: string | null;
}

export interface CreateMoodLogData {
  moodLog_insert: MoodLog_Key;
}

export interface CreateMoodLogVariables {
  moodScore: number;
  date: DateString;
  reflectionText?: string | null;
  stressLevel?: number | null;
}

export interface CreateStudySessionData {
  studySession_insert: StudySession_Key;
}

export interface CreateStudySessionVariables {
  startTime: TimestampString;
  durationMinutes: number;
  notes?: string | null;
  taskId?: UUIDString | null;
}

export interface CreateTaskData {
  task_insert: Task_Key;
}

export interface CreateTaskVariables {
  title: string;
  dueDate: TimestampString;
  priority: number;
  description?: string | null;
}

export interface CreateUserData {
  user_insert: User_Key;
}

export interface CreateUserVariables {
  username: string;
  email: string;
  avatarUrl?: string | null;
  goalDescription?: string | null;
}

export interface DeleteAchievementData {
  achievement_delete?: Achievement_Key | null;
}

export interface DeleteAchievementVariables {
  id: UUIDString;
}

export interface DeleteMoodLogData {
  moodLog_delete?: MoodLog_Key | null;
}

export interface DeleteMoodLogVariables {
  id: UUIDString;
}

export interface DeleteStudySessionData {
  studySession_delete?: StudySession_Key | null;
}

export interface DeleteStudySessionVariables {
  id: UUIDString;
}

export interface DeleteTaskData {
  task_delete?: Task_Key | null;
}

export interface DeleteTaskVariables {
  id: UUIDString;
}

export interface DeleteUserData {
  user_delete?: User_Key | null;
}

export interface GetUserData {
  user?: {
    username: string;
    email: string;
    avatarUrl?: string | null;
    goalDescription?: string | null;
  };
}

export interface ListAchievementsData {
  achievements: ({
    id: UUIDString;
    name: string;
  } & Achievement_Key)[];
}

export interface ListMoodLogsData {
  moodLogs: ({
    id: UUIDString;
    date: DateString;
    moodScore: number;
  } & MoodLog_Key)[];
}

export interface ListStudySessionsData {
  studySessions: ({
    id: UUIDString;
    startTime: TimestampString;
    durationMinutes: number;
  } & StudySession_Key)[];
}

export interface ListTasksData {
  tasks: ({
    id: UUIDString;
    title: string;
    dueDate: TimestampString;
    isCompleted?: boolean | null;
  } & Task_Key)[];
}

export interface ListWellbeingTipsData {
  wellbeingTips: ({
    id: UUIDString;
    title: string;
    content: string;
    category?: string | null;
  } & WellbeingTip_Key)[];
}

export interface MoodLog_Key {
  id: UUIDString;
  __typename?: 'MoodLog_Key';
}

export interface StudySession_Key {
  id: UUIDString;
  __typename?: 'StudySession_Key';
}

export interface Task_Key {
  id: UUIDString;
  __typename?: 'Task_Key';
}

export interface UpdateMoodLogData {
  moodLog_update?: MoodLog_Key | null;
}

export interface UpdateMoodLogVariables {
  id: UUIDString;
  reflectionText?: string | null;
}

export interface UpdateStudySessionData {
  studySession_update?: StudySession_Key | null;
}

export interface UpdateStudySessionVariables {
  id: UUIDString;
  notes?: string | null;
  completed?: boolean | null;
}

export interface UpdateTaskData {
  task_update?: Task_Key | null;
}

export interface UpdateTaskVariables {
  id: UUIDString;
  title?: string | null;
  isCompleted?: boolean | null;
}

export interface UpdateUserData {
  user_update?: User_Key | null;
}

export interface UpdateUserVariables {
  username?: string | null;
  avatarUrl?: string | null;
  goalDescription?: string | null;
}

export interface User_Key {
  id: UUIDString;
  __typename?: 'User_Key';
}

export interface WellbeingTip_Key {
  id: UUIDString;
  __typename?: 'WellbeingTip_Key';
}

interface CreateUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateUserVariables): MutationRef<CreateUserData, CreateUserVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateUserVariables): MutationRef<CreateUserData, CreateUserVariables>;
  operationName: string;
}
export const createUserRef: CreateUserRef;

export function createUser(vars: CreateUserVariables): MutationPromise<CreateUserData, CreateUserVariables>;
export function createUser(dc: DataConnect, vars: CreateUserVariables): MutationPromise<CreateUserData, CreateUserVariables>;

interface UpdateUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars?: UpdateUserVariables): MutationRef<UpdateUserData, UpdateUserVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars?: UpdateUserVariables): MutationRef<UpdateUserData, UpdateUserVariables>;
  operationName: string;
}
export const updateUserRef: UpdateUserRef;

export function updateUser(vars?: UpdateUserVariables): MutationPromise<UpdateUserData, UpdateUserVariables>;
export function updateUser(dc: DataConnect, vars?: UpdateUserVariables): MutationPromise<UpdateUserData, UpdateUserVariables>;

interface DeleteUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (): MutationRef<DeleteUserData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): MutationRef<DeleteUserData, undefined>;
  operationName: string;
}
export const deleteUserRef: DeleteUserRef;

export function deleteUser(): MutationPromise<DeleteUserData, undefined>;
export function deleteUser(dc: DataConnect): MutationPromise<DeleteUserData, undefined>;

interface GetUserRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<GetUserData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<GetUserData, undefined>;
  operationName: string;
}
export const getUserRef: GetUserRef;

export function getUser(options?: ExecuteQueryOptions): QueryPromise<GetUserData, undefined>;
export function getUser(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<GetUserData, undefined>;

interface CreateTaskRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateTaskVariables): MutationRef<CreateTaskData, CreateTaskVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateTaskVariables): MutationRef<CreateTaskData, CreateTaskVariables>;
  operationName: string;
}
export const createTaskRef: CreateTaskRef;

export function createTask(vars: CreateTaskVariables): MutationPromise<CreateTaskData, CreateTaskVariables>;
export function createTask(dc: DataConnect, vars: CreateTaskVariables): MutationPromise<CreateTaskData, CreateTaskVariables>;

interface UpdateTaskRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateTaskVariables): MutationRef<UpdateTaskData, UpdateTaskVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateTaskVariables): MutationRef<UpdateTaskData, UpdateTaskVariables>;
  operationName: string;
}
export const updateTaskRef: UpdateTaskRef;

export function updateTask(vars: UpdateTaskVariables): MutationPromise<UpdateTaskData, UpdateTaskVariables>;
export function updateTask(dc: DataConnect, vars: UpdateTaskVariables): MutationPromise<UpdateTaskData, UpdateTaskVariables>;

interface DeleteTaskRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteTaskVariables): MutationRef<DeleteTaskData, DeleteTaskVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteTaskVariables): MutationRef<DeleteTaskData, DeleteTaskVariables>;
  operationName: string;
}
export const deleteTaskRef: DeleteTaskRef;

export function deleteTask(vars: DeleteTaskVariables): MutationPromise<DeleteTaskData, DeleteTaskVariables>;
export function deleteTask(dc: DataConnect, vars: DeleteTaskVariables): MutationPromise<DeleteTaskData, DeleteTaskVariables>;

interface ListTasksRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListTasksData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListTasksData, undefined>;
  operationName: string;
}
export const listTasksRef: ListTasksRef;

export function listTasks(options?: ExecuteQueryOptions): QueryPromise<ListTasksData, undefined>;
export function listTasks(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListTasksData, undefined>;

interface CreateStudySessionRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateStudySessionVariables): MutationRef<CreateStudySessionData, CreateStudySessionVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateStudySessionVariables): MutationRef<CreateStudySessionData, CreateStudySessionVariables>;
  operationName: string;
}
export const createStudySessionRef: CreateStudySessionRef;

export function createStudySession(vars: CreateStudySessionVariables): MutationPromise<CreateStudySessionData, CreateStudySessionVariables>;
export function createStudySession(dc: DataConnect, vars: CreateStudySessionVariables): MutationPromise<CreateStudySessionData, CreateStudySessionVariables>;

interface UpdateStudySessionRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateStudySessionVariables): MutationRef<UpdateStudySessionData, UpdateStudySessionVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateStudySessionVariables): MutationRef<UpdateStudySessionData, UpdateStudySessionVariables>;
  operationName: string;
}
export const updateStudySessionRef: UpdateStudySessionRef;

export function updateStudySession(vars: UpdateStudySessionVariables): MutationPromise<UpdateStudySessionData, UpdateStudySessionVariables>;
export function updateStudySession(dc: DataConnect, vars: UpdateStudySessionVariables): MutationPromise<UpdateStudySessionData, UpdateStudySessionVariables>;

interface DeleteStudySessionRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteStudySessionVariables): MutationRef<DeleteStudySessionData, DeleteStudySessionVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteStudySessionVariables): MutationRef<DeleteStudySessionData, DeleteStudySessionVariables>;
  operationName: string;
}
export const deleteStudySessionRef: DeleteStudySessionRef;

export function deleteStudySession(vars: DeleteStudySessionVariables): MutationPromise<DeleteStudySessionData, DeleteStudySessionVariables>;
export function deleteStudySession(dc: DataConnect, vars: DeleteStudySessionVariables): MutationPromise<DeleteStudySessionData, DeleteStudySessionVariables>;

interface ListStudySessionsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListStudySessionsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListStudySessionsData, undefined>;
  operationName: string;
}
export const listStudySessionsRef: ListStudySessionsRef;

export function listStudySessions(options?: ExecuteQueryOptions): QueryPromise<ListStudySessionsData, undefined>;
export function listStudySessions(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListStudySessionsData, undefined>;

interface CreateMoodLogRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateMoodLogVariables): MutationRef<CreateMoodLogData, CreateMoodLogVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateMoodLogVariables): MutationRef<CreateMoodLogData, CreateMoodLogVariables>;
  operationName: string;
}
export const createMoodLogRef: CreateMoodLogRef;

export function createMoodLog(vars: CreateMoodLogVariables): MutationPromise<CreateMoodLogData, CreateMoodLogVariables>;
export function createMoodLog(dc: DataConnect, vars: CreateMoodLogVariables): MutationPromise<CreateMoodLogData, CreateMoodLogVariables>;

interface UpdateMoodLogRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: UpdateMoodLogVariables): MutationRef<UpdateMoodLogData, UpdateMoodLogVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: UpdateMoodLogVariables): MutationRef<UpdateMoodLogData, UpdateMoodLogVariables>;
  operationName: string;
}
export const updateMoodLogRef: UpdateMoodLogRef;

export function updateMoodLog(vars: UpdateMoodLogVariables): MutationPromise<UpdateMoodLogData, UpdateMoodLogVariables>;
export function updateMoodLog(dc: DataConnect, vars: UpdateMoodLogVariables): MutationPromise<UpdateMoodLogData, UpdateMoodLogVariables>;

interface DeleteMoodLogRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteMoodLogVariables): MutationRef<DeleteMoodLogData, DeleteMoodLogVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteMoodLogVariables): MutationRef<DeleteMoodLogData, DeleteMoodLogVariables>;
  operationName: string;
}
export const deleteMoodLogRef: DeleteMoodLogRef;

export function deleteMoodLog(vars: DeleteMoodLogVariables): MutationPromise<DeleteMoodLogData, DeleteMoodLogVariables>;
export function deleteMoodLog(dc: DataConnect, vars: DeleteMoodLogVariables): MutationPromise<DeleteMoodLogData, DeleteMoodLogVariables>;

interface ListMoodLogsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListMoodLogsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListMoodLogsData, undefined>;
  operationName: string;
}
export const listMoodLogsRef: ListMoodLogsRef;

export function listMoodLogs(options?: ExecuteQueryOptions): QueryPromise<ListMoodLogsData, undefined>;
export function listMoodLogs(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListMoodLogsData, undefined>;

interface CreateAchievementRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: CreateAchievementVariables): MutationRef<CreateAchievementData, CreateAchievementVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: CreateAchievementVariables): MutationRef<CreateAchievementData, CreateAchievementVariables>;
  operationName: string;
}
export const createAchievementRef: CreateAchievementRef;

export function createAchievement(vars: CreateAchievementVariables): MutationPromise<CreateAchievementData, CreateAchievementVariables>;
export function createAchievement(dc: DataConnect, vars: CreateAchievementVariables): MutationPromise<CreateAchievementData, CreateAchievementVariables>;

interface DeleteAchievementRef {
  /* Allow users to create refs without passing in DataConnect */
  (vars: DeleteAchievementVariables): MutationRef<DeleteAchievementData, DeleteAchievementVariables>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect, vars: DeleteAchievementVariables): MutationRef<DeleteAchievementData, DeleteAchievementVariables>;
  operationName: string;
}
export const deleteAchievementRef: DeleteAchievementRef;

export function deleteAchievement(vars: DeleteAchievementVariables): MutationPromise<DeleteAchievementData, DeleteAchievementVariables>;
export function deleteAchievement(dc: DataConnect, vars: DeleteAchievementVariables): MutationPromise<DeleteAchievementData, DeleteAchievementVariables>;

interface ListAchievementsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListAchievementsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListAchievementsData, undefined>;
  operationName: string;
}
export const listAchievementsRef: ListAchievementsRef;

export function listAchievements(options?: ExecuteQueryOptions): QueryPromise<ListAchievementsData, undefined>;
export function listAchievements(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListAchievementsData, undefined>;

interface ListWellbeingTipsRef {
  /* Allow users to create refs without passing in DataConnect */
  (): QueryRef<ListWellbeingTipsData, undefined>;
  /* Allow users to pass in custom DataConnect instances */
  (dc: DataConnect): QueryRef<ListWellbeingTipsData, undefined>;
  operationName: string;
}
export const listWellbeingTipsRef: ListWellbeingTipsRef;

export function listWellbeingTips(options?: ExecuteQueryOptions): QueryPromise<ListWellbeingTipsData, undefined>;
export function listWellbeingTips(dc: DataConnect, options?: ExecuteQueryOptions): QueryPromise<ListWellbeingTipsData, undefined>;

