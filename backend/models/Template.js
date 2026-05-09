const mongoose = require("mongoose");

const templateSchema = new mongoose.Schema(
  {
    templateId: { type: String, required: true, unique: true },
    name: { type: String, required: true },
    category: { type: String, required: true },
    accent: { type: String, required: true },
    premium: { type: Boolean, default: false }
  },
  { timestamps: true }
);

module.exports = mongoose.model("Template", templateSchema);

