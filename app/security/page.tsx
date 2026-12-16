import InfoPage from "@/components/InfoPage";
export const metadata = { title: "Security | QuickConnect" };
export default function Page() {
  return <InfoPage name="Security" headline="Your revenue data stays yours" tagline="Isolation and verification are enforced in the database and on the server, not left to the interface." points={[
    ["Account isolation", "Row level security limits every account to its own contacts, calls and reviews."],
    ["Verified billing", "A paid plan activates only after a cryptographically signed confirmation from Stripe."],
    ["Controlled AI", "Model keys stay on the server, and your data is sent for analysis only when you request it."]]} />;
}
