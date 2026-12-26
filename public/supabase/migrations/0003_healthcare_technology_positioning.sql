-- Refresh editable marketing copy to reflect Nebro's healthcare technology positioning.
-- Merge JSON so unrelated stored fields, such as contact details and image settings, remain intact.

insert into public.site_content as existing_content (key, value) values
  ('hero', jsonb_build_object(
    'eyebrow', 'Healthcare technology · Tanzania & East Africa',
    'heading', 'Transforming Healthcare Through AI & Intelligent Technology',
    'subtext', 'We build intelligent healthcare technology solutions that connect people, streamline care delivery, and accelerate digital transformation.',
    'accent_words', 4
  )),
  ('about_hero', jsonb_build_object(
    'eyebrow', 'About Nebro Company',
    'heading', 'Healthcare expertise. Technology that connects.',
    'subtext', 'We partner with healthcare organizations to explore AI, telehealth, software, and digital transformation grounded in real operational needs.',
    'accent_words', 2
  )),
  ('industries_hero', jsonb_build_object(
    'eyebrow', 'Industries',
    'heading', 'Technology for the people and systems behind care.',
    'subtext', 'We explore digital platforms, integration, data, and workflow needs with healthcare providers and technology organizations.',
    'accent_words', 3
  )),
  ('products_hero', jsonb_build_object(
    'eyebrow', 'Healthcare technology',
    'heading', 'Intelligent solutions for connected care.',
    'subtext', 'Explore potential AI, telehealth, software, automation, and analytics capabilities, then browse our existing healthcare equipment listings.',
    'accent_words', 2
  )),
  ('case_studies_hero', jsonb_build_object(
    'eyebrow', 'Case Studies',
    'heading', 'Healthcare experience that informs technology.',
    'subtext', 'These existing project examples reflect our healthcare-sector context; no software or AI outcomes are implied.',
    'accent_words', 3
  )),
  ('resources_hero', jsonb_build_object(
    'eyebrow', 'Insights & resources',
    'heading', 'Ideas for healthcare’s digital future.',
    'subtext', 'Explore practical perspectives on healthcare AI, telehealth, software, interoperability, and data security.',
    'accent_words', 2
  )),
  ('contact_hero', jsonb_build_object(
    'eyebrow', 'Let''s connect',
    'heading', 'Let’s talk healthcare technology.',
    'subtext', 'Share your goals for AI, telehealth, healthcare software, or digital transformation. We’ll discuss your organization’s needs and potential next steps.',
    'accent_words', 2
  )),
  ('about_mission', jsonb_build_object(
    'heading', 'Our Mission',
    'body', 'To help healthcare organizations explore and build thoughtful digital solutions that connect systems, support care teams, and improve the flow of everyday work.'
  )),
  ('about_story', jsonb_build_object(
    'heading', 'A healthcare technology partner',
    'paragraph1', 'Established in Tanzania in 2024, Nebro Company brings healthcare-sector context to technology projects. Our focus is digital health: AI and automation, telehealth, software engineering, data, and the connections between healthcare systems.',
    'paragraph2', 'Nebro Company Limited is registered in Tanzania under incorporation certificate No. 181607947, Business License No. BL01396912024-2500025470, and TIN 181-607-947. Technology requirements, scope, and availability are discussed with each organization before a project begins.'
  )),
  ('footer', jsonb_build_object(
    'blurb', 'Healthcare-focused technology partner for AI, telehealth, software, and digital transformation across Tanzania and East Africa.'
  ))
on conflict (key) do update
set value = existing_content.value || excluded.value,
    updated_at = now();

update public.industries
set title = case title
      when 'Public & Regional Hospitals' then 'Hospitals & Healthcare Providers'
      when 'Private Clinics' then 'Clinics & Medical Groups'
      else title
    end,
    description = case title
      when 'Public & Regional Hospitals' then 'Discuss digital systems, workflow improvements, interoperability, and reporting around the needs of large healthcare providers.'
      when 'Private Clinics' then 'Explore virtual care, digital scheduling, patient engagement, and administrative tools scoped to your workflows.'
      when 'Diagnostic Laboratories' then 'Consider data integration, information flows, and reporting between laboratory operations and connected healthcare systems.'
      when 'ICU & Critical Care Units' then 'Explore healthcare IT and workflow integration that supports communication between care teams and existing systems.'
      when 'NGOs & Health Programs' then 'Discuss digital health platforms, program coordination, data reporting, and integration needs.'
      when 'Training Institutions' then 'Explore healthcare technology, software, and data solutions in the context of training and education.'
      else description
    end
where title in (
  'Public & Regional Hospitals',
  'Private Clinics',
  'Diagnostic Laboratories',
  'ICU & Critical Care Units',
  'NGOs & Health Programs',
  'Training Institutions'
);

insert into public.industries (title, description, display_order, published)
select
  target.title,
  target.description,
  coalesce((select max(display_order) from public.industries), -1) + target.position,
  true
from (values
  ('Telehealth Providers', 'Discuss virtual-care platforms, remote engagement, appointment management, and integration needs.', 1),
  ('Digital Health Companies', 'Explore software engineering, healthcare data integration, and product development for digital health services.', 2),
  ('Healthcare Technology Organizations', 'Consider interoperable platforms, analytics, and cloud-based infrastructure shaped around organizational requirements.', 3),
  ('Healthcare Enterprises & Insurers', 'Explore data management, reporting, and workflow automation for complex healthcare operations.', 4)
) as target(title, description, position)
where not exists (
  select 1
  from public.industries existing
  where lower(existing.title) = lower(target.title)
);
