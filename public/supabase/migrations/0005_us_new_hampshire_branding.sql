-- Update existing editable site content to the current New Hampshire brand.
update public.site_content
set value = value || jsonb_build_object(
      'eyebrow', 'Healthcare technology · United States · New Hampshire'
    ),
    updated_at = now()
where key = 'hero';

update public.site_content
set value = (value - 'paragraph2') || jsonb_build_object(
      'heading', 'A healthcare IT and software company',
      'paragraph1', 'Established in 2024, Nebro Company is a New Hampshire-based healthcare IT and software technology company serving organizations across the United States. We bring software engineering and healthcare industry understanding together to develop telehealth systems, digital products, and business tools for doctors, patients, clinics, and healthcare organizations.'
    ),
    updated_at = now()
where key = 'about_story';

update public.site_content
set value = value || jsonb_build_object(
      'blurb', 'New Hampshire-based healthcare IT and software company building telehealth systems and digital tools for healthcare organizations across the United States.',
      'address', '5 Russell St, Keene, NH 03431, United States'
    ),
    updated_at = now()
where key = 'footer';
