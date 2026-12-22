export const AUTH_COOKIE_NAME = "church_app_token";

export interface SessionUser {
  id: number;
  name: string;
  email: string;
  role: "member" | "admin";
  avatarUrl?: string;
}

export const PRESET_USERS: Array<
  SessionUser & { password: string; label: string }
> = [
  {
    id: 1,
    name: "Hannah Cherian",
    email: "hannah@lifechurch.test",
    password: "password123",
    role: "member",
    avatarUrl: "/images/coupled/profile-3.jpg",
    label: "Demo Member (Hannah)",
  },
  {
    id: 2,
    name: "Daniel Varghese",
    email: "daniel@lifechurch.test",
    password: "password123",
    role: "member",
    avatarUrl: "/images/coupled/profile-2.jpg",
    label: "Demo Member (Daniel)",
  },
  {
    id: 99,
    name: "Pastor Samuel Thomas",
    email: "admin@lifechurch.test",
    password: "admin123",
    role: "admin",
    avatarUrl: "/images/coupled/profile-8.jpg",
    label: "Matrimony Admin",
  },
];
