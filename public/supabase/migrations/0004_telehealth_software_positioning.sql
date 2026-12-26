-- Refine editable marketing copy around telehealth and healthcare software.
-- Merge JSON so unrelated stored fields remain intact.

insert into public.site_content as existing_content (key, value) values
  ('hero', jsonb_build_object(
    'eyebrow', 'Telehealth & healthcare software',
    'heading', 'Smarter Healthcare Starts with Better Technology.',
    'subtext', 'We build telehealth platforms and intelligent healthcare software that help doctors deliver better digital experiences, help patients access care more easily, and help healthcare businesses operate smarter.',
    'accent_words', 3
  )),
  ('about_hero', jsonb_build_object(
    'eyebrow', 'About Nebro Company',
    'heading', 'Healthcare knowledge. Software that connects.',
    'subtext', 'We build digital products that make healthcare more connected and accessible, combining software engineering with an understanding of doctors, patients, and healthcare organizations.',
    'accent_words', 3
  )),
  ('industries_hero', jsonb_build_object(
    'eyebrow', 'Industries',
    'heading', 'Digital tools for doctors, patients, and healthcare businesses.',
    'subtext', 'We work with medical professionals, clinics, hospitals, telehealth organizations, and healthcare businesses on practical software needs.',
    'accent_words', 2
  )),
  ('products_hero', jsonb_build_object(
    'eyebrow', 'Telehealth & healthcare software',
    'heading', 'Technology that connects doctors and patients.',
    'subtext', 'Explore telehealth platforms, clinic and patient management software, healthcare business tools, and AI capabilities scoped around your needs.',
    'accent_words', 3
  )),
  ('resources_hero', jsonb_build_object(
    'eyebrow', 'Insights & resources',
    'heading', 'Ideas for connected digital healthcare.',
    'subtext', 'Explore practical perspectives on telehealth, healthcare software products, clinic technology, and AI for healthcare operations.',
    'accent_words', 2
  )),
  ('contact_hero', jsonb_build_object(
    'eyebrow', 'For doctors, clinics & healthcare teams',
    'heading', 'Let’s build better digital healthcare.',
    'subtext', 'Tell us about your telehealth, healthcare software, or business-tool needs. We’ll discuss your organization’s goals and potential next steps.',
    'accent_words', 3
  )),
  ('about_mission', jsonb_build_object(
    'heading', 'Our Mission',
    'body', 'To build practical telehealth systems and healthcare software that connect doctors and patients, support care teams, and help healthcare businesses work more efficiently.'
  )),
  ('about_story', jsonb_build_object(
    'heading', 'A healthcare IT and software company',
    'paragraph1', 'Established in Tanzania in 2024, Nebro Company is an IT and software technology company focused on healthcare. We bring software engineering and healthcare industry understanding together to develop telehealth systems, digital products, and business tools for doctors, patients, clinics, and healthcare organizations.'
  )),
  ('footer', jsonb_build_object(
    'blurb', 'Healthcare IT and software company building telehealth systems and digital tools for doctors, patients, clinics, and healthcare organizations.'
  ))
on conflict (key) do update
set value = existing_content.value || excluded.value,
    updated_at = now();

update public.industries
set title = case title
      when 'Hospitals & Healthcare Providers' then 'Hospitals & Healthcare Organizations'
      when 'Clinics & Medical Groups' then 'Clinics & Medical Practices'
      when 'Telehealth Providers' then 'Telehealth Organizations'
      when 'Digital Health Companies' then 'Healthcare Startups & Businesses'
      else title
    end,
    description = case title
      when 'Hospitals & Healthcare Providers' then 'Explore healthcare platforms, reporting, system integration, and digital transformation based on organizational needs.'
      when 'Clinics & Medical Groups' then 'Discuss appointment, patient, provider, and practice-management software shaped around clinic workflows.'
      when 'Telehealth Providers' then 'Scope virtual-care platforms, remote engagement, appointment workflows, and coordination with existing systems.'
      when 'Digital Health Companies' then 'Consider product development, custom software, integrations, and technology partnerships for healthcare businesses.'
      when 'Healthcare Technology Organizations' then 'Plan digital products, software integrations, and healthcare technology partnerships around defined requirements.'
      when 'Healthcare Enterprises & Insurers' then 'Explore software, reporting, and workflow needs for complex healthcare organizations.'
      else description
    end
where title in (
  'Hospitals & Healthcare Providers',
  'Clinics & Medical Groups',
  'Telehealth Providers',
  'Digital Health Companies',
  'Healthcare Technology Organizations',
  'Healthcare Enterprises & Insurers'
);

insert into public.industries (title, description, display_order, published)
select
  target.title,
  target.description,
  coalesce((select max(display_order) from public.industries), -1) + target.position,
  true
from (values
  ('Doctors & Medical Professionals', 'Explore digital tools for consultations, patient management, scheduling, and everyday practice operations.', 1),
  ('Patients & Digital Health Users', 'Consider patient-facing platforms, online appointments, virtual consultations, and digital experiences that support access to care.', 2)
) as target(title, description, position)
where not exists (
  select 1
  from public.industries existing
  where lower(existing.title) = lower(target.title)
);
