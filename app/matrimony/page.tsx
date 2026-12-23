import type { Metadata } from "next";
import { MatrimonyLanding } from "@/components/matrimony/Landing";
import { MatrimonyShell } from "@/components/matrimony/Shells";

export const metadata: Metadata = {
  title: "Matrimony | Jacobite Syriac Orthodox Church",
};

export default function Page() {
  return (
    <MatrimonyShell>
      <MatrimonyLanding />
    </MatrimonyShell>
  );
}
