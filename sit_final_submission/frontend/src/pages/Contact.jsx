import React from 'react';

export default function Contact() {
  const submit = (e) => {
    e.preventDefault();
    alert('Message sent — we will respond soon.');
    e.target.reset();
  };

  return (
    <div>
      <h2>Contact & Location</h2>
      <div className="row">
        <div className="col-md-6">
          <form onSubmit={submit}>
            <div className="mb-2"><input className="form-control" required placeholder="Name" /></div>
            <div className="mb-2"><input className="form-control" type="email" required placeholder="Email" /></div>
            <div className="mb-2"><textarea className="form-control" rows="4" placeholder="Message"></textarea></div>
            <button className="btn btn-primary" type="submit">Send Message</button>
          </form>
        </div>
        <div className="col-md-6">
          <div className="card p-2">
            <iframe style={{width:'100%', minHeight:260, border:0}} src="https://maps.google.com/maps?q=marine%20drive%20mumbai&t=&z=13&ie=UTF8&iwloc=&output=embed" />
          </div>
        </div>
      </div>
    </div>
  );
}