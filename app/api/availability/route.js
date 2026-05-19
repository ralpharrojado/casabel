import { NextResponse } from 'next/server';
import { getSupabaseAdmin } from '@/lib/supabase';

export async function GET() {
  try {
    const supabase = getSupabaseAdmin();
    const { data, error } = await supabase.from('unavailable_dates').select('room_id, date');
    if (error) throw error;

    const grouped = {};
    data.forEach(({ room_id, date }) => {
      if (!grouped[room_id]) grouped[room_id] = [];
      grouped[room_id].push(date);
    });

    return NextResponse.json(grouped);
  } catch {
    return NextResponse.json({}, { status: 200 });
  }
}

function checkAuth(req) {
  return req.headers.get('x-admin-password') === process.env.ADMIN_PASSWORD;
}

export async function POST(req) {
  if (!checkAuth(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { roomId, date } = await req.json();
  const supabase = getSupabaseAdmin();

  const { error } = await supabase
    .from('unavailable_dates')
    .insert({ room_id: roomId, date });

  if (error && error.code !== '23505') {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
  return NextResponse.json({ success: true });
}

export async function DELETE(req) {
  if (!checkAuth(req)) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

  const { roomId, date } = await req.json();
  const supabase = getSupabaseAdmin();

  const { error } = await supabase
    .from('unavailable_dates')
    .delete()
    .eq('room_id', roomId)
    .eq('date', date);

  if (error) return NextResponse.json({ error: error.message }, { status: 500 });
  return NextResponse.json({ success: true });
}
