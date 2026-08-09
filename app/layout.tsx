import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "VUSTA CONNECT — Kết nối trí tuệ, kiến tạo giá trị",
  description: "Nền tảng kết nối tri thức, công nghệ và nguồn lực đổi mới sáng tạo của VUSTA.",
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return <html lang="vi"><body>{children}</body></html>;
}
