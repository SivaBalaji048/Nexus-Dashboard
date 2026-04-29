import { supabase } from '../lib/supabaseClient';

/* ── Helper: map DB snake_case → JS camelCase ── */
const mapUser = (row) => ({
  id:        row.id,
  name:      row.name,
  email:     row.email,
  role:      row.role,
  status:    row.status,
  createdAt: row.created_at?.split('T')[0] || '',
});

export const userService = {
  getAll: async () => {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .order('id', { ascending: true });

    if (error) throw new Error(error.message);
    return { data: data.map(mapUser) };
  },

  getById: async (id) => {
    const { data, error } = await supabase
      .from('users')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw new Error(error.message);
    return { data: mapUser(data) };
  },

  create: async (userData) => {
    const { data, error } = await supabase
      .from('users')
      .insert({
        name:   userData.name,
        email:  userData.email,
        role:   userData.role,
        status: userData.status,
      })
      .select()
      .single();

    if (error) throw new Error(error.message);
    return { data: mapUser(data) };
  },

  update: async (id, userData) => {
    const { data, error } = await supabase
      .from('users')
      .update({
        name:   userData.name,
        email:  userData.email,
        role:   userData.role,
        status: userData.status,
      })
      .eq('id', id)
      .select()
      .single();

    if (error) throw new Error(error.message);
    return { data: mapUser(data) };
  },

  delete: async (id) => {
    const { error } = await supabase
      .from('users')
      .delete()
      .eq('id', id);

    if (error) throw new Error(error.message);
    return { data: { success: true } };
  },
};
