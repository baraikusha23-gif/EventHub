
const eventService = require('../src/services/eventService');
const {
  createEvent,
  getAllEvents,
  getEventById,
  searchEvents,
  updateEvent,
  deleteEvent
} = require('../src/controllers/eventController');

jest.mock('../src/services/eventService');

describe('Event Controller', () => {
  let req;
  let res;

  beforeEach(() => {
    req = {
      body: {},
      params: {},
      query: {}
    };

    res = {
      status: jest.fn().mockReturnThis(),
      json: jest.fn()
    };
  });

  afterEach(() => {
    jest.clearAllMocks();
  });

  test('should create an event', async () => {
    const event = { name: 'Tech Conference' };
    req.body = event;
    eventService.createEvent.mockResolvedValue(event);

    await createEvent(req, res);

    expect(res.status).toHaveBeenCalledWith(201);
    expect(res.json).toHaveBeenCalledWith({
      message: 'Event created successfully',
      event
    });
  });

  test('should return all events', async () => {
    eventService.getAllEvents.mockResolvedValue([]);

    await getAllEvents(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({ events: [] });
  });

  test('should return an event by ID', async () => {
    req.params.id = '123';
    const event = { _id: '123', name: 'Tech Conference' };
    eventService.getEventById.mockResolvedValue(event);

    await getEventById(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({ event });
  });

  test('should return 404 when event is not found', async () => {
    req.params.id = '123';
    eventService.getEventById.mockResolvedValue(null);

    await getEventById(req, res);

    expect(res.status).toHaveBeenCalledWith(404);
  });

  test('should search events', async () => {
    req.query.q = 'Technology';
    eventService.searchEvents.mockResolvedValue([]);

    await searchEvents(req, res);

    expect(eventService.searchEvents).toHaveBeenCalledWith('Technology');
    expect(res.status).toHaveBeenCalledWith(200);
  });

  test('should update an event', async () => {
    req.params.id = '123';
    req.body = { name: 'Updated Event' };
    const event = { _id: '123', name: 'Updated Event' };
    eventService.updateEvent.mockResolvedValue(event);

    await updateEvent(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({
      message: 'Event updated successfully',
      event
    });
  });

  test('should delete an event', async () => {
    req.params.id = '123';
    eventService.deleteEvent.mockResolvedValue({ _id: '123' });

    await deleteEvent(req, res);

    expect(res.status).toHaveBeenCalledWith(200);
    expect(res.json).toHaveBeenCalledWith({
      message: 'Event deleted successfully'
    });
  });
});
