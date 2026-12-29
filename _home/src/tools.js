// WebMCP: tools for an AI assistant built into the browser. Browsers without it skip all of this.
// Chrome offers document.modelContext (checked in Chrome 159, behind a flag). The draft renamed it to window.toolManager
// in Dec 2026 with another shape: change register() when a browser ships that.
const context = document.modelContext || navigator.modelContext;
const text = (el) => el.textContent.trim();
const pages = () => [...document.querySelectorAll('footer a[href^="/"]')].map((a) => ({ name: text(a), url: a.href }));
const NONE = { type: "object", properties: {} };

async function register(tool) {
  try { await context.registerTool(tool); } catch (e) { console.warn("WebMCP:", tool.name, e); }
}

if (context?.registerTool) {
  register({
    name: "list_pages", description: "Lists the pages of this website with their addresses: one per kind of school or club, and one per part of the All Mighty Sync app.",
    inputSchema: NONE, annotations: { readOnlyHint: true },
    execute: async () => ({ pages: pages() }),
  });
  register({
    name: "open_page", description: "Opens one page of this website in the current tab. Get the addresses from list_pages.",
    inputSchema: { type: "object", properties: { url: { type: "string", description: "The page's address, exactly as list_pages returns it." } }, required: ["url"] },
    execute: async ({ url }) => {
      const page = pages().find((p) => p.url === url);
      if (!page) return { opened: false, reason: "Not a page of this website. Use an address from list_pages." };
      setTimeout(() => location.assign(page.url), 50); // the answer has to leave before the page does
      return { opened: true, name: page.name };
    },
  });
  if (document.querySelector("#faq-section details")) register({
    name: "read_answers", description: "Returns the questions and answers on this page about All Mighty Sync, for example how people join and how payments work.",
    inputSchema: NONE, annotations: { readOnlyHint: true },
    execute: async () => ({ answers: [...document.querySelectorAll("#faq-section details")].map((d) => ({ question: text(d.querySelector("summary")), answer: text(d.querySelector("p")) })) }),
  });
  const form = document.getElementById("contactForm");
  if (form) register({
    name: "fill_contact_form", description: "Fills in the contact form and shows it, for a demo request or a question. It does not send it: the person checks the text and presses the button.",
    inputSchema: { type: "object", properties: {
      first_name: { type: "string", description: "The person's first name." },
      last_name: { type: "string", description: "The person's last name." },
      email: { type: "string", description: "The e-mail address for the reply." },
      message: { type: "string", description: "The message, in the person's own language." },
    }, required: ["message"] },
    execute: async (input) => {
      for (const [field, name] of [["first_name", "ime"], ["last_name", "prezime"], ["email", "email"], ["message", "poruka"]]) if (input[field]) form.elements[name].value = input[field];
      form.scrollIntoView({ block: "center" });
      return { sent: false, next: "The form is filled in but not sent. Ask the person to check it and press the send button." };
    },
  });
}
