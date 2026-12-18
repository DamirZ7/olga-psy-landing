import type { NextApiRequest, NextApiResponse } from 'next';
import { Resend } from 'resend';
import { z } from 'zod';
import { contact } from '../../lib/contact';

const submission = z.object({
  name: z.string().trim().min(1),
  email: z.string().trim().email(),
  phone: z.string().trim().optional(),
  message: z.string().trim().min(1),
});

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', 'POST');
    return res.status(405).json({ error: 'Method not allowed' });
  }
  const parsed = submission.safeParse(req.body);
  if (!parsed.success)
    return res.status(400).json({ error: 'Проверьте имя, адрес почты и сообщение.' });
  const { name, email, phone, message } = parsed.data;
  try {
    const resend = new Resend(process.env.RESEND_API_KEY);
    const result = await resend.emails.send({
      from: 'Contact Form <onboarding@resend.dev>',
      to: contact.email,
      subject: 'Новое сообщение с сайта',
      replyTo: email,
      text: [`Имя: ${name}`, `Email: ${email}`, `Телефон: ${phone || '-'}`, '', message].join('\n'),
    });
    if (result.error) return res.status(502).json({ error: 'Ошибка отправки письма' });
    return res.status(200).json({ success: true });
  } catch {
    return res.status(500).json({ error: 'Ошибка отправки письма' });
  }
}
