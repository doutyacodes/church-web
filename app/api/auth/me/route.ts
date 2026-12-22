import { NextResponse } from "next/server";
import { getServerUser } from "@/lib/auth";
import { getOwnProfile, listUserNotifications } from "@/lib/coupled-store";

export async function GET() {
  const user = await getServerUser();
  if (!user) {
    return NextResponse.json({ user: null, profile: null, unreadNotifications: 0 });
  }
  const [profile, notifications] = await Promise.all([
    getOwnProfile(user.id),
    listUserNotifications(user.id),
  ]);
  return NextResponse.json({
    user,
    profile,
    unreadNotifications: notifications.filter((n) => !n.isRead).length,
  });
}
