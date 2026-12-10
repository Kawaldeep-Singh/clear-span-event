import { getPopupSettings } from "@/lib/settings-server";
import PopupForm from "@/components/admin/PopupForm";

export const dynamic = "force-dynamic";

export default async function PopupPage() {
  return <PopupForm initial={await getPopupSettings()} />;
}
