import { useState } from 'react';

export default function ContactForm() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  function update(e) {
    const { name, value } = e.target;
    setForm((old) => ({ ...old, [name]: value }));
  }

  function submit(e) {
    e.preventDefault();
    const next = {};

    if (!form.name.trim()) {
      next.name = 'Chưa nhập họ tên';
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      next.email = 'Email chưa hợp lệ (ví dụ: ten@gmail.com)';
    }

    setErrors(next);
    const ok = Object.keys(next).length === 0;
    setSent(ok);
    if (ok) {
      setForm({ name: '', email: '', message: '' });
    }
  }

  return (
    <form
      className="space-y-4 rounded-xl border border-paper-border bg-white p-5 transition-colors duration-300 dark:border-charcoal-border dark:bg-charcoal-surface"
      onSubmit={submit}
      noValidate
    >
      <div>
        <label
          htmlFor="name"
          className="mb-1.5 block text-xs font-medium text-ink-muted dark:text-ink-dark-muted"
        >
          Họ tên
        </label>
        <input
          id="name"
          name="name"
          value={form.name}
          onChange={update}
          placeholder="Nguyễn Văn A"
          className="w-full rounded-lg border border-paper-border bg-paper px-3 py-2 text-sm text-ink placeholder:text-ink-caption focus:border-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:border-charcoal-border dark:bg-charcoal dark:text-ink-dark dark:placeholder:text-ink-dark-caption dark:focus:border-brand-400"
        />
        {errors.name && (
          <p role="alert" className="mt-1 text-xs font-medium text-red-700 dark:text-red-300">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="email"
          className="mb-1.5 block text-xs font-medium text-ink-muted dark:text-ink-dark-muted"
        >
          Email
        </label>
        <input
          id="email"
          name="email"
          type="email"
          value={form.email}
          onChange={update}
          placeholder="ten@example.com"
          className="w-full rounded-lg border border-paper-border bg-paper px-3 py-2 text-sm text-ink placeholder:text-ink-caption focus:border-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:border-charcoal-border dark:bg-charcoal dark:text-ink-dark dark:placeholder:text-ink-dark-caption dark:focus:border-brand-400"
        />
        {errors.email && (
          <p role="alert" className="mt-1 text-xs font-medium text-red-700 dark:text-red-300">
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="message"
          className="mb-1.5 block text-xs font-medium text-ink-muted dark:text-ink-dark-muted"
        >
          Lời nhắn (tuỳ chọn)
        </label>
        <textarea
          id="message"
          name="message"
          rows={2}
          value={form.message}
          onChange={update}
          placeholder="Trao đổi về đồ án, mô phỏng hoặc lập trình web..."
          className="w-full rounded-lg border border-paper-border bg-paper px-3 py-2 text-sm text-ink placeholder:text-ink-caption focus:border-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:border-charcoal-border dark:bg-charcoal dark:text-ink-dark dark:placeholder:text-ink-dark-caption dark:focus:border-brand-400"
        />
      </div>

      <button
        type="submit"
        className="cursor-pointer rounded-lg bg-brand-700 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-brand-800 dark:bg-brand-400 dark:text-charcoal dark:hover:bg-brand-100"
      >
        Gửi tin nhắn
      </button>

      {sent && (
        <p
          role="status"
          className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-medium text-emerald-700 dark:border-emerald-800/50 dark:bg-emerald-950/30 dark:text-emerald-300"
        >
          Đã gửi. Cảm ơn bạn đã liên hệ!
        </p>
      )}
    </form>
  );
}