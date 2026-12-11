const icon = {
  play: '<svg viewBox="0 0 24 24"><path d="M8 5.5v13a1 1 0 0 0 1.5.86l10.5-6.5a1 1 0 0 0 0-1.72L9.5 4.64A1 1 0 0 0 8 5.5z"/></svg>',
  pause: '<svg viewBox="0 0 24 24"><rect x="6" y="5" width="4" height="14" rx="1.2"/><rect x="14" y="5" width="4" height="14" rx="1.2"/></svg>',
  vol: '<svg viewBox="0 0 24 24"><path d="M4 9.5v5a1 1 0 0 0 1 1h3l4.4 3.7a.8.8 0 0 0 1.3-.6V5.4a.8.8 0 0 0-1.3-.6L8 8.5H5a1 1 0 0 0-1 1z"/><path d="M16.5 8.5a5 5 0 0 1 0 7M19 6a8.5 8.5 0 0 1 0 12" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  mute: '<svg viewBox="0 0 24 24"><path d="M4 9.5v5a1 1 0 0 0 1 1h3l4.4 3.7a.8.8 0 0 0 1.3-.6V5.4a.8.8 0 0 0-1.3-.6L8 8.5H5a1 1 0 0 0-1 1z"/><path d="M17 9.5l5 5m0-5l-5 5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>',
  pip: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><rect x="3" y="5" width="18" height="14" rx="2.5"/><rect x="12" y="11.5" width="6.5" height="5" rx="1" fill="currentColor" stroke="none"/></svg>',
  webFull: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="2.5" y="7" width="19" height="10" rx="2"/><path d="M2.5 4h19M2.5 20h19"/></svg>',
  exitWebFull: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><rect x="5.5" y="8" width="13" height="8" rx="1.5"/><path d="M2.5 4h19M2.5 20h19"/></svg>',
  full: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M4 9V5.5A1.5 1.5 0 0 1 5.5 4H9M15 4h3.5A1.5 1.5 0 0 1 20 5.5V9M20 15v3.5a1.5 1.5 0 0 1-1.5 1.5H15M9 20H5.5A1.5 1.5 0 0 1 4 18.5V15"/></svg>',
  exitFull: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"><path d="M9 4v3.5A1.5 1.5 0 0 1 7.5 9H4M20 9h-3.5A1.5 1.5 0 0 1 15 7.5V4M15 20v-3.5a1.5 1.5 0 0 1 1.5-1.5H20M4 15h3.5A1.5 1.5 0 0 1 9 16.5V20"/></svg>',
};

const RATES = [0.5, 0.75, 1, 1.25, 1.5, 2];

function fmt(t: number): string {
  if (!Number.isFinite(t)) return '0:00';
  const s = Math.floor(t % 60).toString().padStart(2, '0');
  const m = Math.floor((t / 60) % 60);
  const h = Math.floor(t / 3600);
  return h ? `${h}:${m.toString().padStart(2, '0')}:${s}` : `${m}:${s}`;
}

export class VideoPlayer {
  readonly root: HTMLDivElement;
  private video: HTMLVideoElement;
  private hideTimer = 0;
  private abort = new AbortController();

  constructor(mount: HTMLElement) {
    this.root = document.createElement('div');
    this.root.className = 'vp';
    this.root.tabIndex = 0;
    this.root.innerHTML = `
      <video playsinline preload="metadata"></video>
      <div class="vp-center" aria-hidden="true">${icon.play}</div>
      <div class="vp-spinner" aria-hidden="true"></div>
      <div class="vp-error" hidden>视频加载失败</div>
      <div class="vp-bar">
        <div class="vp-progress" role="slider" aria-label="进度" tabindex="-1">
          <div class="vp-buffered"></div>
          <div class="vp-played"><span class="vp-thumb"></span></div>
          <div class="vp-tip"></div>
        </div>
        <div class="vp-row">
          <button class="vp-btn" data-act="play" aria-label="播放">${icon.play}</button>
          <div class="vp-vol">
            <button class="vp-btn" data-act="mute" aria-label="静音">${icon.vol}</button>
            <input class="vp-range" type="range" min="0" max="1" step="0.01" value="1" aria-label="音量" />
          </div>
          <span class="vp-time">0:00 / 0:00</span>
          <span class="vp-spacer"></span>
          <div class="vp-rate-wrap">
            <button class="vp-btn vp-rate" data-act="rate" aria-label="倍速" aria-haspopup="menu" aria-expanded="false">1×</button>
            <div class="vp-menu" role="menu">
              ${[...RATES].reverse().map((r) => `<button role="menuitemradio" data-rate="${r}">${r}×</button>`).join('')}
            </div>
          </div>
          <button class="vp-btn" data-act="pip" aria-label="画中画">${icon.pip}</button>
          <button class="vp-btn" data-act="webfull" aria-label="网页全屏" title="网页全屏">${icon.webFull}</button>
          <button class="vp-btn" data-act="full" aria-label="全屏">${icon.full}</button>
        </div>
      </div>`;
    mount.appendChild(this.root);
    this.video = this.root.querySelector('video')!;
    if (!document.pictureInPictureEnabled) this.$('[data-act="pip"]').remove();
    this.bind();
  }

  private $<T extends HTMLElement = HTMLElement>(sel: string): T {
    return this.root.querySelector(sel) as T;
  }

  load(src: string, poster?: string) {
    this.$('.vp-error').hidden = true;
    this.video.poster = poster ?? '';
    this.video.src = src;
    this.video.playbackRate = 1;
    this.video.play().catch(() => {});
    this.root.focus({ preventScroll: true });
  }

  stop() {
    this.video.pause();
    this.setWebFull(false);
    this.video.removeAttribute('src');
    this.video.load();
    if (document.fullscreenElement === this.root) document.exitFullscreen();
  }

  destroy() {
    this.stop();
    this.abort.abort();
    this.root.remove();
  }

  private toggle() {
    if (this.video.paused || this.video.ended) this.video.play().catch(() => {});
    else this.video.pause();
  }

  /** 网页全屏：铺满浏览器窗口，不进入系统全屏 */
  private setWebFull(on: boolean) {
    this.root.classList.toggle('vp-webfull', on);
    document.documentElement.classList.toggle('vp-webfull-on', on);
    const btn = this.$('[data-act="webfull"]');
    btn.innerHTML = on ? icon.exitWebFull : icon.webFull;
    btn.setAttribute('aria-label', on ? '退出网页全屏' : '网页全屏');
    btn.title = btn.getAttribute('aria-label')!;
  }

  private setMenu(open: boolean) {
    this.root.classList.toggle('vp-menu-open', open);
    this.$('.vp-rate').setAttribute('aria-expanded', String(open));
    if (open) this.showControls();
  }

  private showControls() {
    this.root.classList.add('vp-active');
    clearTimeout(this.hideTimer);
    if (!this.video.paused) {
      this.hideTimer = window.setTimeout(() => {
        if (!this.root.classList.contains('vp-menu-open')) this.root.classList.remove('vp-active');
      }, 2500);
    }
  }

  private bind() {
    const v = this.video;
    const opt = { signal: this.abort.signal };
    const playBtn = this.$('[data-act="play"]');
    const muteBtn = this.$('[data-act="mute"]');
    const fullBtn = this.$('[data-act="full"]');
    const range = this.$<HTMLInputElement>('.vp-range');
    const progress = this.$('.vp-progress');
    const played = this.$('.vp-played');
    const buffered = this.$('.vp-buffered');
    const tip = this.$('.vp-tip');
    const time = this.$('.vp-time');

    const syncPlay = () => {
      const paused = v.paused || v.ended;
      playBtn.innerHTML = paused ? icon.play : icon.pause;
      playBtn.setAttribute('aria-label', paused ? '播放' : '暂停');
      this.root.classList.toggle('vp-paused', paused);
      this.showControls();
    };
    const syncTime = () => {
      const p = v.duration ? (v.currentTime / v.duration) * 100 : 0;
      played.style.width = `${p}%`;
      time.textContent = `${fmt(v.currentTime)} / ${fmt(v.duration)}`;
    };
    const syncBuffer = () => {
      if (!v.duration || !v.buffered.length) return (buffered.style.width = '0');
      buffered.style.width = `${(v.buffered.end(v.buffered.length - 1) / v.duration) * 100}%`;
    };
    const syncVol = () => {
      const muted = v.muted || v.volume === 0;
      muteBtn.innerHTML = muted ? icon.mute : icon.vol;
      range.value = muted ? '0' : String(v.volume);
      range.style.setProperty('--p', `${Number(range.value) * 100}%`);
    };

    v.addEventListener('play', syncPlay);
    v.addEventListener('pause', syncPlay);
    v.addEventListener('ended', syncPlay);
    v.addEventListener('timeupdate', syncTime);
    v.addEventListener('loadedmetadata', syncTime);
    v.addEventListener('progress', syncBuffer);
    v.addEventListener('volumechange', syncVol);
    v.addEventListener('waiting', () => this.root.classList.add('vp-loading'));
    ['playing', 'canplay', 'pause'].forEach((e) =>
      v.addEventListener(e, () => this.root.classList.remove('vp-loading')),
    );
    v.addEventListener('error', () => {
      if (v.getAttribute('src')) this.$('.vp-error').hidden = false;
    });
    v.addEventListener('click', () => this.toggle());
    v.addEventListener('dblclick', () => this.toggleFull());
    this.$('.vp-center').addEventListener('click', () => this.toggle());

    const rateBtn = this.$('.vp-rate');
    const syncRate = () => {
      rateBtn.textContent = `${v.playbackRate}×`;
      this.root.querySelectorAll<HTMLElement>('[data-rate]').forEach((b) =>
        b.setAttribute('aria-checked', String(Number(b.dataset.rate) === v.playbackRate)),
      );
    };
    v.addEventListener('ratechange', syncRate);
    syncRate();
    this.$('.vp-menu').addEventListener('click', (e) => {
      const r = (e.target as HTMLElement).closest<HTMLElement>('[data-rate]')?.dataset.rate;
      if (r) v.playbackRate = Number(r);
      this.setMenu(false);
    });
    // 点菜单以外的地方收起
    document.addEventListener(
      'pointerdown',
      (e) => {
        if (!(e.target as HTMLElement).closest('.vp-rate-wrap')) this.setMenu(false);
      },
      opt,
    );

    this.root.addEventListener('click', (e) => {
      const act = (e.target as HTMLElement).closest<HTMLElement>('[data-act]')?.dataset.act;
      if (act === 'play') this.toggle();
      else if (act === 'mute') {
        if (v.muted || v.volume === 0) {
          v.muted = false;
          if (v.volume === 0) v.volume = 0.6;
        } else v.muted = true;
      } else if (act === 'rate') {
        this.setMenu(!this.root.classList.contains('vp-menu-open'));
      } else if (act === 'pip') {
        if (document.pictureInPictureElement) document.exitPictureInPicture();
        else v.requestPictureInPicture().catch(() => {});
      } else if (act === 'webfull') this.setWebFull(!this.root.classList.contains('vp-webfull'));
      else if (act === 'full') this.toggleFull();
    });

    range.addEventListener('input', () => {
      v.volume = Number(range.value);
      v.muted = v.volume === 0;
    });

    // 进度条拖拽
    const ratioAt = (x: number) => {
      const r = progress.getBoundingClientRect();
      return Math.min(1, Math.max(0, (x - r.left) / r.width));
    };
    let dragging = false;
    const seek = (x: number) => {
      if (v.duration) v.currentTime = ratioAt(x) * v.duration;
    };
    progress.addEventListener('pointerdown', (e) => {
      dragging = true;
      progress.setPointerCapture(e.pointerId);
      this.root.classList.add('vp-seeking');
      seek(e.clientX);
    });
    progress.addEventListener('pointermove', (e) => {
      const ratio = ratioAt(e.clientX);
      tip.textContent = fmt(ratio * (v.duration || 0));
      tip.style.left = `${ratio * 100}%`;
      if (dragging) seek(e.clientX);
    });
    const endDrag = () => {
      dragging = false;
      this.root.classList.remove('vp-seeking');
    };
    progress.addEventListener('pointerup', endDrag);
    progress.addEventListener('pointercancel', endDrag);

    // 控制栏自动隐藏
    this.root.addEventListener('pointermove', () => this.showControls());
    this.root.addEventListener('pointerleave', () => {
      if (!v.paused && !this.root.classList.contains('vp-menu-open')) this.root.classList.remove('vp-active');
    });

    document.addEventListener(
      'fullscreenchange',
      () => {
        const isFull = document.fullscreenElement === this.root;
        fullBtn.innerHTML = isFull ? icon.exitFull : icon.full;
      },
      opt,
    );

    // 键盘快捷键（播放器获得焦点时）
    this.root.addEventListener('keydown', (e) => {
      if ((e.target as HTMLElement).tagName === 'INPUT' && e.key.startsWith('Arrow')) return;
      if (e.key === 'Escape' && this.root.classList.contains('vp-menu-open')) {
        this.setMenu(false);
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      if (e.key === 'Escape' && this.root.classList.contains('vp-webfull') && !document.fullscreenElement) {
        this.setWebFull(false);
        e.preventDefault();
        e.stopPropagation();
        return;
      }
      switch (e.key) {
        case ' ':
        case 'k':
          this.toggle();
          break;
        case 'ArrowRight':
          v.currentTime = Math.min(v.duration || 0, v.currentTime + 5);
          break;
        case 'ArrowLeft':
          v.currentTime = Math.max(0, v.currentTime - 5);
          break;
        case 'ArrowUp':
          v.volume = Math.min(1, v.volume + 0.1);
          v.muted = false;
          break;
        case 'ArrowDown':
          v.volume = Math.max(0, v.volume - 0.1);
          break;
        case 'm':
          v.muted = !v.muted;
          break;
        case 'f':
          this.toggleFull();
          break;
        case 'w':
          this.setWebFull(!this.root.classList.contains('vp-webfull'));
          break;
        default:
          return;
      }
      e.preventDefault();
      this.showControls();
    });

    syncPlay();
    syncVol();
  }

  private toggleFull() {
    if (document.fullscreenElement) document.exitFullscreen();
    else if (this.root.requestFullscreen) this.root.requestFullscreen().catch(() => {});
    else (this.video as HTMLVideoElement & { webkitEnterFullscreen?: () => void }).webkitEnterFullscreen?.(); // iOS Safari
  }
}
