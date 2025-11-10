import mongoose from 'mongoose';

const bookingSchema = new mongoose.Schema({
  bookingId: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  email: { type: String, required: true },
  phone: { type: String },
  roomType: { type: String, required: true },
  pricePerNight: { type: Number, required: true },
  checkin: { type: String, required: true },
  checkout: { type: String, required: true },
  guests: { type: Number, default: 1 },
  createdAt: { type: Date, default: Date.now }
});

const Booking = mongoose.model('Booking', bookingSchema);
export default Booking;