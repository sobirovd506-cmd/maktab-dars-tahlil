export type Role = "super_admin" | "admin" | "teacher";
export type SchoolStatus = "active" | "blocked";
export type Lang = "uz" | "ru" | "en";

export interface School {
  id: string;
  name: string;
  address: string;
  adminEmail: string;
  adminPassword: string;
  adminName: string;
  status: SchoolStatus;
  createdAt: string;
}

export interface ClassRoom {
  id: string;
  schoolId: string;
  name: string;
}

export interface Teacher {
  id: string;
  schoolId: string;
  firstName: string;
  lastName: string;
  subject: string;
  classId: string;
  email: string;
  password: string;
}

export interface Reminder {
  id: string;
  schoolId: string;
  classId: string;
  teacherId: string;
  subject: string;
  scheduledAt: string;
  completed: boolean;
  createdAt: string;
}

export interface Feedback {
  id: string;
  schoolId: string;
  fromTeacherId: string;
  toTeacherId?: string;
  classId: string;
  subject: string;
  lesson?: string;
  pedagogicalSkill: string;
  lessonClarity: string;
  newMethodology: string;
  studentActivity: string;
  additionalAdvice: string;
  reminderId?: string;
  createdAt: string;
}

export interface UserSession {
  role: Role;
  userId: string;
  schoolId?: string;
  name: string;
  email: string;
  subject?: string;
}

export interface AppData {
  schools: School[];
  classes: ClassRoom[];
  teachers: Teacher[];
  reminders: Reminder[];
  feedbacks: Feedback[];
}
