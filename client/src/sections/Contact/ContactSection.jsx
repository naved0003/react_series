import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Button from '../../components/ui/Button';
import { submitContact } from '../../services/api';

function ContactSection() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);

  const onChange = (event) => {
    setForm((prev) => ({ ...prev, [event.target.name]: event.target.value }));
  };

  const onSubmit = async (event) => {
    event.preventDefault();
    setLoading(true);
    try {
      await submitContact(form);
      setSuccess(true);
      setForm({ name: '', email: '', message: '' });
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="section py-20">
      <h2 className="mb-10 text-3xl font-semibold md:text-4xl">Contact</h2>
      <form onSubmit={onSubmit} className="card grid gap-4 p-6">
        {['name', 'email'].map((field) => (
          <input
            key={field}
            name={field}
            type={field === 'email' ? 'email' : 'text'}
            placeholder={field[0].toUpperCase() + field.slice(1)}
            value={form[field]}
            onChange={onChange}
            required
            className="rounded-xl border border-border bg-bg p-3 outline-none transition focus:border-accentBlue"
          />
        ))}
        <textarea
          name="message"
          placeholder="Message"
          rows="5"
          value={form.message}
          onChange={onChange}
          required
          className="rounded-xl border border-border bg-bg p-3 outline-none transition focus:border-accentBlue"
        />
        <div className="flex items-center gap-4">
          <Button type="submit">{loading ? 'Sending...' : 'Send Message'}</Button>
          <AnimatePresence>
            {success && (
              <motion.p
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0 }}
                className="text-sm text-accentBlue"
              >
                Message sent successfully.
              </motion.p>
            )}
          </AnimatePresence>
        </div>
      </form>
    </section>
  );
}

export default ContactSection;
