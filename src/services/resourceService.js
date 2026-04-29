import { supabase } from '../lib/supabaseClient';

/* ── Helper: map DB snake_case → JS camelCase ── */
const mapResource = (row) => ({
  id:          row.id,
  title:       row.title,
  category:    row.category,
  quantity:    row.quantity,
  status:      row.status,
  lastUpdated: row.last_updated?.split('T')[0] || '',
});

export const resourceService = {
  getAll: async () => {
    const { data, error } = await supabase
      .from('resources')
      .select('*')
      .order('id', { ascending: true });

    if (error) throw new Error(error.message);
    return { data: data.map(mapResource) };
  },

  getById: async (id) => {
    const { data, error } = await supabase
      .from('resources')
      .select('*')
      .eq('id', id)
      .single();

    if (error) throw new Error(error.message);
    return { data: mapResource(data) };
  },

  create: async (resourceData) => {
    const { data, error } = await supabase
      .from('resources')
      .insert({
        title:    resourceData.title,
        category: resourceData.category,
        quantity: resourceData.quantity,
        status:   resourceData.status,
      })
      .select()
      .single();

    if (error) throw new Error(error.message);
    return { data: mapResource(data) };
  },

  update: async (id, resourceData) => {
    const { data, error } = await supabase
      .from('resources')
      .update({
        title:        resourceData.title,
        category:     resourceData.category,
        quantity:     resourceData.quantity,
        status:       resourceData.status,
        last_updated: new Date().toISOString(),
      })
      .eq('id', id)
      .select()
      .single();

    if (error) throw new Error(error.message);
    return { data: mapResource(data) };
  },

  delete: async (id) => {
    const { error } = await supabase
      .from('resources')
      .delete()
      .eq('id', id);

    if (error) throw new Error(error.message);
    return { data: { success: true } };
  },
};
