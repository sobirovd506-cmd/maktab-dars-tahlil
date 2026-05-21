import type { AppData, UserSession, Role } from "./types";

const SESSION_KEY = "maktab_session";

export const SUPER_ADMIN = {
  email: "superadmin@maktab.uz",
  password: "superadmin123",
  name: "Super Admin",
};

export type AuthError = "invalid" | "blocked";

export function authenticate(
  data: AppData,
  email: string,
  password: string
): UserSession | null {
  const result = authenticateDetailed(data, email, password);
  return result.ok ? result.session : null;
}

export function authenticateDetailed(
  data: AppData,
  email: string,
  password: string
): { ok: true; session: UserSession } | { ok: false; error: AuthError } {
  const normalized = email.trim().toLowerCase();

  if (
    normalized === SUPER_ADMIN.email &&
    password === SUPER_ADMIN.password
  ) {
    return {
      ok: true,
      session: {
        role: "super_admin",
        userId: "super-admin",
        name: SUPER_ADMIN.name,
        email: SUPER_ADMIN.email,
      },
    };
  }

  const schoolByEmail = data.schools.find(
    (s) => s.adminEmail.toLowerCase() === normalized
  );
  if (schoolByEmail) {
    if (schoolByEmail.adminPassword !== password) {
      return { ok: false, error: "invalid" };
    }
    if (schoolByEmail.status !== "active") {
      return { ok: false, error: "blocked" };
    }
    return {
      ok: true,
      session: {
        role: "admin",
        userId: schoolByEmail.id,
        schoolId: schoolByEmail.id,
        name: schoolByEmail.adminName,
        email: schoolByEmail.adminEmail,
      },
    };
  }

  const teacher = data.teachers.find(
    (t) => t.email.toLowerCase() === normalized
  );
  if (teacher) {
    if (teacher.password !== password) {
      return { ok: false, error: "invalid" };
    }
    const schoolOfTeacher = data.schools.find((s) => s.id === teacher.schoolId);
    if (!schoolOfTeacher || schoolOfTeacher.status !== "active") {
      return { ok: false, error: "blocked" };
    }
    return {
      ok: true,
      session: {
        role: "teacher",
        userId: teacher.id,
        schoolId: teacher.schoolId,
        name: `${teacher.firstName} ${teacher.lastName}`,
        email: teacher.email,
        subject: teacher.subject,
      },
    };
  }

  return { ok: false, error: "invalid" };
}

export function validateSession(
  session: UserSession | null,
  data: AppData
): UserSession | null {
  if (!session) return null;
  if (session.role === "super_admin") return session;

  const schoolId = session.schoolId;
  if (!schoolId) return null;

  const school = data.schools.find((s) => s.id === schoolId);
  if (!school || school.status !== "active") return null;

  if (session.role === "admin") {
    const stillAdmin = school.adminEmail === session.email;
    return stillAdmin ? session : null;
  }

  if (session.role === "teacher") {
    const teacher = data.teachers.find((t) => t.id === session.userId);
    if (!teacher || teacher.schoolId !== schoolId) return null;
    return {
      ...session,
      name: `${teacher.firstName} ${teacher.lastName}`,
      subject: teacher.subject,
    };
  }

  return session;
}

export function loadSession(): UserSession | null {
  if (typeof window === "undefined") return null;
  try {
    const raw = localStorage.getItem(SESSION_KEY);
    return raw ? (JSON.parse(raw) as UserSession) : null;
  } catch {
    return null;
  }
}

export function saveSession(session: UserSession | null): void {
  if (typeof window === "undefined") return;
  if (session) {
    localStorage.setItem(SESSION_KEY, JSON.stringify(session));
  } else {
    localStorage.removeItem(SESSION_KEY);
  }
}

export function getDashboardPath(role: Role): string {
  switch (role) {
    case "super_admin":
      return "/super-admin/schools";
    case "admin":
      return "/admin/teachers";
    case "teacher":
      return "/teacher";
    default:
      return "/login";
  }
}
