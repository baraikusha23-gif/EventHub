function isValidTicketCount(ticketCount, availableSeats) {
  return (
    Number.isInteger(ticketCount) &&
    ticketCount >= 1 &&
    ticketCount <= availableSeats
  );
}

module.exports = { isValidTicketCount };