import React, { useState } from 'react';
import RoomCard from '../components/RoomCard';
import BookingForm from '../components/BookingForm';

const sampleRooms = [
  { id:1, name: 'Deluxe Sea View', type:'Deluxe', price:3499, sea:true, rating:4.7, img:'https://images.unsplash.com/photo-1560448204-e02f11c3d0e2?q=80&w=1200&auto=format&fit=crop' },
  { id:2, name: 'Standard Room', type:'Standard', price:2199, sea:false, rating:4.1, img:'https://images.unsplash.com/photo-1505691723518-36a6b0f3b1a9?q=80&w=1200&auto=format&fit=crop' },
  { id:3, name: 'Executive Suite', type:'Suite', price:5999, sea:true, rating:4.9, img:'https://images.unsplash.com/photo-1472220625704-91e1462799b2?q=80&w=1200&auto=format&fit=crop' }
];

export default function Rooms() {
  const [selected, setSelected] = useState(null);
  const [success, setSuccess] = useState(null);

  return (
    <div>
      <h2>Rooms & Availability</h2>
      <div className="row g-3">
        {sampleRooms.map(r => (
          <div className="col-md-4" key={r.id}>
            <RoomCard room={r} onBook={(rm)=> setSelected(rm)} />
          </div>
        ))}
      </div>

      {selected && (
        <div className="modal show d-block" tabIndex="-1" style={{ background:'rgba(0,0,0,0.4)' }}>
          <div className="modal-dialog">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Book — {selected.name}</h5>
                <button type="button" className="btn-close" onClick={()=> setSelected(null)}></button>
              </div>
              <div className="modal-body">
                <BookingForm room={selected} onSuccess={(b)=> { setSuccess(b); setSelected(null); }} />
              </div>
            </div>
          </div>
        </div>
      )}

      {success && (
        <div className="alert alert-success mt-3">
          Booking successful! ID: <strong>{success.bookingId}</strong>
        </div>
      )}
    </div>
  );
}