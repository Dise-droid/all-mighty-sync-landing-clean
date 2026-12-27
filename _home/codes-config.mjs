// Where the codes of the basketball game are kept (Supabase, see ../ignore/PROMPT_ONE_TIME_CODES.md). These keys are public by design.
// `CODES=test npm run build` tries it out against the test project; release.mjs refuses to publish that.
const PROJECTS = {
  live: { url: "https://wygbozqoykfivgddflny.supabase.co", key: "sb_publishable_ASKXtAptj5cAZk1ReDqqzA_IBP0hG4k" },
  test: { url: "https://mwtrisdshjbfumrkzjjm.supabase.co", key: "sb_publishable_smPAymVnwk-yeOsL7wR4kA_q9ClAmW5" },
};
export const LIVE = PROJECTS.live, CODES = PROJECTS[process.env.CODES || "live"];
