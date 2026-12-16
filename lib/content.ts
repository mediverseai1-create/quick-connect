export type Page = { name: string; headline: string; tagline: string; points: [string, string][] };

export const products: Record<string, Page> = {
  scout: { name: "Scout", headline: "Predict where pipeline will come from", tagline: "AI that ranks every account by its likelihood to advance.", points: [
    ["Analyzes history", "Scout reads call outcomes and notes for each contact, so ranking reflects what actually happened."],
    ["Predicts intent", "Each contact receives a score from 0 to 100 with the reasoning stated in plain language."],
    ["Focuses capacity", "Your team works the highest-probability conversations first and stops spending hours on cold ends."]] },
  operator: { name: "Operator", headline: "Decide the next move on every account", tagline: "AI that turns pipeline history into a specific next action.", points: [
    ["Decides the action", "Operator recommends what to do next for each ranked contact, grounded in the latest conversation."],
    ["Removes guesswork", "Representatives open the day with a sequenced plan instead of a spreadsheet."],
    ["Protects revenue", "Follow-ups that would otherwise stall are surfaced with a clear reason to act."]] },
  coach: { name: "Coach", headline: "Raise win rates on every conversation", tagline: "AI that scores calls and prescribes the skill to fix.", points: [
    ["Analyzes each call", "Coach evaluates notes or transcripts and returns a score out of 5 with a concise summary."],
    ["Prescribes change", "Every review names specific improvements the representative can apply on the next call."],
    ["Scales management", "Leaders get consistent coaching coverage without sitting in on every conversation."]] },
};
