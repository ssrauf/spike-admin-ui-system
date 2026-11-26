/**
 * Account settings data — screenshots 018–021, 046–047.
 * -----------------------------------------------------------------------------
 * Keep visible copy and values here so the settings panels remain easy to tune
 * without changing their measured layout.
 */
export const personalDetails = {
  name: 'Mathew Anderson',
  store: 'Maxima Studio',
  location: 'India',
  currency: 'India (INR)',
  email: 'info@modernize.com',
  phone: '+91 12345 65478',
  address: '814 Howard Street, 120065, India',
};
export const notificationRows = [
  { icon: 'solar:document-text-line-duotone', title: 'Our newsletter', body: "We'll always let you know about important changes", enabled: false },
  { icon: 'solar:check-square-line-duotone', title: 'Order Confirmation', body: 'You will be notified when customer order any product', enabled: true },
  { icon: 'solar:clock-circle-line-duotone', title: 'Order Status Changed', body: 'You will be notified when customer make changes to the order', enabled: true },
  { icon: 'solar:delivery-line-duotone', title: 'Order Delivered', body: 'You will be notified once the order is delivered', enabled: false },
  { icon: 'solar:letter-line-duotone', title: 'Email Notification', body: 'Turn on email notification to get updates through email', enabled: true },
] as const;
export const securityMethods = [
  { title: 'Authentication App', body: 'Google auth app' },
  { title: 'Another e-mail', body: 'E-mail to send verification link' },
  { title: 'SMS Recovery', body: 'Your phone number or something' },
] as const;
