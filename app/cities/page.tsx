import type { Metadata } from "next";
import { CitiesView } from "@/components/locations/CitiesView";

export const metadata: Metadata = {
  title: "Suggest a City | Life.Church",
};

export default function CitiesPage() {
  return <CitiesView />;
}
