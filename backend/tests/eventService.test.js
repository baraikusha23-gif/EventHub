
const mongoose = require('mongoose');
const Event = require('../src/models/Event');
const {
  createEvent,
  getAllEvents,
  getEventById,
  searchEvents,
  updateEvent,
  deleteEvent
} = require('../src/services/eventService');

jest.mock('../src/models/Event');

describe('Event Service', () => {
  afterEach(() => {
    jest.clearAllMocks();
  });

  test('should create a new event', async () => {
    const eventData = { name: 'Tech Conference' };
    const savedEvent = { _id: '123', ...eventData };

    Event.mockImplementation(() => ({
      save: jest.fn().mockResolvedValue(savedEvent)
    }));

    const result = await createEvent(eventData);

    expect(result).toEqual(savedEvent);
  });

  test('should return all events', async () => {
    Event.find.mockReturnValue({
      sort: jest.fn().mockResolvedValue([])
    });

    const result = await getAllEvents();

    expect(result).toEqual([]);
  });

  test('should return an event by ID', async () => {
    Event.findById.mockResolvedValue({ _id: '123', name: 'Tech Conference' });

    const result = await getEventById('123');

    expect(result.name).toBe('Tech Conference');
  });

  test('should search events by name, category or venue', async () => {
    Event.find.mockReturnValue({
      sort: jest.fn().mockResolvedValue([])
    });

    const result = await searchEvents('Technology');

    expect(result).toEqual([]);
    expect(Event.find).toHaveBeenCalled();
  });

  test('should update an event', async () => {
    const updatedEvent = { _id: '123', name: 'Updated Event' };
    Event.findByIdAndUpdate.mockResolvedValue(updatedEvent);

    const result = await updateEvent('123', { name: 'Updated Event' });

    expect(result).toEqual(updatedEvent);
  });

  test('should delete an event', async () => {
    Event.findByIdAndDelete.mockResolvedValue({ _id: '123' });

    const result = await deleteEvent('123');

    expect(result).toEqual({ _id: '123' });
  });
});
