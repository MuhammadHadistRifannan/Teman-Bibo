import { Shell } from "@/components/auth/shell";
import { SignOutButton } from "@/components/auth/sign-out-button";

/** Area setelah masuk. Setiap halaman di bawahnya tetap memanggil requireRole sendiri. */
export default function AppLayout({ children }: LayoutProps<"/">) {
  return <Shell actions={<SignOutButton />}>{children}</Shell>;
}
