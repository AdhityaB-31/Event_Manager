import mongoose from 'mongoose';

const RegistrationSchema = new mongoose.Schema({
  eventId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Event',
    required: true,
  },
  studentName: { 
    type: String, 
    required: true },
  studentRegNo: { 
    type: String, 
    required: true },
  studentEmail: { 
    type: String, 
    required: true },
}, { timestamps: true });

export default mongoose.models.Registration || mongoose.model('Registration', RegistrationSchema);