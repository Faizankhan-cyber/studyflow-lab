-- StudyFlow Lab — Development Seed Data (Task 04)
-- Test/development seed only. Status remains 'draft' and gumroad_permalink is NULL
-- until the owner approves live product publishing.

insert into public.products (
  product_code,
  slug,
  name,
  description,
  status,
  gumroad_permalink,
  price_minor,
  currency
)
values (
  'SFL-SSK-001',
  'the-ultimate-student-success-kit',
  'The Ultimate Student Success Kit',
  'Your Complete Academic Productivity System — Printable PDF (A4 & US Letter), Google Sheets (8 connected worksheets), Notion Academic Command Centre (6 relational databases), and AI Study Prompt Toolkit.',
  'published',
  'sfl-ssk-001',
  39900,
  'INR'
)
on conflict (slug) do nothing;

insert into public.product_versions (
  product_id,
  version_name,
  version_number,
  release_notes
)
select
  p.id,
  'Complete Edition — Initial Release',
  '1.0',
  'Initial release with 58-page A4 & US Letter PDFs, 8-worksheet Google Sheets master & demo workbooks, Notion blueprint, AI Study Prompt Toolkit, and personal-use licence.'
from public.products p
where p.slug = 'the-ultimate-student-success-kit'
on conflict (product_id, version_number) do nothing;

insert into public.product_files (
  product_id,
  file_name,
  format,
  storage_key,
  version_number
)
select
  p.id,
  f.file_name,
  f.format,
  f.storage_key,
  '1.0'
from public.products p
cross join (
  values
    ('Student-Success-Kit-A4.pdf', 'pdf', 'gumroad-zip:PDF-PLANNER/A4-Version.pdf'),
    ('Student-Success-Kit-US-Letter.pdf', 'pdf', 'gumroad-zip:PDF-PLANNER/US-Letter-Version.pdf'),
    ('StudyFlow-Student-Success-Kit-Master.xlsx', 'sheets', 'gumroad-zip:GOOGLE-SHEETS/Access-Instructions.pdf'),
    ('Notion-Academic-Command-Centre', 'notion', 'gumroad-zip:NOTION/Duplication-Link.pdf'),
    ('StudyFlow-Student-Success-Kit.zip', 'zip', 'gumroad-delivery-package')
) as f(file_name, format, storage_key)
where p.slug = 'the-ultimate-student-success-kit';
