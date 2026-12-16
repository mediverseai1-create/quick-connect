import { Hero, MeetAgents, AgentDetail, Loop, Outcomes, Faq, FinalCta } from "@/components/Sections";
export default function Home() {
  return (<main>
    <Hero /><MeetAgents />
    <AgentDetail i={0} /><AgentDetail i={1} /><AgentDetail i={2} />
    <Loop /><Outcomes /><Faq /><FinalCta />
  </main>);
}
