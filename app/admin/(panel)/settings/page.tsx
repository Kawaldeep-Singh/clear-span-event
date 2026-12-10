import { getSiteSettings } from "@/lib/settings-server";
import SettingsForm from "@/components/admin/SettingsForm";

export const dynamic = "force-dynamic";

export default async function SettingsPage() {
  return <SettingsForm initial={await getSiteSettings()} />;
}
