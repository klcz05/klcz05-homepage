import './style.css';
import { VideoPlayer } from './player';
import { categories, profile, works, type Work } from './works';

const $ = <T extends HTMLElement = HTMLElement>(sel: string) => document.querySelector(sel) as T;
const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' })[c]!);

// ---------- 基本信息 ----------
$('#hero-title').innerHTML = `你好，我是 ${esc(profile.name)}`;
$('#intro').textContent = profile.intro;
$('#links').innerHTML = profile.links
  .map((l) => `<a class="btn ghost" href="${esc(l.href)}" target="_blank" rel="noopener">${esc(l.label)}</a>`)
  .join('');
$('#footer').textContent = `© ${new Date().getFullYear()} ${profile.name}`;

// ---------- 作品网格 + 标签筛选 ----------
const grid = $('#grid');
const filters = $('#filters');
const tags = ['全部', ...categories];

function card(w: Work): string {
  // 没有封面时用视频第一帧（#t=0.1 让浏览器渲染该帧）
  // B 站封面有防盗链，不带 referrer 才能加载
  const thumb = w.poster
    ? `<img src="${esc(w.poster)}" alt="" loading="lazy" referrerpolicy="no-referrer" />`
    : `<video src="${esc(w.src ?? '')}#t=0.1" preload="metadata" muted playsinline></video>`;
  return `
    <button class="card glass" data-id="${esc(w.id)}" aria-label="播放 ${esc(w.title)}">
      <div class="thumb">${thumb}<span class="play-badge"><svg viewBox="0 0 24 24"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg></span></div>
      <div class="card-body">
        <div class="card-meta">${w.year ? `<span>${esc(w.year)}</span>` : ''}${w.tags.map((t) => `<span class="tag">${esc(t)}</span>`).join('')}</div>
        <h3>${esc(w.title)}</h3>
        ${w.description ? `<p>${esc(w.description)}</p>` : ''}
      </div>
    </button>`;
}

function render(tag: string) {
  const list = tag === '全部' ? works : works.filter((w) => w.tags.includes(tag));
  grid.innerHTML = list.length ? list.map(card).join('') : '<p class="empty">暂无作品</p>';
  filters.querySelectorAll('button').forEach((b) => b.classList.toggle('on', b.dataset.tag === tag));
}

filters.innerHTML = tags.map((t) => `<button data-tag="${esc(t)}">${esc(t)}</button>`).join('');
filters.addEventListener('click', (e) => {
  const tag = (e.target as HTMLElement).closest<HTMLElement>('button')?.dataset.tag;
  if (tag) render(tag);
});
render('全部');

// ---------- 弹窗播放器 ----------
const modal = $('#modal');
const mount = $('#player-mount');
const player = new VideoPlayer(mount);
// B 站嵌入播放器：外面包一层自己的封面 + 加载动画，加载完成后淡出
const biliBox = document.createElement('div');
biliBox.className = 'bili-box';
biliBox.hidden = true;
biliBox.innerHTML = `
  <iframe class="bili-frame" allow="autoplay; fullscreen; picture-in-picture" allowfullscreen referrerpolicy="no-referrer"></iframe>
  <div class="bili-cover"><img alt="" referrerpolicy="no-referrer" /><span class="bili-spin"></span></div>`;
mount.appendChild(biliBox);
const bili = biliBox.querySelector('iframe')!;
const biliCover = biliBox.querySelector<HTMLImageElement>('.bili-cover img')!;
bili.addEventListener('load', () => {
  if (bili.getAttribute('src')) biliBox.classList.add('ready');
});
const biliLink = $<HTMLAnchorElement>('#modal-bili');
let lastFocus: HTMLElement | null = null;

function open(w: Work) {
  lastFocus = document.activeElement as HTMLElement;
  $('#modal-title').textContent = w.title;
  $('#modal-desc').textContent = w.description ?? '';
  modal.hidden = false;
  document.body.style.overflow = 'hidden';
  requestAnimationFrame(() => modal.classList.add('show'));
  if (w.bvid) {
    // B 站官方播放器（未登录时一般为 480P），想看高清点按钮跳转
    player.root.hidden = true;
    biliBox.hidden = false;
    biliBox.classList.remove('ready');
    biliCover.src = w.poster ?? '';
    bili.src = `https://player.bilibili.com/player.html?bvid=${encodeURIComponent(w.bvid)}&autoplay=1&danmaku=0`;
    biliLink.href = `https://www.bilibili.com/video/${encodeURIComponent(w.bvid)}`;
    biliLink.hidden = false;
  } else {
    player.root.hidden = false;
    biliBox.hidden = true;
    biliLink.hidden = true;
    player.load(w.src ?? '', w.poster);
  }
  history.replaceState(null, '', `#work=${encodeURIComponent(w.id)}`);
}

function close() {
  if (modal.hidden) return;
  player.stop();
  bili.removeAttribute('src');
  biliBox.classList.remove('ready');
  modal.classList.remove('show');
  document.body.style.overflow = '';
  history.replaceState(null, '', location.pathname + location.search);
  setTimeout(() => (modal.hidden = true), 250);
  lastFocus?.focus({ preventScroll: true });
}

grid.addEventListener('click', (e) => {
  const id = (e.target as HTMLElement).closest<HTMLElement>('.card')?.dataset.id;
  const w = works.find((x) => x.id === id);
  if (w) open(w);
});
modal.addEventListener('click', (e) => {
  if ((e.target as HTMLElement).closest('[data-close]')) close();
});
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape' && !document.fullscreenElement) close();
});

// 支持分享链接直接打开某个作品：  .../#work=flower
const shared = decodeURIComponent(location.hash.match(/^#work=(.+)$/)?.[1] ?? '');
const sharedWork = works.find((w) => w.id === shared);
if (sharedWork) open(sharedWork);
