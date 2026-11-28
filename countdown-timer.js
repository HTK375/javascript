/**
 * CountdownTimer — đồng hồ đếm ngược đơn giản.
 * Cách dùng:
 * const timer = new CountdownTimer('2026-12-31T23:59:59', (time) => {
 *   console.log(`${time.days} ngày ${time.hours}:${time.minutes}:${time.seconds}`);
 * });
 * timer.start();
 */
class CountdownTimer {
  constructor(targetDate, onTick, onComplete) {
    this.target = new Date(targetDate).getTime();
    this.onTick = onTick;
    this.onComplete = onComplete;
    this.intervalId = null;
  }

  getRemaining() {
    const distance = Math.max(0, this.target - Date.now());
    return {
      total: distance,
      days: Math.floor(distance / (1000 * 60 * 60 * 24)),
      hours: Math.floor((distance / (1000 * 60 * 60)) % 24),
      minutes: Math.floor((distance / (1000 * 60)) % 60),
      seconds: Math.floor((distance / 1000) % 60),
      finished: distance === 0,
    };
  }

  start() {
    if (this.intervalId) return;
    const tick = () => {
      const time = this.getRemaining();
      if (typeof this.onTick === 'function') this.onTick(time);
      if (time.finished) {
        this.stop();
        if (typeof this.onComplete === 'function') this.onComplete();
      }
    };
    tick();
    this.intervalId = setInterval(tick, 1000);
  }

  stop() {
    clearInterval(this.intervalId);
    this.intervalId = null;
  }
}

// Ví dụ sử dụng với HTML:
// <div id="countdown"></div>
const el = document.getElementById('countdown');
if (el) {
  const timer = new CountdownTimer(
    '2026-12-31T23:59:59',
    ({ days, hours, minutes, seconds }) => {
      el.textContent = `${days} ngày ${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
    },
    () => { el.textContent = 'Đã hết thời gian!'; }
  );
  timer.start();
}
