import { Hero, MeetAgents, AgentDetail, Loop, Integrations, Results, Enterprise, Faq, FinalCta } from "@/components/Sections";
export default function Home() {
  return (<main>
    <Hero /><MeetAgents />
    <AgentDetail i={0} /><AgentDetail i={1} /><AgentDetail i={2} />
    <Loop /><Integrations /><Results /><Enterprise /><Faq /><FinalCta />
  </main>);
}
