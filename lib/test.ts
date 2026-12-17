// test-storage.ts
import { bucket } from "@/utils/storage";

export async function testConnection() {
  try {
    await bucket.bucket(process.env.STORAGE_BUCKET_NAME as string).exists();
    console.log("✅ Successfully connected to Google Cloud Storage");
    return true;
  } catch (error) {
    console.error("❌ Failed to connect:", error);
    return false;
  }
}
