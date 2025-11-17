const mongoose = require("mongoose");

const projectSchema = new mongoose.Schema({
  tenantId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Tenant",
    required: true,
  },
  title: { type: String, required: true },
});

module.exports = mongoose.model("Project", projectSchema);
