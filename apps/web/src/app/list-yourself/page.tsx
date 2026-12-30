import type { Metadata } from "next";
import { ListingForm } from "@/components/listing-form";

export const metadata: Metadata = {
  title: "List yourself free",
  description: "Add your name, trade, area and daily rate. Customers call you directly, and it costs nothing.",
};

export default function ListYourselfPage() {
  return (
    <section className="dark tall">
      <div className="wrap page">
        <ListingForm />
      </div>
    </section>
  );
}
