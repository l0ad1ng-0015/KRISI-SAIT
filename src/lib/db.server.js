import { createClient } from '@supabase/supabase-js';
import { env } from '$env/dynamic/private';

const url = env.SUPABASE_URL;
const key = env.SUPABASE_SERVICE_KEY;

export const supabase = createClient(url, key);
