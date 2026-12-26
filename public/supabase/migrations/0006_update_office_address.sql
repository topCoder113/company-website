update public.site_content
set value = value || jsonb_build_object(
      'address', 'Russell St, Keene, NH 03431'
    ),
    updated_at = now()
where key = 'footer';
