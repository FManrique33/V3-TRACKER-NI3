import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://tgiuyoxcubmfhzlehajr.supabase.co';
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InRnaXV5b3hjdWJtZmh6bGVoYWpyIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTc0MTYwMDEsImV4cCI6MjA3Mjk5MjAwMX0.V05kfAkLa13TenT9X9vAL7UhZHrXuVMpknOWYyQGYrU';

export const supabase = createClient(supabaseUrl, supabaseAnonKey);