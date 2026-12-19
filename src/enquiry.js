export const projectTypes = {
  branding: 'Branding & Graphic Design',
  web: 'Website & App Development',
  'motion-3d': 'Video Production & 3D',
  seo: 'Digital Marketing & SEO',
  print: 'Print & Event Branding',
  pr: 'PR & Media Relations Agency',
  software: 'Custom software & business systems',
  mobile: 'Mobile app development',
  'product-design': 'Product design & UI/UX',
  integrations: 'Commerce & integrations',
  other: 'Something else',
};

export function validateEnquiry(data) {
  const errors = {};
  const valid = (text, max) => typeof text === 'string' && !!text.trim() && text.length <= max;
  const singleLine = (value) => !/[\r\n]/.test(value);
  if (!valid(data.name, 100) || !singleLine(data.name)) errors.name = 'Enter your name.';
  if (!valid(data.email, 254) || !/^[^\s@,;<>]+@[^\s@,;<>]+\.[^\s@,;<>]+$/.test(data.email)) {
    errors.email = 'Enter an email address such as name@company.com.';
  }
  if (
    data.company != null &&
    (typeof data.company !== 'string' || data.company.length > 120 || !singleLine(data.company))
  )
    errors.company = 'Check your company name.';
  if (
    data.type != null &&
    (typeof data.type !== 'string' || (data.type && !Object.hasOwn(projectTypes, data.type)))
  )
    errors.type = 'Choose a service from the list.';
  if (!valid(data.details, 4000))
    errors.details = 'Tell us a little about your project in up to 4,000 characters.';
  return errors;
}
