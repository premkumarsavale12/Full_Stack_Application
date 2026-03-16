// models/Medicine.js
const mongoose = require("mongoose");

const medicineSchema = new mongoose.Schema({
  medicineName: { type: String, required: true },
  brandName: { type: String, required: true },
  category: { type: String, required: true },
  dosage: { type: String, required: true },
  form: { type: String, required: true },
  quantity: { type: Number, required: true },
  price: { type: Number, required: true },
  expiryDate: { type: Date, required: true },
  manufacturingDate: { type: Date },
  manufacturer: { type: String, required: true },
  description: { type: String },
  prescriptionRequired: { type: Boolean, default: false },
}, { timestamps: true });

module.exports = mongoose.model("one", medicineSchema);