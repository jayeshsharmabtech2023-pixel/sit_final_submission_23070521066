import Booking from '../models/Booking.js';
import { nanoid } from 'nanoid';

// Create booking
export const createBooking = async (req, res) => {
  try {
    const { name, email, phone, roomType, pricePerNight, checkin, checkout, guests } = req.body;
    if (!name || !email || !roomType || !checkin || !checkout) {
      return res.status(400).json({ message: 'Missing required fields' });
    }
    const booking = new Booking({
      bookingId: `BK-${nanoid(8).toUpperCase()}`,
      name, email, phone, roomType, pricePerNight, checkin, checkout, guests
    });
    await booking.save();
    res.status(201).json({ message: 'Booking created', booking });
  } catch (err) {
    console.error(err);
    res.status(500).json({ message: 'Server error' });
  }
};

// Get all bookings
export const getBookings = async (req, res) => {
  try {
    const bookings = await Booking.find().sort({ createdAt: -1 });
    res.json(bookings);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

// Get single booking by id
export const getBookingById = async (req, res) => {
  try {
    const booking = await Booking.findOne({ bookingId: req.params.id });
    if (!booking) return res.status(404).json({ message: 'Not found' });
    res.json(booking);
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};

// Delete booking
export const deleteBooking = async (req, res) => {
  try {
    const booking = await Booking.findOneAndDelete({ bookingId: req.params.id });
    if (!booking) return res.status(404).json({ message: 'Not found' });
    res.json({ message: 'Deleted' });
  } catch (err) {
    res.status(500).json({ message: 'Server error' });
  }
};