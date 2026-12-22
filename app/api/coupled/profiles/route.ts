import { NextResponse } from "next/server";
import { getServerUser } from "@/lib/auth";
import {
  getOwnProfile,
  listPublicProfiles,
  upsertOwnProfile,
} from "@/lib/coupled-store";

export async function GET(request: Request) {
  const { searchParams } = new URL(request.url);
  const viewer = await getServerUser();

  const ageMinRaw = Number(searchParams.get("ageMin") || 0);
  const ageMaxRaw = Number(searchParams.get("ageMax") || 0);

  const profiles = await listPublicProfiles(
    {
      query: searchParams.get("q") || undefined,
      gender: searchParams.get("gender") || undefined,
      ageMin: ageMinRaw > 0 ? ageMinRaw : undefined,
      ageMax: ageMaxRaw > 0 ? ageMaxRaw : undefined,
      location: searchParams.get("location") || undefined,
      denomination: searchParams.get("denomination") || undefined,
      churchParish: searchParams.get("parish") || undefined,
      education: searchParams.get("education") || undefined,
      occupation: searchParams.get("occupation") || undefined,
      maritalStatus: searchParams.get("maritalStatus") || undefined,
    },
    viewer
  );

  if (searchParams.get("mine") === "1" && viewer) {
    const mine = await getOwnProfile(viewer.id);
    return NextResponse.json({ profile: mine });
  }

  return NextResponse.json({ profiles });
}

export async function POST(request: Request) {
  const user = await getServerUser();
  if (!user) {
    return NextResponse.json(
      { error: "Please log in to save your matrimony profile." },
      { status: 401 }
    );
  }

  try {
    const body = await request.json();
    if (!body.fullName || !body.dateOfBirth || !body.city || !body.denominationName) {
      return NextResponse.json(
        { error: "Full name, date of birth, location, and denomination are required." },
        { status: 400 }
      );
    }

    const profile = await upsertOwnProfile(user, {
      fullName: String(body.fullName).trim(),
      gender: body.gender === "female" ? "female" : "male",
      dateOfBirth: String(body.dateOfBirth),
      profilePhoto: String(body.profilePhoto || "/images/coupled/profile-1.jpg"),
      additionalPhotos: Array.isArray(body.additionalPhotos)
        ? body.additionalPhotos.map(String).filter(Boolean)
        : [],
      heightCm: Number(body.heightCm) || 170,
      maritalStatus: body.maritalStatus || "never_married",
      city: String(body.city).trim(),
      state: String(body.state || "").trim(),
      country: String(body.country || "India").trim(),
      religion: String(body.religion || "Christian").trim(),
      denominationName: String(body.denominationName).trim(),
      churchParishName: String(body.churchParishName || "").trim(),
      education: String(body.education || "").trim(),
      occupation: String(body.occupation || "").trim(),
      employer: String(body.employer || "").trim(),
      incomeRange: String(body.incomeRange || "").trim(),
      familyDetails: String(body.familyDetails || "").trim(),
      aboutMyself: String(body.aboutMyself || "").trim(),
      partnerPreferences: {
        ageMin: Number(body.partnerPreferences?.ageMin) || 23,
        ageMax: Number(body.partnerPreferences?.ageMax) || 34,
        heightMinCm: Number(body.partnerPreferences?.heightMinCm) || 155,
        location: String(body.partnerPreferences?.location || "Any"),
        denominations: Array.isArray(body.partnerPreferences?.denominations)
          ? body.partnerPreferences.denominations
          : [],
        education: String(body.partnerPreferences?.education || ""),
        occupation: String(body.partnerPreferences?.occupation || ""),
        maritalStatus: String(body.partnerPreferences?.maritalStatus || "any"),
        notes: String(body.partnerPreferences?.notes || ""),
      },
      contactPhone: String(body.contactPhone || "").trim(),
      contactEmail: String(body.contactEmail || user.email).trim(),
      whatsappNumber: String(body.whatsappNumber || "").trim(),
      preferredContactMethod: String(
        body.preferredContactMethod || "Phone or In-App Message"
      ),
      submitForVerification: Boolean(body.submitForVerification),
    });

    return NextResponse.json({ profile });
  } catch (error) {
    console.error("Save profile error:", error);
    return NextResponse.json(
      { error: "Unable to save matrimony profile." },
      { status: 500 }
    );
  }
}
