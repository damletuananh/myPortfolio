import type { ContactContentData } from "@/types";

export const CONTACT_CONTENT: ContactContentData = {
  title: "Contact",
  tags: [
    "/Web & App Builder",
    "/Practical AI",
    "/System Thinking",
    "/Ho Chi Minh City",
  ],
  introCopy:
    "Hiring a software intern, planning a web product, or testing a practical AI idea? Send me a quick note.",
  questions: [
    {
      id: "name",
      question: "01 / What should I call you?",
      placeholder: "Your name or team",
      type: "text",
    },
    {
      id: "email",
      question: "02 / Where should I write back?",
      placeholder: "you@company.com",
      type: "email",
    },
    {
      id: "message",
      question: "03 / What are we building or exploring together?",
      placeholder:
        "Project goal, internship role, timeline, or any question...",
      type: "textarea",
    },
  ],
  submitLabel: "Prepare Message",
  successMessage:
    "Your draft is ready. Click below to open your email app and send it to damletuananh123@gmail.com, or say hello on GitHub and LinkedIn.",
};
