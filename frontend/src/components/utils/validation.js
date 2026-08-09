/**
 * Validate email format
 * @param {string} email - Email to validate
 * @returns {boolean} Is valid
 */
export const isValidEmail = (email) => {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return emailRegex.test(email);
};

/**
 * Validate Australian phone number
 * @param {string} phone - Phone number to validate
 * @returns {boolean} Is valid
 */
export const isValidPhone = (phone) => {
  // Remove spaces and special characters
  const cleanedPhone = phone.replace(/[\s\-\(\)]/g, "");

  // Australian phone numbers: 04XX XXX XXX (mobile) or (0X) XXXX XXXX (landline)
  const phoneRegex = /^(\+?61|0)[2-478](?:[ -]?[0-9]){8}$/;

  return phoneRegex.test(cleanedPhone);
};

/**
 * Validate form data
 * @param {Object} formData - Form data to validate
 * @returns {Object} Validation result with errors
 */
export const validateQuoteForm = (formData) => {
  const errors = {};

  if (!formData.name || formData.name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters";
  }

  if (!formData.email || !isValidEmail(formData.email)) {
    errors.email = "Please enter a valid email address";
  }

  if (!formData.phone || !isValidPhone(formData.phone)) {
    errors.phone = "Please enter a valid Australian phone number";
  }

  if (!formData.linearMetres || formData.linearMetres < 1) {
    errors.linearMetres = "Please draw your building or enter linear metres";
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors,
  };
};
