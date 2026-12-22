import { NextResponse } from "next/server";
import { getServerUser } from "@/lib/auth";
import {
  adminAddDenomination,
  adminAddParish,
  adminDeleteDenomination,
  adminDeleteParish,
  adminModerateProfile,
  adminResolveReport,
  getAdminOverview,
} from "@/lib/coupled-store";

function requireAdmin(user: Awaited<ReturnType<typeof getServerUser>>) {
  if (!user || user.role !== "admin") {
    return NextResponse.json(
      { error: "Admin access required." },
      { status: 403 }
    );
  }
  return null;
}

export async function GET() {
  const user = await getServerUser();
  const deny = requireAdmin(user);
  if (deny) return deny;

  const data = await getAdminOverview();
  return NextResponse.json(data);
}

export async function POST(request: Request) {
  const user = await getServerUser();
  const deny = requireAdmin(user);
  if (deny) return deny;

  const body = await request.json();
  const action = String(body.action || "");

  if (action === "moderate_profile") {
    const ok = await adminModerateProfile(
      Number(body.profileId),
      body.decision,
      body.reason ? String(body.reason) : undefined
    );
    return NextResponse.json({ ok });
  }

  if (action === "resolve_report") {
    const ok = await adminResolveReport(
      Number(body.reportId),
      body.status,
      body.adminNotes ? String(body.adminNotes) : undefined
    );
    return NextResponse.json({ ok });
  }

  if (action === "add_denomination") {
    const name = String(body.name || "").trim();
    if (!name) {
      return NextResponse.json(
        { error: "Denomination name is required." },
        { status: 400 }
      );
    }
    const created = await adminAddDenomination(
      name,
      String(body.description || "").trim()
    );
    return NextResponse.json({ denomination: created }, { status: 201 });
  }

  if (action === "delete_denomination") {
    await adminDeleteDenomination(Number(body.id));
    return NextResponse.json({ ok: true });
  }

  if (action === "add_parish") {
    const name = String(body.name || "").trim();
    const city = String(body.city || "").trim();
    if (!name || !city) {
      return NextResponse.json(
        { error: "Church/Parish name and city are required." },
        { status: 400 }
      );
    }
    const created = await adminAddParish({
      denominationId: Number(body.denominationId) || 1,
      name,
      city,
      state: String(body.state || "").trim(),
      country: String(body.country || "India").trim(),
    });
    return NextResponse.json({ parish: created }, { status: 201 });
  }

  if (action === "delete_parish") {
    await adminDeleteParish(Number(body.id));
    return NextResponse.json({ ok: true });
  }

  return NextResponse.json({ error: "Unknown admin action." }, { status: 400 });
}
