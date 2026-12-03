import { Shell } from "@/components/auth/shell";

export default function AuthLayout({ children }: LayoutProps<"/">) {
  return <Shell>{children}</Shell>;
}
