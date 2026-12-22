import { NextResponse } from "next/server";
import { getServerUser } from "@/lib/auth";
import {
  listUserNotifications,
  markNotificationsRead,
} from "@/lib/coupled-store";

export async function GET() {
  const user = await getServerUser();
  if (!user) {
    return NextResponse.json({ notifications: [] });
  }
  const notifications = await listUserNotifications(user.id);
  return NextResponse.json({ notifications });
}

export async function PATCH(request: Request) {
  const user = await getServerUser();
  if (!user) {
    return NextResponse.json({ error: "Unauthorized." }, { status: 401 });
  }
  const body = await request.json().catch(() => ({}));
  await markNotificationsRead(
    user.id,
    body.notificationId ? Number(body.notificationId) : undefined
  );
  const notifications = await listUserNotifications(user.id);
  return NextResponse.json({ notifications });
}
