import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://bfkxhkiufmtqlfrkoghc.supabase.co'; //  
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6ImJma3hoa2l1Zm10cWxmcmtvZ2hjIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NTI2MzM3MzcsImV4cCI6MjA2ODIwOTczN30.Eqd1Dlu9SeCwQAUTBaCagZ047SbEt2uc3jWyvn8LO5I'; // ✅ from Supabase settings

export const supabase = createClient(supabaseUrl, supabaseAnonKey);
