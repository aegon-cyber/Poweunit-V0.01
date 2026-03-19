import { hasSupabaseConfig, supabase } from "./supabase";

const NEWS_IMAGES_BUCKET = import.meta.env.VITE_SUPABASE_NEWS_BUCKET || "news-images";
const NEWS_COLUMNS = "id,slug,title,summary,content,category,cover_image_path,is_hero,published_at,created_at,updated_at";

function assertSupabaseConfig() {
  if (!hasSupabaseConfig || !supabase) {
    throw new Error("Supabase environment variables are missing. Please set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY.");
  }
}

function toNewsItem(record) {
  return {
    ...record,
    coverImageUrl: getNewsImageUrl(record.cover_image_path),
  };
}

export function getNewsImageUrl(path) {
  if (!path) return "";
  if (path.startsWith("http://") || path.startsWith("https://")) return path;
  if (!supabase) return "";

  const { data } = supabase.storage.from(NEWS_IMAGES_BUCKET).getPublicUrl(path);
  return data.publicUrl;
}

export async function fetchPublishedNews() {
  assertSupabaseConfig();

  const now = new Date().toISOString();
  const { data, error } = await supabase
    .from("news")
    .select(NEWS_COLUMNS)
    .lte("published_at", now)
    .order("published_at", { ascending: false });

  if (error) throw error;

  return (data || []).map(toNewsItem);
}

export async function fetchNewsBySlug(slug) {
  assertSupabaseConfig();

  const now = new Date().toISOString();
  const { data, error } = await supabase
    .from("news")
    .select(NEWS_COLUMNS)
    .eq("slug", slug)
    .lte("published_at", now)
    .limit(1)
    .maybeSingle();

  if (error) throw error;
  if (!data) return null;

  return toNewsItem(data);
}

export function formatPublishDate(isoString) {
  if (!isoString) return "";

  return new Intl.DateTimeFormat("zh-CN", {
    dateStyle: "medium",
    timeStyle: "short",
  }).format(new Date(isoString));
}
