import express from 'express';
import {
  createBooking,
  getBookings,
  getBookingById,
  deleteBooking
} from '../controllers/bookingController.js';

const router = express.Router();

router.post('/', createBooking);
router.get('/', getBookings);
router.get('/:id', getBookingById);
router.delete('/:id', deleteBooking);

export default router;