// Supabase may fall back to the configured site root.
if(location.pathname==='/' && /(?:^#|&)access_token=/.test(location.hash)) location.replace('/admin/'+location.hash)
