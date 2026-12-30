import type { Metadata } from "next";
import { AccountPage } from "@/components/account";

export const metadata: Metadata = { title: "My page" };

export default function MyPage() {
  return (
    <section className="tint tall">
      <div className="wrap page">
        <AccountPage />
      </div>
    </section>
  );
}
