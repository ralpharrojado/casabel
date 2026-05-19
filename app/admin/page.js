'use client';
import { useState, useEffect, useCallback } from 'react';
import RoomCalendar from '@/components/RoomCalendar';

const ROOM_LIST = [
  { id: 'standard',   name: 'Standard Room' },
  { id: 'deluxe',     name: 'Deluxe Room' },
  { id: 'premium',    name: 'Premium Room' },
  { id: 'family',     name: 'Family Room' },
  { id: 'luxurious',  name: 'Luxurious Room' },
];

export default function AdminPage() {
  const [password,    setPassword]    = useState('');
  const [authed,      setAuthed]      = useState(false);
  const [error,       setError]       = useState('');
  const [availability, setAvailability] = useState({});
  const [saving,      setSaving]      = useState(false);
  const [activeRoom,  setActiveRoom]  = useState('standard');

  useEffect(() => {
    const stored = sessionStorage.getItem('cb_admin_pw');
    if (stored) { setPassword(stored); setAuthed(true); }
  }, []);

  const fetchAvailability = useCallback(async () => {
    const res  = await fetch('/api/availability');
    const data = await res.json();
    setAvailability(data);
  }, []);

  useEffect(() => {
    if (authed) fetchAvailability();
  }, [authed, fetchAvailability]);

  const handleLogin = async (e) => {
    e.preventDefault();
    const res = await fetch('/api/auth', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ password }),
    });
    if (res.ok) {
      sessionStorage.setItem('cb_admin_pw', password);
      setAuthed(true);
      setError('');
    } else {
      setError('Incorrect password. Try again.');
    }
  };

  const handleToggle = async (dateStr) => {
    const current     = availability[activeRoom] || [];
    const isUnavail   = current.includes(dateStr);

    setAvailability((prev) => ({
      ...prev,
      [activeRoom]: isUnavail
        ? (prev[activeRoom] || []).filter((d) => d !== dateStr)
        : [...(prev[activeRoom] || []), dateStr],
    }));

    setSaving(true);
    await fetch('/api/availability', {
      method:  isUnavail ? 'DELETE' : 'POST',
      headers: { 'Content-Type': 'application/json', 'x-admin-password': password },
      body:    JSON.stringify({ roomId: activeRoom, date: dateStr }),
    });
    setSaving(false);
  };

  const handleLogout = () => {
    sessionStorage.removeItem('cb_admin_pw');
    setAuthed(false);
    setPassword('');
  };

  if (!authed) {
    return (
      <div className="admin-login">
        <form onSubmit={handleLogin}>
          <h1>Casa Bella</h1>
          <p>Admin · Availability Manager</p>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            placeholder="Enter admin password"
            autoFocus
            required
          />
          {error && <p className="admin-error">{error}</p>}
          <button type="submit">Sign In</button>
        </form>
      </div>
    );
  }

  const activeRoomName = ROOM_LIST.find((r) => r.id === activeRoom)?.name;
  const unavailCount = (availability[activeRoom] || []).length;

  return (
    <div className="admin-page">
      <header className="admin-header">
        <div className="admin-header-left">
          <span>Casa Bella · Availability</span>
          {saving && <span className="admin-saving">Saving…</span>}
        </div>
        <button onClick={handleLogout}>Logout</button>
      </header>

      <div className="admin-body">
        <div className="admin-rooms">
          {ROOM_LIST.map((room) => (
            <button
              key={room.id}
              className={`admin-room-tab${activeRoom === room.id ? ' active' : ''}`}
              onClick={() => setActiveRoom(room.id)}
            >
              {room.name}
            </button>
          ))}
        </div>

        <p className="admin-hint">
          <strong style={{ color: 'var(--warm-white)' }}>{activeRoomName}</strong>
          {' '}— {unavailCount === 0 ? 'All dates available.' : `${unavailCount} date${unavailCount !== 1 ? 's' : ''} marked unavailable.`}
          <br />Click any future date to toggle it unavailable (red) or available.
        </p>

        <div className="admin-legend">
          <div className="admin-legend-item">
            <div className="admin-legend-dot avail" />
            <span>Available</span>
          </div>
          <div className="admin-legend-item">
            <div className="admin-legend-dot unavail" />
            <span>Unavailable / Booked</span>
          </div>
        </div>

        <RoomCalendar
          unavailableDates={availability[activeRoom] || []}
          onToggle={handleToggle}
          isAdmin={true}
        />
      </div>
    </div>
  );
}
