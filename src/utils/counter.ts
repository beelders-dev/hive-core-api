import mongoose from "mongoose";

const counterSchema = new mongoose.Schema({
  _id: { type: String, required: true },
  seq: { type: Number, required: true },
});

const Counter = mongoose.model("Counter", counterSchema);

export const getNextSequence = async (name: string): Promise<number> => {
  const result = await Counter.findByIdAndUpdate(
    name,
    { $inc: { seq: 1 } },
    { new: true, upsert: true }
  );

  if (!result || typeof result.seq !== "number") {
    throw new Error(`Failed to get sequence for ${name}`);
  }
  
  return result.seq;
};
