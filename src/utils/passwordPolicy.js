const MIN_LENGTH = 10;

/**
 * Validate local-auth password strength.
 * Returns { valid: true } or { valid: false, message }.
 */
function validatePasswordStrength(password) {
  if (typeof password !== 'string' || password.length < MIN_LENGTH) {
    return {
      valid: false,
      message: `Password must be at least ${MIN_LENGTH} characters long`,
    };
  }

  if (!/[a-z]/.test(password) || !/[A-Z]/.test(password)) {
    return {
      valid: false,
      message: 'Password must include both uppercase and lowercase letters',
    };
  }

  if (!/[0-9]/.test(password)) {
    return {
      valid: false,
      message: 'Password must include at least one number',
    };
  }

  if (!/[^A-Za-z0-9]/.test(password)) {
    return {
      valid: false,
      message: 'Password must include at least one special character',
    };
  }

  return { valid: true };
}

module.exports = {
  MIN_LENGTH,
  validatePasswordStrength,
};
