import { getSupabase } from '@/lib/supabase';
import Nav from '@/components/Nav';
import Hero from '@/components/Hero';
import Rooms from '@/components/Rooms';
import Amenities from '@/components/Amenities';
import Gallery from '@/components/Gallery';
import Booking from '@/components/Booking';
import ClientEffects from '@/components/ClientEffects';

export default async function Page() {
  let availability = {};

  try {
    const supabase = getSupabase();
    const { data } = await supabase.from('unavailable_dates').select('room_id, date');
    if (data) {
      data.forEach(({ room_id, date }) => {
        if (!availability[room_id]) availability[room_id] = [];
        availability[room_id].push(date);
      });
    }
  } catch {
    // Supabase not yet configured — availability stays empty, calendars show all days available
  }

  return (
    <>
      <div className="cursor-dot" aria-hidden="true" />
      <div className="cursor-ring" aria-hidden="true" />
      <ClientEffects />
      <Nav />
      <Hero />
      <Rooms availability={availability} />
      <Amenities />
      <Gallery />
      <Booking />
    </>
  );
}
