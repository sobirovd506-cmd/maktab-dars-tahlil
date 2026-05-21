import type { AppData, School, ClassRoom, Teacher, Reminder, Feedback } from "./types";

const STORAGE_KEY = "maktab_app_data";

export const defaultData: AppData = {
  schools: [
    {
      id: "school-1",
      name: "15-sonli maktab",
      address: "Toshkent, Chilonzor tumani",
      adminEmail: "admin@maktab15.uz",
      adminPassword: "admin123",
      adminName: "Karimov Alisher",
      status: "active",
      createdAt: new Date().toISOString(),
    },
  ],
  classes: [
    { id: "class-1", schoolId: "school-1", name: "5-A" },
    { id: "class-2", schoolId: "school-1", name: "7-B" },
  ],
  teachers: [
    {
      id: "teacher-1",
      schoolId: "school-1",
      firstName: "Dilnoza",
      lastName: "Rahimova",
      subject: "Matematika",
      classId: "class-1",
      email: "dilnoza@maktab15.uz",
      password: "teacher123",
    },
    {
      id: "teacher-2",
      schoolId: "school-1",
      firstName: "Jasur",
      lastName: "Toshmatov",
      subject: "Ona tili",
      classId: "class-2",
      email: "jasur@maktab15.uz",
      password: "teacher123",
    },
  ],
  reminders: [],
  feedbacks: [
    {
      id: "feedback-demo-1",
      schoolId: "school-1",
      fromTeacherId: "teacher-2",
      toTeacherId: "teacher-1",
      classId: "class-1",
      subject: "Matematika",
      pedagogicalSkill: "Dars jarayonida o'quvchilar bilan samimiy muloqot o'rnatilgan.",
      lessonClarity: "Mavzu tushunarli va bosqichma-bosqich tushuntirilgan.",
      newMethodology: "Interaktiv metodlardan foydalanish tavsiya etiladi.",
      studentActivity: "O'quvchilar faol ishtirok etgan.",
      additionalAdvice: "Uy vazifasini qisqartirish mumkin.",
      createdAt: new Date().toISOString(),
    },
  ],
};

export function loadData(): AppData {
  if (typeof window === "undefined") return defaultData;
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(defaultData));
      return defaultData;
    }
    return JSON.parse(raw) as AppData;
  } catch {
    return defaultData;
  }
}

export function saveData(data: AppData): void {
  if (typeof window === "undefined") return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
}

export function generateId(prefix: string): string {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export function getSchoolStats(data: AppData, schoolId: string) {
  const classes = data.classes.filter((c) => c.schoolId === schoolId);
  const teachers = data.teachers.filter((t) => t.schoolId === schoolId);
  return { classCount: classes.length, teacherCount: teachers.length };
}

export function isEmailTaken(data: AppData, email: string): boolean {
  const normalized = email.trim().toLowerCase();
  return (
    data.schools.some((s) => s.adminEmail.toLowerCase() === normalized) ||
    data.teachers.some((t) => t.email.toLowerCase() === normalized)
  );
}

export function addSchool(
  data: AppData,
  school: Omit<School, "id" | "createdAt" | "status">
): AppData {
  const newSchool: School = {
    ...school,
    id: generateId("school"),
    status: "active",
    createdAt: new Date().toISOString(),
  };
  return { ...data, schools: [...data.schools, newSchool] };
}

export function updateSchoolStatus(
  data: AppData,
  schoolId: string,
  status: School["status"]
): AppData {
  return {
    ...data,
    schools: data.schools.map((s) =>
      s.id === schoolId ? { ...s, status } : s
    ),
  };
}

export function addClass(data: AppData, cls: Omit<ClassRoom, "id">): AppData {
  const newClass: ClassRoom = { ...cls, id: generateId("class") };
  return { ...data, classes: [...data.classes, newClass] };
}

export function addTeacher(
  data: AppData,
  teacher: Omit<Teacher, "id">
): AppData {
  const newTeacher: Teacher = { ...teacher, id: generateId("teacher") };
  return { ...data, teachers: [...data.teachers, newTeacher] };
}

export function updateTeacher(
  data: AppData,
  id: string,
  updates: Partial<Teacher>
): AppData {
  return {
    ...data,
    teachers: data.teachers.map((t) =>
      t.id === id ? { ...t, ...updates } : t
    ),
  };
}

export function deleteTeacher(data: AppData, id: string): AppData {
  return {
    ...data,
    teachers: data.teachers.filter((t) => t.id !== id),
  };
}

export function addReminder(
  data: AppData,
  reminder: Omit<Reminder, "id" | "completed" | "createdAt">
): AppData {
  const newReminder: Reminder = {
    ...reminder,
    id: generateId("reminder"),
    completed: false,
    createdAt: new Date().toISOString(),
  };
  return { ...data, reminders: [...data.reminders, newReminder] };
}

export function toggleReminderComplete(
  data: AppData,
  id: string
): AppData {
  return {
    ...data,
    reminders: data.reminders.map((r) =>
      r.id === id ? { ...r, completed: !r.completed } : r
    ),
  };
}

export function addFeedback(
  data: AppData,
  feedback: Omit<Feedback, "id" | "createdAt">
): AppData {
  const newFeedback: Feedback = {
    ...feedback,
    id: generateId("feedback"),
    createdAt: new Date().toISOString(),
  };
  return { ...data, feedbacks: [...data.feedbacks, newFeedback] };
}
