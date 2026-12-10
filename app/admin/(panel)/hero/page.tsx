import { getHeroSettings } from "@/lib/settings-server";
import HeroForm from "@/components/admin/HeroForm";

export const dynamic = "force-dynamic";

export default async function HeroPage() {
  return <HeroForm initial={await getHeroSettings()} />;
}
