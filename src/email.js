const EMAIL_RE =
  /^[^\s@.]+(\.[^\s@.]+)*@[A-Za-z0-9]([A-Za-z0-9-]*[A-Za-z0-9])?(\.[A-Za-z0-9]([A-Za-z0-9-]*[A-Za-z0-9])?)+$/;

export const validateEmail = (email) => {
  if (typeof email !== 'string') return false;
  if (email.length > 254) return false;
  const [local] = email.split('@');
  if (local.length > 64) return false;
  return EMAIL_RE.test(email);
};
