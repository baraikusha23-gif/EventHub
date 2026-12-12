
const Booking = require('../src/models/Booking');
const bookingService = require('../src/services/bookingService');

jest.mock('../src/models/Booking');

describe('My Bookings Service', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  test('should return all bookings of a user', async () => {
    const userId = 'user123';

    const mockBookings = [
      {
        _id: 'booking1',
        user: userId,
        ticketCount: 2,
        totalPrice: 1000,
        status: 'confirmed'
      },
      {
        _id: 'booking2',
        user: userId,
        ticketCount: 1,
        totalPrice: 500,
        status: 'confirmed'
      }
    ];

    const sortMock = jest.fn().mockResolvedValue(mockBookings);
    const populateMock = jest.fn().mockReturnValue({
      sort: sortMock
    });

    Booking.find.mockReturnValue({
      populate: populateMock
    });

    const result = await bookingService.getMyBookings(userId);

    expect(Booking.find).toHaveBeenCalledWith({
      user: userId
    });

    expect(populateMock).toHaveBeenCalledWith('event');
    expect(result).toEqual(mockBookings);
    expect(result).toHaveLength(2);
  });

  test('should return empty array if user has no bookings', async () => {
    const sortMock = jest.fn().mockResolvedValue([]);
    const populateMock = jest.fn().mockReturnValue({
      sort: sortMock
    });

    Booking.find.mockReturnValue({
      populate: populateMock
    });

    const result = await bookingService.getMyBookings('user123');

    expect(result).toEqual([]);
    expect(result).toHaveLength(0);
  });
});
 