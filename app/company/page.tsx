import InfoPage from "@/components/InfoPage";
export const metadata = { title: "Company | QuickConnect" };
export default function Page() {
  return <InfoPage name="Company" headline="Building the intelligence layer for B2B revenue" tagline="Revenue teams should not have to guess which account to pursue, what to say or how to improve. We build the AI that answers all three." points={[
    ["Outcomes first", "We measure the product by pipeline created, time recovered and risk surfaced early."],
    ["Evidence over instinct", "Every recommendation states the reasoning behind it, so leaders can challenge and trust it."],
    ["Built for teams", "QuickConnect is designed for businesses that treat conversations as a revenue system."]]} />;
}
