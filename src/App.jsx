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

const tags = [...new Set(projects.flatMap((p) => p.tags))];

const skills = [
  'Python & Xử lý tín hiệu',
  'C++ & Arduino',
  'Lập trình PLC',
  'PCB / CAD / SnapMagic',
  'Matlab & Mô phỏng',
  'React · Next.js · Tailwind',
  'Tiếng Anh (VSTEP)',
];

export default function App() {
  const [activeTag, setActiveTag] = useState('all');
  const [query, setQuery] = useState('');

  const [seriesId, setSeriesId] = useState(series[0].id);
  const [count, setCount] = useState(series[0].points.length);
  const [selectedPoint, setSelectedPoint] = useState(8);

  const keyword = query.trim().toLowerCase();
  const shown = projects
    .filter((p) => activeTag === 'all' || p.tags.includes(activeTag))
    .filter(
      (p) =>
        p.title.toLowerCase().includes(keyword) ||
        p.description.toLowerCase().includes(keyword),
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

        <section
          id="lab"
          className="space-y-5 rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6 dark:border-slate-800 dark:bg-slate-900"
        >
          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
                Phòng thí nghiệm · Số liệu đo SVG
              </h2>
              <p className="text-sm text-slate-600 dark:text-slate-400">
                Dữ liệu từ dự án Trạm quan trắc môi trường. Kéo thanh trượt hoặc bấm vào từng điểm trên đồ thị.
              </p>
            </div>

            <div className="flex gap-1.5" role="group" aria-label="Chọn chuỗi đo cảm biến">
              {series.map((item) => {
                const isActive = item.id === currentSeries.id;
                return (
                  <button
                    key={item.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setSeriesId(item.id)}
                    className={`cursor-pointer rounded-lg border px-3 py-1.5 text-xs font-semibold transition active:translate-y-0.5 ${
                      isActive
                        ? 'border-transparent bg-brand-700 text-white shadow-[0_2px_0_0_#7c2d12] dark:bg-orange-500 dark:text-slate-950'
                        : 'border-slate-300 bg-white text-slate-800 shadow-[0_2px_0_0_#cbd5e1] hover:bg-slate-50 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-200'
                    }`}
                  >
                    {item.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid items-start gap-5 lg:grid-cols-[1fr_240px]">
            <div className="overflow-hidden rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950">
              <LineChart
                points={points}
                unit={currentSeries.unit}
                selected={safeSelected}
                onSelect={setSelectedPoint}
              />
            </div>

            <div className="space-y-3">
              <div className="space-y-2 rounded-xl border border-slate-200 bg-slate-50 p-3.5 dark:border-slate-800 dark:bg-slate-950">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <label htmlFor="point-range" className="text-slate-700 dark:text-slate-300">
                    Số mẫu hiển thị
                  </label>
                  <span className="text-brand-700 dark:text-orange-300">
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
                  className="w-full cursor-pointer accent-brand-700 dark:accent-orange-400"
                />
              </div>

              <div className="grid grid-cols-2 gap-2.5 text-xs">
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950">
                  <span className="block text-slate-600 dark:text-slate-400">Trung bình</span>
                  <strong className="text-base font-bold text-slate-900 dark:text-slate-100">
                    {avg} {currentSeries.unit}
                  </strong>
                </div>
                <div className="rounded-xl border border-slate-200 bg-slate-50 p-3 dark:border-slate-800 dark:bg-slate-950">
                  <span className="block text-slate-600 dark:text-slate-400">Cực đại</span>
                  <strong className="text-base font-bold text-slate-900 dark:text-slate-100">
                    {maxVal} {currentSeries.unit}
                  </strong>
                </div>
                <div className="col-span-2 rounded-xl border border-brand-100 bg-brand-50 p-3 dark:border-orange-800/50 dark:bg-orange-950/60">
                  <span className="block text-brand-700 dark:text-orange-300">
                    Điểm đang chọn
                  </span>
                  <strong className="text-base font-bold text-slate-900 dark:text-slate-100">
                    Mẫu #{safeSelected + 1}: {points[safeSelected]} {currentSeries.unit}
                  </strong>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section id="repos" className="space-y-4">
          <div>
            <h2 className="text-2xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Repo GitHub
            </h2>
            <p className="text-sm text-slate-600 dark:text-slate-400">
              Lấy trực tiếp từ GitHub API qua custom hook <code>useRepos</code> (cache 10 phút).
            </p>
          </div>
          <GitHubRepos username="ngoctuan-hcmus" />
        </section>

        <div className="grid items-start gap-6 md:grid-cols-2">
          <Skills skills={skills} />

          <section
            id="contact"
            className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm dark:border-slate-800 dark:bg-slate-900"
          >
            <h2 className="mb-4 text-xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
              Liên hệ
            </h2>
            <ContactForm />
          </section>
        </div>
      </main>

      <Footer />
    </div>
  );
}