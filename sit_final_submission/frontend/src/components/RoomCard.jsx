import React from 'react';

export default function RoomCard({ room, onBook }) {
  return (
    <div className="card room-card shadow-sm">
      <img src={room.img} className="card-img-top" alt={room.name} />
      <div className="card-body">
        <h5 className="card-title">{room.name}</h5>
        <p className="card-text">{room.type} • {room.rating} ★</p>
        <div className="d-flex justify-content-between align-items-center">
          <div>
            <div className="fw-bold">₹{room.price}/night</div>
            <div className="small text-muted">{room.sea ? 'Sea view' : 'City view'}</div>
          </div>
          <button className="btn btn-primary" onClick={() => onBook(room)}>Book</button>
        </div>
      </div>
    </div>
  );
}