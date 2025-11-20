import mongoose from 'mongoose'

export async function connectDB(uri) {
  if (!uri) return
  await mongoose.connect(uri)
}