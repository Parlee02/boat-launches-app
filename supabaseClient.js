import { createClient } from '@supabase/supabase-js';

export const supabase = createClient(
  'https://arreeyyfaicasfkjtgpc.supabase.co',
  'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImFycmVleXlmYWljYXNma2p0Z3BjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjM5MjY0NjksImV4cCI6MjA3OTUwMjQ2OX0.OBkt7QxL-4FLwg8ZMHV4GkdHtu-jFAdcneKH6KidbOw'
);
