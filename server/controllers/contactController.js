import { sendContactEmails } from '../services/mailer.js';

export async function contact(req, res) {
  const { name, email, message } = req.body;

  if (!name || !email || !message) {
    return res.status(400).json({ message: 'All fields are required' });
  }

  await sendContactEmails({ name, email, message });
  return res.json({ ok: true, message: 'Message sent' });
}
