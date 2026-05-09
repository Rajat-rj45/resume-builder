const mongoose = require("mongoose");

const textItemSchema = new mongoose.Schema(
  {
    title: { type: String, default: "" },
    subtitle: { type: String, default: "" },
    startDate: { type: String, default: "" },
    endDate: { type: String, default: "" },
    description: { type: String, default: "" }
  },
  { _id: false }
);

const resumeSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: "User", required: true },
    title: { type: String, default: "Untitled Resume" },
    templateId: { type: String, default: "modern" },
    personalInfo: {
      fullName: { type: String, default: "" },
      jobTitle: { type: String, default: "" },
      email: { type: String, default: "" },
      phone: { type: String, default: "" },
      address: { type: String, default: "" },
      linkedIn: { type: String, default: "" },
      website: { type: String, default: "" },
      summary: { type: String, default: "" }
    },
    education: [textItemSchema],
    experience: [textItemSchema],
    skills: [{ type: String }],
    projects: [textItemSchema],
    certifications: [{ type: String }],
    languages: [{ type: String }]
  },
  { timestamps: true }
);

module.exports = mongoose.model("Resume", resumeSchema);

