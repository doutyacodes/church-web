import { NextResponse } from "next/server";
import { getServerUser } from "@/lib/auth";
import {
  getMetaOptions,
  getOwnProfile,
  listPublicProfiles,
  listShortlistedProfiles,
  listUserInterests,
  listUserNotifications,
} from "@/lib/coupled-store";

export async function GET() {
  const viewer = await getServerUser();
  const [meta, allApproved, ownProfile, interests, shortlisted, notifications] =
    await Promise.all([
      getMetaOptions(),
      listPublicProfiles({}, viewer),
      viewer ? getOwnProfile(viewer.id) : Promise.resolve(null),
      viewer ? listUserInterests(viewer) : Promise.resolve([]),
      viewer ? listShortlistedProfiles(viewer) : Promise.resolve([]),
      viewer ? listUserNotifications(viewer.id) : Promise.resolve([]),
    ]);

  const recommended = [...allApproved]
    .filter((p) => !viewer || p.userId !== viewer.id)
    .sort((a, b) => (b.matchScore || 0) - (a.matchScore || 0))
    .slice(0, 4);

  const recentlyJoined = [...allApproved]
    .filter((p) => !viewer || p.userId !== viewer.id)
    .slice(0, 4);

  const receivedInterests = interests.filter((i) => i.direction === "received");
  const sentInterests = interests.filter((i) => i.direction === "sent");

  return NextResponse.json({
    denominations: meta.denominations,
    parishes: meta.parishes,
    ownProfile,
    recommended,
    recentlyJoined,
    totalProfiles: allApproved.length,
    receivedInterests,
    sentInterests,
    shortlisted,
    unreadNotifications: notifications.filter((n) => !n.isRead).length,
  });
}
