-- Serviciul „email-marketing” pentru programări.
alter table public.bookings drop constraint if exists bookings_service_check;
alter table public.bookings add constraint bookings_service_check check (service in ('google-ads','website','email-marketing'));
