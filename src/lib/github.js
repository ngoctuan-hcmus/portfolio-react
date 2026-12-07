const API = 'https://api.github.com';
const TTL = 10 * 60 * 1000; // 10 phút

export async function getRepos(username) {
  const key = `repos:${username}`;

  try {
    const raw = localStorage.getItem(key);
    const saved = raw ? JSON.parse(raw) : null;
    if (saved && Date.now() - saved.time < TTL) {
      return saved.data;
    }
  } catch {
    // Bỏ qua nếu cache cũ bị hỏng JSON
  }

  const res = await fetch(`${API}/users/${username}/repos?sort=updated`);
  if (!res.ok) {
    throw new Error(`HTTP ${res.status}`);
  }

  const data = await res.json();
  try {
    localStorage.setItem(key, JSON.stringify({ time: Date.now(), data }));
  } catch {
    // Bỏ qua nếu trình duyệt chặn ghi localStorage
  }

  return data;
}