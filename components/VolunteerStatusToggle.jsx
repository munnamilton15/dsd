'use client';
import { useState } from 'react';
import toast from 'react-hot-toast';
import { Button } from '@/components/ui/button';

export default function VolunteerStatusToggle({ initialAvailable = false, onChange }) {
  const [available, setAvailable] = useState(initialAvailable);
  const [loading, setLoading] = useState(false);
  async function toggle() {
    setLoading(true);
    navigator.geolocation.getCurrentPosition(async (pos) => {
      const next = !available;
      const res = await fetch('/api/volunteers/status', { method: 'PATCH', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify({ isAvailable: next, currentLocation: { lat: pos.coords.latitude, lng: pos.coords.longitude } }) });
      setLoading(false);
      if (!res.ok) return toast.error('Could not update availability');
      setAvailable(next); onChange?.(next); toast.success(next ? 'You are online for alerts' : 'You are offline');
    }, () => { setLoading(false); toast.error('Location permission is required for volunteer availability'); });
  }
  return <Button variant={available ? 'teal' : 'secondary'} onClick={toggle} disabled={loading}>{loading ? 'Updating...' : available ? 'Available: ON' : 'Available: OFF'}</Button>;
}
