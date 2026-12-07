import { useState } from 'react';
import { projects } from './data/projects.js';
import { series } from './data/measurements.js';
import Header from './components/Header.jsx';
import Hero from './components/Hero.jsx';
import TagFilter from './components/TagFilter.jsx';
import ProjectList from './components/ProjectList.jsx';
import LineChart from './components/LineChart.jsx';
import GitHubRepos from './components/GitHubRepos.jsx';
import Skills from './components/Skills.jsx';
import ContactForm from './components/ContactForm.jsx';
import Footer from './components/Footer.jsx';
import './index.css';

const groups = [...new Set(projects.map((p) => p.group))];

const skillGroups = [
  {
    group: 'Mô phỏng & Dữ liệu',
    items: 'Matlab & Mô phỏng truyền nhiệt · Python & Xử lý tín hiệu (ECG, FFT)',
  },
  {
    group: 'Phần cứng & Tự động hoá',
    items: 'C++ & Arduino (cảm biến LM35, LDR) · Lập trình PLC (Ladder) · PCB / CAD / SnapMagic',
  },
  {
    group: 'Web & Ngoại ngữ',
    items: 'React 19 · Next.js · Tailwind CSS v4 · Tiếng Anh (VSTEP)',
  },
];

export default function App() {
  const [activeTag, setActiveTag] = useState('all');
  const [query, setQuery] = useState('');

  const [seriesId, setSeriesId] = useState(series[0].id);
  const [count, setCount] = useState(series[0].points.length);
  const [selectedPoint, setSelectedPoint] = useState(8);

  const keyword = query.trim().toLowerCase();
  const shown = projects
    .filter((p) => activeTag === 'all' || p.group === activeTag)
    .filter(
      (p) =>
        p.title.toLowerCase().includes(keyword) ||
        p.description.toLowerCase().includes(keyword) ||
        p.tags.some((tag) => tag.toLowerCase().includes(keyword)),
    );

  const currentSeries = series.find((s) => s.id === seriesId) ?? series[0];
  const points = currentSeries.points.slice(0, count);
  const safeSelected = Math.min(selectedPoint, points.length - 1);
  const avg = (points.reduce((sum, v) => sum + v, 0) / points.length).toFixed(1);
  const maxVal = Math.max(...points);

  function resetFilters() {
    setActiveTag('all');
    setQuery('');
  }

  return (
    <div id="top" className="min-h-screen">
      <Header />

      <main className="mx-auto max-w-5xl px-5 py-12 sm:py-16">
        <Hero />

        <section
          id="projects"
          className="space-y-6 border-t border-paper-border py-14 transition-colors duration-300 dark:border-charcoal-border"
        >
          <div className="flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
            <div className="space-y-1">
              <p className="font-mono text-xs uppercase tracking-wider text-ink-caption dark:text-ink-dark-caption">
                01 / Dự án
              </p>
              <h2 className="text-2xl font-bold tracking-tight text-ink dark:text-ink-dark">
                Dự án tiêu biểu
              </h2>
              <p className="text-sm text-ink-muted dark:text-ink-dark-muted">
                Tìm theo tên hoặc lọc theo 5 nhóm chủ đề, bấm <strong>Xem chi tiết</strong> để mở hộp thoại.
              </p>
            </div>
            <p className="font-mono text-xs text-ink-caption dark:text-ink-dark-caption">
              Hiện {shown.length} / {projects.length} dự án
            </p>
          </div>

          <div className="space-y-3">
            <div className="relative w-full max-w-md">
              <label htmlFor="project-search" className="sr-only">
                Tìm kiếm dự án
              </label>
              <svg
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-ink-caption dark:text-ink-dark-caption"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                id="project-search"
                type="text"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Tìm theo tên hoặc từ khoá (vd: PCB, PLC, ECG...)"
                className="w-full rounded-lg border border-paper-border bg-white py-2.5 pr-9 pl-10 text-sm text-ink placeholder:text-ink-caption focus:border-brand-700 focus:outline-none focus:ring-2 focus:ring-brand-500/20 dark:border-charcoal-border dark:bg-charcoal-surface dark:text-ink-dark dark:placeholder:text-ink-dark-caption dark:focus:border-brand-400"
              />
              {query.length > 0 && (
                <button
                  type="button"
                  aria-label="Xoá từ khoá tìm kiếm"
                  onClick={() => setQuery('')}
                  className="absolute top-1/2 right-2.5 flex h-6 w-6 -translate-y-1/2 cursor-pointer items-center justify-center rounded-md text-sm font-medium text-ink-muted hover:bg-paper-subtle dark:text-ink-dark-muted dark:hover:bg-charcoal-subtle"
                >
                  ×
                </button>
              )}
            </div>

            <TagFilter
              tags={groups}
              activeTag={activeTag}
              onChange={setActiveTag}
            />
          </div>

          <ProjectList projects={shown} onReset={resetFilters} />
        </section>

        <section
          id="lab"
          className="space-y-6 border-t border-paper-border py-14 transition-colors duration-300 dark:border-charcoal-border"
        >
          <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
            <div className="space-y-1">
              <p className="font-mono text-xs uppercase tracking-wider text-ink-caption dark:text-ink-dark-caption">
                02 / Phòng thí nghiệm
              </p>
              <h2 className="text-2xl font-bold tracking-tight text-ink dark:text-ink-dark">
                Số liệu đo cảm biến SVG
              </h2>
              <p className="text-sm text-ink-muted dark:text-ink-dark-muted">
                Dữ liệu từ dự án Trạm quan trắc môi trường. Kéo thanh trượt hoặc chọn từng điểm đo trên đồ thị.
              </p>
            </div>

            <div className="flex flex-wrap gap-2" role="group" aria-label="Chọn chuỗi đo cảm biến">
              {series.map((item) => {
                const isActive = item.id === currentSeries.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSeriesId(item.id)}
                    className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-medium transition-colors ${
                      isActive
                        ? 'border-transparent bg-brand-700 text-white dark:bg-brand-400 dark:text-charcoal'
                        : 'border-paper-border bg-white text-ink hover:border-paper-border-hover dark:border-charcoal-border dark:bg-charcoal-surface dark:text-ink-dark dark:hover:border-charcoal-border-hover'
                    }`}
                  >
                    {item.label} ({item.unit})
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid items-start gap-5 lg:grid-cols-[1fr_250px]">
            <div className="overflow-hidden rounded-xl border border-paper-border bg-white p-4 transition-colors duration-300 dark:border-charcoal-border dark:bg-charcoal-surface">
              <LineChart
                points={points}
                unit={currentSeries.unit}
                selected={safeSelected}
                onSelect={setSelectedPoint}
              />
            </div>

            <div className="space-y-3">
              <div className="space-y-2.5 rounded-xl border border-paper-border bg-white p-4 transition-colors duration-300 dark:border-charcoal-border dark:bg-charcoal-surface">
                <div className="flex items-center justify-between text-xs font-medium">
                  <label htmlFor="point-range" className="text-ink-muted dark:text-ink-dark-muted">
                    Số mẫu hiển thị
                  </label>
                  <span className="font-mono font-semibold tabular-nums text-brand-700 dark:text-brand-400">
                    {points.length} điểm
                  </span>
                </div>
                <input
                  id="point-range"
                  type="range"
                  min="3"
                  max={currentSeries.points.length}
                  value={count}
                  onChange={(e) => setCount(Number(e.target.value))}
                  className="w-full cursor-pointer accent-brand-700 dark:accent-brand-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div className="rounded-xl border border-paper-border bg-white p-3.5 transition-colors duration-300 dark:border-charcoal-border dark:bg-charcoal-surface">
                  <span className="block text-ink-caption dark:text-ink-dark-caption">Trung bình</span>
                  <strong className="mt-1 block font-mono text-base font-bold tabular-nums text-ink dark:text-ink-dark">
                    {avg} {currentSeries.unit}
                  </strong>
                </div>
                <div className="rounded-xl border border-paper-border bg-white p-3.5 transition-colors duration-300 dark:border-charcoal-border dark:bg-charcoal-surface">
                  <span className="block text-ink-caption dark:text-ink-dark-caption">Cực đại</span>
                  <strong className="mt-1 block font-mono text-base font-bold tabular-nums text-ink dark:text-ink-dark">
                    {maxVal} {currentSeries.unit}
                  </strong>
                </div>
                <div className="col-span-2 rounded-xl border border-paper-border bg-brand-50 p-3.5 transition-colors duration-300 dark:border-charcoal-border dark:bg-brand-400/12">
                  <span className="block text-brand-700 dark:text-brand-400">
                    Điểm đang chọn
                  </span>
                  <strong className="mt-1 block font-mono text-base font-bold tabular-nums text-ink dark:text-ink-dark">
                    Mẫu #{safeSelected + 1}: {points[safeSelected]} {currentSeries.unit}
                  </strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section
          id="repos"
          className="space-y-6 border-t border-paper-border py-14 transition-colors duration-300 dark:border-charcoal-border"
        >
          <div className="space-y-1">
            <p className="font-mono text-xs uppercase tracking-wider text-ink-caption dark:text-ink-dark-caption">
              03 / Mã nguồn
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-ink dark:text-ink-dark">
              Repo GitHub · <code className="font-mono text-lg font-medium">useRepos</code>
            </h2>
            <p className="text-sm text-ink-muted dark:text-ink-dark-muted">
              Lấy trực tiếp từ GitHub API qua custom hook <code className="font-mono">useRepos</code> (cache 10 phút).
            </p>
          </div>
          <GitHubRepos username="ngoctuan-hcmus" />
        </section>

        <div className="grid items-start gap-10 border-t border-paper-border py-14 md:grid-cols-2 dark:border-charcoal-border">
          <Skills skills={skillGroups} />

          <section id="contact" className="space-y-5">
            <div className="space-y-1">
              <p className="font-mono text-xs uppercase tracking-wider text-ink-caption dark:text-ink-dark-caption">
                05 / Trao đổi
              </p>
              <h2 className="text-2xl font-bold tracking-tight text-ink dark:text-ink-dark">
                Liên hệ
              </h2>
            </div>
            <ContactForm />
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}