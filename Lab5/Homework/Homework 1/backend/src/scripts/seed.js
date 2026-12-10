import mongoose from "mongoose";
import { readFile } from "node:fs/promises";
import { connectDatabase } from "../config/database.js";
import { Reel } from "../models/Reel.js";
import { AppealSignature } from "../models/AppealSignature.js";

async function seed() {
  try {
    await connectDatabase();

    await Promise.all([Reel.init(), AppealSignature.init()]);

    const rawData = await readFile(
      new URL("../data/reels.json", import.meta.url),
      "utf8",
    );

    const reels = JSON.parse(rawData);

    for (const reel of reels) {
      await Reel.updateOne(
        { slug: reel.slug },
        { $set: reel },
        {
          upsert: true,
          runValidators: true,
          setDefaultsOnInsert: true,
        },
      );
    }

    const total = await Reel.countDocuments();

    console.log(`Seed completed: ${total} reels`);
  } catch (error) {
    console.error("Seed failed:", error.message);
    process.exitCode = 1;
  } finally {
    await mongoose.disconnect();
  }
}

seed();
