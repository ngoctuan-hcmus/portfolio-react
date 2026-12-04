import { useState } from 'react';
import { projects } from './data/projects.js';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import TagFilter from './components/TagFilter.jsx';
import ProjectList from './components/ProjectList.jsx';
import ContactForm from './components/ContactForm.jsx';
import './index.css';

const tags = [...new Set(projects.flatMap((p) => p.tags))];

export default function App() {
  const [activeTag, setActiveTag] = useState('all');
  const [query, setQuery] = useState('');

  const keyword = query.trim().toLowerCase();
  const shown = projects
    .filter((p) => activeTag === 'all' || p.tags.includes(activeTag))
    .filter(
      (p) =>
        p.title.toLowerCase().includes(keyword) ||
        p.description.toLowerCase().includes(keyword),
    );

  function resetFilters() {
    setActiveTag('all');
    setQuery('');
  }

  return (
    <div id="top" className="min-h-screen">
      <Header />

      <main className="mx-auto max-w-5xl space-y-12 px-4 py-8">
        <Hero />

        <section id="projects" className="space-y-4">
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                Dự án tiêu biểu
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Tìm theo tên, lọc theo tag và bấm <strong>Xem chi tiết</strong> để mở hộp thoại.
              </p>
            </div>
            <p className="self-start rounded-md border border-slate-200 bg-white px-2.5 py-1 text-xs font-semibold text-slate-600 sm:self-auto dark:border-slate-800 dark:bg-slate-900 dark:text-slate-300">
              Đang hiện {shown.length} / {projects.length} dự án
            </p>
          </div>

          <div className="flex flex-col items-stretch justify-between gap-3 md:flex-row md:items-center">
            <div className="max-w-sm flex-1">
              <label htmlFor="project-search" className="sr-only">
                Tìm kiếm dự án
              </label>
              <input
                id="project-search"
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Tìm theo tên dự án (vd: PCB, PLC, ECG...)"
                className="w-full rounded-lg border border-slate-300 bg-white px-3.5 py-2 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-500 focus:outline-none focus:ring-2 focus:ring-brand-500/30 dark:border-slate-700 dark:bg-slate-900 dark:text-slate-100 dark:placeholder:text-slate-500"
              />
            </div>

            <TagFilter
              tags={tags}
              activeTag={activeTag}
              onChange={setActiveTag}
            />
          </div>

          <ProjectList projects={shown} onReset={resetFilters} />
        </section>

        <section id="contact" className="rounded-2xl border border-slate-200 bg-white p-6 dark:border-slate-800 dark:bg-slate-900">
          <h2 className="mb-4 text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Liên hệ
          </h2>
          <ContactForm />
        </section>
      </main>
    </div>
  );
}