import mongoose from "mongoose";

const AppointmentSchema = new mongoose.Schema(
  {
    name: String,
    age: Number,
    gender: String,
    phone: String,
    email: String,
    doctor: String,
    date: String,
    time: String,
    symptoms: String,
    status: {
  type: String,
  default: "Pending",
},
  },
  
  { timestamps: true }
);

export default mongoose.models.Appointment ||
  mongoose.model("Appointment", AppointmentSchema);