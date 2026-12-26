alter table public.notification_preferences
  drop column if exists whatsapp_enabled;

alter table public.company_settings
  drop column if exists whatsapp_number;
