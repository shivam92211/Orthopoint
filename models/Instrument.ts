import mongoose, { Schema, Model } from "mongoose";
import { Instrument } from "@/types";

const InstrumentSchema = new Schema<Instrument>(
  {
    name: {
      type: String,
      required: [true, "Please provide instrument name"],
      trim: true,
    },
    category: {
      type: String,
      required: [true, "Please provide category"],
      trim: true,
    },
    description: {
      type: String,
      required: [true, "Please provide description"],
    },
    specifications: {
      brand: String,
      model: String,
      material: String,
      color: String,
      weight: String,
      dimensions: String,
    },
    price: {
      type: Number,
      required: false,
      min: 0,
    },
    currency: {
      type: String,
      enum: ["INR", "USD"],
      default: "INR",
    },
    rates: [
      {
        minQuantity: {
          type: Number,
          required: true,
          min: 1,
        },
        maxQuantity: {
          type: Number,
          required: true,
          min: 1,
        },
        price: {
          type: Number,
          required: true,
          min: 0,
        },
      },
    ],
    greaterThanPrice: {
      type: Number,
      required: false,
      min: 0,
    },
    images: {
      type: [String],
      default: [],
    },
    mainImage: {
      type: String,
      required: [true, "Please provide main image"],
    },
    available: {
      type: Boolean,
      default: true,
    },
    featured: {
      type: Boolean,
      default: false,
    },
    mostSold: {
      type: Boolean,
      default: false,
    },
    whatsappNumber: {
      type: String,
      default: process.env.WHATSAPP_PHONE_NUMBER || "",
    },
    catalogType: {
      type: String,
      enum: ["regular", "gifting"],
      default: "regular",
      index: true,
    },
    giftingAudience: {
      type: String,
      enum: ["medical-college", "pharma"],
      required: false,
    },
    instagramLink: {
      type: String,
      required: false,
    },
  },
  {
    timestamps: true,
  }
);

// Index for search and filter
InstrumentSchema.index({ name: "text", description: "text" });
InstrumentSchema.index({ category: 1 });
InstrumentSchema.index({ price: 1 });
InstrumentSchema.index({ available: 1 });
InstrumentSchema.index({ featured: 1 });

const InstrumentModel: Model<Instrument> =
  mongoose.models.Instrument ||
  mongoose.model<Instrument>("Instrument", InstrumentSchema);

export default InstrumentModel;
