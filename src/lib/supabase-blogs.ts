import "server-only";
import { createClient } from "@supabase/supabase-js";
import type { ManagedBlog } from "./blog-model";

export function supabaseBlogs() {
  const url = process.env.SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const key = process.env.SUPABASE_SECRET_KEY;
  if (!url || !key) throw new Error("Missing Supabase server configuration");
  const db = createClient(url, key, {
    auth: { persistSession: false, autoRefreshToken: false },
  });
  const table = () => db.from("blogs");
  return {
    async list(publishedOnly = false): Promise<ManagedBlog[]> {
      const rows: ManagedBlog[] = [];
      for (;;) {
        const query = table().select("data").order("id").range(rows.length, rows.length + 499);
        if (publishedOnly) query.eq("status", "published");
        const { data, error } = await query;
        if (error) throw error;
        rows.push(...data.map(row => row.data));
        if (data.length < 500) return rows;
      }
    },
    async find(filter: { id: string } | { slug: string; status: string }): Promise<ManagedBlog | null> {
      const { data, error } = await table().select("data").match(filter).maybeSingle();
      if (error) throw error;
      return data?.data ?? null;
    },
    async insert(blog: ManagedBlog) {
      const { error } = await table().insert({ data: blog });
      if (error) throw error;
    },
    async update(blog: ManagedBlog): Promise<ManagedBlog | null> {
      const { data, error } = await table().update({ data: blog }).eq("id", blog.id).select("data").maybeSingle();
      if (error) throw error;
      return data?.data ?? null;
    },
    async remove(id: string) {
      const { data, error } = await table().delete().eq("id", id).select("id");
      if (error) throw error;
      return data.length > 0;
    },
  };
}
