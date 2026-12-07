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
    <form className="space-y-3" onSubmit={submit} noValidate>
      <div>
        <label
          htmlFor="name"
          className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300"
        >
          Họ tên
        </label>
        <input
          id="name"
          name="name"
          value={form.name}
          onChange={update}
          placeholder="Nguyễn Văn A"
          className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/30 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
        />
        {errors.name && (
          <p role="alert" className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
            {errors.name}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="email"
          className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300"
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
          className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/30 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
        />
        {errors.email && (
          <p role="alert" className="mt-1 text-xs font-medium text-red-600 dark:text-red-400">
            {errors.email}
          </p>
        )}
      </div>

      <div>
        <label
          htmlFor="message"
          className="mb-1 block text-xs font-semibold text-slate-700 dark:text-slate-300"
        >
          Lời nhắn (tuỳ chọn)
        </label>
        <textarea
          id="message"
          name="message"
          rows={2}
          value={form.message}
          onChange={update}
          placeholder="Trao đổi về dự án hoặc học tập..."
          className="w-full rounded-lg border border-slate-300 bg-slate-50 px-3 py-2 text-sm text-slate-900 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/30 dark:border-slate-700 dark:bg-slate-950 dark:text-slate-100"
        />
      </div>

      <button
        type="submit"
        className="cursor-pointer rounded-lg bg-brand-700 px-4 py-2 text-sm font-semibold text-white shadow-[0_2px_0_0_#7c2d12] transition hover:brightness-110 active:translate-y-0.5 active:shadow-none dark:bg-orange-500 dark:text-slate-950 dark:shadow-[0_2px_0_0_#9a3412]"
      >
        Gửi tin nhắn
      </button>

      {sent && (
        <p
          role="status"
          className="rounded-lg border border-emerald-200 bg-emerald-50 px-3 py-2 text-xs font-semibold text-emerald-700 dark:border-emerald-800/50 dark:bg-emerald-950/40 dark:text-emerald-300"
        >
          Đã gửi. Cảm ơn bạn!
        </p>
      )}
    </form>
  );
}