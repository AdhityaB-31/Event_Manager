import mongoose from 'mongoose';

const EventSchema = new mongoose.Schema({
  title: { type: String, required: true },
  date: { type: Date, required: true },
  venue: { type: String, required: true },
  description: { type: String, required: true },
  
  
  speakers: [{
    name: { type: String, required: true },
    role: { type: String, default: 'Speaker' },
  }],
  // ---------------------------

  sessions: [
    {
      topic: String,
      time: String,
    }
  ],
}, { timestamps: true });

export default mongoose.models.Event || mongoose.model('Event', EventSchema);