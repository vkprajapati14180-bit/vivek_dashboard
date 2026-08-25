import { createClient } from '@supabase/supabase-js';

const SUPABASE_URL = 'https://mgbogjnnhtoezxpjjfkz.supabase.co';
const SUPABASE_ANON_KEY = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Im1nYm9nam5uaHRvZXp4cGpqZmt6Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODU4NTEwMDcsImV4cCI6MjEwMTQyNzAwN30.RjzASi86zUFebrO6Q7aUe0G3LxB8veIzJRER7-c-B4M';

export const supabase = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);
