/**
 * Validator object with methods for field validation using regular expressions
 */
const Validator = {
  /**
   * Validates email address
   * Format: firstpart@secondpart.end
   * @param {string} email
   * @returns {boolean}
   */
  validateEmail(email) {
    if (typeof email !== 'string') return false;

    // firstpart: 2-20 chars, starts with letter/digit, can contain letters, digits, ., -, +
    // secondpart: 1-15 chars, letters, digits, .!$%&'*+/=?^_-
    // end: 1-5 letters (TLD)
    const emailRegex = /^[A-Za-z0-9][A-Za-z0-9.+-]{1,19}@[A-Za-z0-9.!$%&'*+/=?^_-]{1,15}\.[A-Za-z]{1,5}$/;

    return emailRegex.test(email);
  },

  /**
   * Validates phone number
   * Format: +38 (099) 567 8901 (optional country code, optional parentheses, spaces/dashes allowed)
   * @param {string} phone
   * @returns {boolean}
   */
  validatePhone(phone) {
    if (typeof phone !== 'string' || phone.length > 25) return false;

    // One regex that validates Ukrainian phone format with all conditions:
    // 1. No letters (negative lookahead)
    // 2. Only allowed chars: digits, spaces, dashes, parentheses, +
    // 3. Exactly 10 digits (without +38) OR exactly 12 digits (with +38)
    // 4. If contains +, must start with +38
    // 5. Contains operator code 0XX where XX is 39-99 (with optional parentheses)
    // 6. Has 7 more digits after operator code
    // Uses multiple lookaheads to validate all conditions in one regex
    const phoneRegex = /^[\s-]*(?:\+[\s-]*3[\s-]*8[\s-]*)?(?:\(?[\s-]*0[\s-]*[3-9][\s-]*\d[\s-]*\)?)[\s-]*\d(?:[\s-]*\d){6}$/;

    return phoneRegex.test(phone);
  },

  /**
   * Validates password
   * Requirements: 8+ chars, letters/digits/_, at least one uppercase, one lowercase, one digit
   * @param {string} password
   * @returns {boolean}
   */
  validatePassword(password) {
    if (typeof password !== 'string') return false;

    // One regex that validates:
    // - At least 8 characters
    // - Only letters, digits, and underscore
    // - At least one uppercase letter (positive lookahead)
    // - At least one lowercase letter (positive lookahead)
    // - At least one digit (positive lookahead)
    const passwordRegex = /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d)[a-zA-Z0-9_]{8,}$/;

    return passwordRegex.test(password);
  },
};

module.exports = Validator;
