import React, { useState } from 'react';
import axios from 'axios';

export default function BookingForm({ room, onSuccess }) {
  const [form, setForm] = useState({
    name: '', email: '', phone: '', checkin: '', checkout: '', guests: 1
  });
  const [loading, setLoading] = useState(false);

  const handle = e => setForm(prev => ({ ...prev, [e.target.name]: e.target.value }));

  const submit = async (e) => {
    e.preventDefault();
    if (!form.name || !form.email || !form.checkin || !form.checkout) {
      alert('Please fill required fields');
      return;
    }
    const payload = {
      ...form,
      roomType: room.type,
      pricePerNight: room.price
    };
    try {
      setLoading(true);
      const res = await axios.post('/api/bookings', payload);
      setLoading(false);
      alert('Booking created: ' + res.data.booking.bookingId);
      onSuccess && onSuccess(res.data.booking);
    } catch (err) {
      setLoading(false);
      alert('Error creating booking');
      console.error(err);
    }
  };

  return (
    <form onSubmit={submit}>
      <div className="mb-2">
        <input className="form-control" name="name" value={form.name} onChange={handle} placeholder="Your name" required />
      </div>
      <div className="mb-2">
        <input className="form-control" name="email" value={form.email} onChange={handle} placeholder="Email" type="email" required />
      </div>
      <div className="mb-2">
        <input className="form-control" name="phone" value={form.phone} onChange={handle} placeholder="Phone" />
      </div>
      <div className="row">
        <div className="col">
          <input className="form-control" name="checkin" value={form.checkin} onChange={handle} type="date" required />
        </div>
        <div className="col">
          <input className="form-control" name="checkout" value={form.checkout} onChange={handle} type="date" required />
        </div>
      </div>
      <div className="mt-2 d-flex justify-content-between align-items-center">
        <select className="form-select me-2" name="guests" value={form.guests} onChange={handle}>
          <option value={1}>1 guest</option>
          <option value={2}>2 guests</option>
          <option value={3}>3 guests</option>
        </select>
        <button className="btn btn-success" type="submit" disabled={loading}>{loading ? 'Booking...' : 'Confirm'}</button>
      </div>
    </form>
  );
}