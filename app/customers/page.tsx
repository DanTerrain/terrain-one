import { Suspense } from "react";
import CustomersPage from "@/components/CustomersPage";

export default function Customers() {
  return (
    <Suspense fallback={<div className="p-8">Loading customers...</div>}>
      <CustomersPage />
    </Suspense>
  );
}
