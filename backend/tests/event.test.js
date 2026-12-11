
const { isValidTicketCount } = require('../src/services/bookingService');

describe('Ticket Booking Validation', () => {
  test('should accept a ticket count greater than zero', () => {
    expect(isValidTicketCount(2, 5)).toBe(true);
  });

  test('should reject a ticket count of zero', () => {
    expect(isValidTicketCount(0, 5)).toBe(false);
  });

  test('should reject a ticket count greater than available seats', () => {
    expect(isValidTicketCount(6, 5)).toBe(false);
  });

  test('should reject a decimal ticket count', () => {
    expect(isValidTicketCount(1.5, 5)).toBe(false);
  });
});
