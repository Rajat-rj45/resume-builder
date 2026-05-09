const emptyTextItem = {
  title: "",
  subtitle: "",
  startDate: "",
  endDate: "",
  description: ""
};

export const emptyResume = {
  title: "",
  templateId: "modern",
  personalInfo: {
    fullName: "",
    jobTitle: "",
    email: "",
    phone: "",
    address: "",
    linkedIn: "",
    website: "",
    summary: ""
  },
  experience: [],
  education: [],
  skills: [],
  projects: [],
  certifications: [],
  languages: []
};

export const defaultResume = {
  ...emptyResume,
  title: "Product Designer Resume",
  personalInfo: {
    ...emptyResume.personalInfo,
    fullName: "Aarav Sharma",
    jobTitle: "Senior Product Designer",
    email: "aarav@example.com",
    phone: "+91 98765 43210",
    address: "Bengaluru, India",
    linkedIn: "linkedin.com/in/aaravsharma",
    website: "aarav.design",
    summary:
      "Product designer with 6+ years of experience designing SaaS workflows, improving activation funnels, and shipping accessible design systems."
  },
  experience: [
    {
      ...emptyTextItem,
      title: "Senior Product Designer",
      subtitle: "NovaStack",
      startDate: "2022",
      endDate: "Present",
      description: "Led onboarding redesign that improved activation by 24% and built a reusable component system across 3 product lines."
    }
  ],
  education: [
    {
      ...emptyTextItem,
      title: "B.Des in Interaction Design",
      subtitle: "National Institute of Design",
      startDate: "2015",
      endDate: "2019",
      description: "Focused on product thinking, visual systems, and human-centered design."
    }
  ],
  skills: ["Product Strategy", "Figma", "Design Systems", "User Research", "Prototyping"],
  projects: [
    {
      ...emptyTextItem,
      title: "Self-Serve Analytics Dashboard",
      subtitle: "SaaS Product",
      startDate: "2024",
      endDate: "2024",
      description: "Designed customizable dashboards with role-aware widgets and export workflows for enterprise teams."
    }
  ],
  certifications: ["Google UX Design Certificate"],
  languages: ["English", "Hindi"]
};
