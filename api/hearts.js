import supabase from './db-client.js';

export default async function handler(req, res) {
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
  if (req.method === 'OPTIONS') return res.status(204).end();

  try {
    if (req.method === 'GET') {
      const { data, error } = await supabase
        .from('heart_taps')
        .select('*')
        .order('id', { ascending: true })
        .limit(1)
        .maybeSingle();
      if (error) throw error;
      return res.status(200).json(data ?? { id: null, tap_count: 0 });
    }
    if (req.method === 'POST') {
      const { data: row, error: readErr } = await supabase
        .from('heart_taps')
        .select('*')
        .order('id', { ascending: true })
        .limit(1)
        .maybeSingle();
      if (readErr) throw readErr;

      if (!row) {
        const { data, error } = await supabase
          .from('heart_taps')
          .insert({ tap_count: 1 })
          .select()
          .single();
        if (error) throw error;
        return res.status(200).json(data);
      }

      const { data, error } = await supabase
        .from('heart_taps')
        .update({ tap_count: row.tap_count + 1 })
        .eq('id', row.id)
        .select()
        .single();
      if (error) throw error;
      return res.status(200).json(data);
    }
    res.status(405).json({ error: 'Method not allowed' });
  } catch (err) {
    console.error('API error:', err);
    res.status(500).json({ error: err.message });
  }
}
