import type { NextApiRequest, NextApiResponse } from 'next';
import handler from '../pages/api/contact';
import { contact } from '../lib/contact';

const mockSend = jest.fn();
jest.mock('resend', () => ({
  Resend: jest.fn(() => ({ emails: { send: mockSend } })),
}));

const message = { name: 'Тест', email: 'reader@example.org', message: 'Когда можно записаться?' };

async function submit(body: unknown, method = 'POST') {
  const res = { status: jest.fn().mockReturnThis(), json: jest.fn(), setHeader: jest.fn() };
  await handler({ method, body } as NextApiRequest, res as unknown as NextApiResponse);
  return res;
}

beforeEach(() => {
  mockSend.mockReset();
});

it('sends plain text with a reply address and reports success', async () => {
  mockSend.mockResolvedValue({ data: { id: 'test' }, error: null });
  const res = await submit(message);
  expect(mockSend).toHaveBeenCalledWith(
    expect.objectContaining({
      replyTo: message.email,
      to: contact.email,
      text: expect.stringContaining(message.message),
    }),
  );
  expect(res.status).toHaveBeenCalledWith(200);
  expect(res.json).toHaveBeenCalledWith({ success: true });
});

it('does not report delivery when the provider rejects the email', async () => {
  mockSend.mockResolvedValue({ data: null, error: { message: 'Rejected' } });
  const res = await submit(message);
  expect(res.status).toHaveBeenCalledWith(502);
  expect(res.json).not.toHaveBeenCalledWith({ success: true });
});

it('returns an error when the provider is unavailable', async () => {
  mockSend.mockRejectedValue(new Error('Offline'));
  expect((await submit(message)).status).toHaveBeenCalledWith(500);
});

it('rejects invalid requests without contacting the provider', async () => {
  expect((await submit(message, 'GET')).status).toHaveBeenCalledWith(405);
  expect((await submit({ ...message, message: '  ' })).status).toHaveBeenCalledWith(400);
  expect((await submit({ ...message, email: 'invalid' })).status).toHaveBeenCalledWith(400);
  expect(mockSend).not.toHaveBeenCalled();
});
