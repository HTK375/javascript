/**
 * ImageSlider — slider ảnh có nút điều hướng, chấm và tự động chạy.
 * HTML gợi ý:
 * <div id="slider">
 *   <img src="1.jpg" alt="">
 *   <img src="2.jpg" alt="">
 *   <button data-prev>‹</button>
 *   <button data-next>›</button>
 *   <div data-dots></div>
 * </div>
 */
class ImageSlider {
  constructor(root, { autoplay = true, interval = 4000 } = {}) {
    this.root = root;
    this.slides = [...root.querySelectorAll('img')];
    this.prevBtn = root.querySelector('[data-prev]');
    this.nextBtn = root.querySelector('[data-next]');
    this.dotsBox = root.querySelector('[data-dots]');
    this.index = 0;
    this.autoplay = autoplay;
    this.interval = interval;
    this.timer = null;

    if (this.slides.length === 0) return;
    this.init();
  }

  init() {
    this.slides.forEach((slide, i) => {
      slide.style.cssText = 'position:absolute;inset:0;width:100%;height:100%;object-fit:cover;opacity:0;transition:opacity .5s';
      if (i === 0) slide.style.opacity = '1';
    });
    this.root.style.position = 'relative';
    this.root.style.overflow = 'hidden';

    this.prevBtn?.addEventListener('click', () => this.go(this.index - 1));
    this.nextBtn?.addEventListener('click', () => this.go(this.index + 1));
    document.addEventListener('keydown', (e) => {
      if (e.key === 'ArrowLeft') this.go(this.index - 1);
      if (e.key === 'ArrowRight') this.go(this.index + 1);
    });

    if (this.dotsBox) {
      this.dotsBox.innerHTML = this.slides.map((_, i) =>
        `<button data-dot="${i}" aria-label="Ảnh ${i + 1}" style="width:8px;height:8px;border-radius:50%;border:0;margin:0 3px;cursor:pointer;background:${i === 0 ? '#fff' : 'rgba(255,255,255,.4)'}"></button>`
      ).join('');
      this.dotsBox.addEventListener('click', (e) => {
        const dot = e.target.closest('[data-dot]');
        if (dot) this.go(Number(dot.dataset.dot));
      });
    }

    this.root.addEventListener('mouseenter', () => this.stop());
    this.root.addEventListener('mouseleave', () => this.start());
    this.start();
  }

  go(nextIndex) {
    this.slides[this.index].style.opacity = '0';
    this.index = (nextIndex + this.slides.length) % this.slides.length;
    this.slides[this.index].style.opacity = '1';

    if (this.dotsBox) {
      [...this.dotsBox.children].forEach((dot, i) => {
        dot.style.background = i === this.index ? '#fff' : 'rgba(255,255,255,.4)';
      });
    }
  }

  start() {
    if (!this.autoplay) return;
    this.stop();
    this.timer = setInterval(() => this.go(this.index + 1), this.interval);
  }

  stop() {
    clearInterval(this.timer);
  }
}

const sliderRoot = document.getElementById('slider');
if (sliderRoot) new ImageSlider(sliderRoot, { autoplay: true, interval: 4000 });
