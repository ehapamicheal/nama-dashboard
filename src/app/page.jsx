import { CreditOverview, Credit } from "@/sections/dashboard";

export default function Home() {
  return (
   <main className="mt-20 pt-5 px-4 md:px-6 pb-6 bg-gray-4">
      <CreditOverview />
      <Credit />
   </main>
  );
}
