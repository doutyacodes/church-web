import type { Metadata } from "next";
import { JacobiteOrganizationView } from "@/components/organization/JacobiteOrganizationView";

export const metadata: Metadata = {
  title: "Organization, Governance & Dioceses | Jacobite Syriac Orthodox Church",
  description:
    "Canonical governance, the 1876 Mulamthuruthy Synod, the Seven Dioceses of Malankara, the Maphrianate and Catholicate in India, present diocesan directory, and Church institutions.",
};

export default function OrganizationPage() {
  return <JacobiteOrganizationView />;
}
