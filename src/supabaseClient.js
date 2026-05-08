import { createClient } from '@supabase/supabase-js';

const supabaseUrl = 'https://iullkovcponqmrboyctu.supabase.co'; // <- tu URL
const supabaseAnonKey = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6Iml1bGxrb3ZjcG9ucW1yYm95Y3R1Iiwicm9sZSI6ImFub24iLCJpYXQiOjE3NzcwNTU3MTAsImV4cCI6MjA5MjYzMTcxMH0._Wt1lIE3juOWj1I_zDoaaUaKahfqlr50VP4EW_T-ds4';       // <- tu clave anónima

export const supabase = createClient(supabaseUrl, supabaseAnonKey);