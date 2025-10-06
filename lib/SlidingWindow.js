// A simple class to demonstrate the Sliding Window concept for time-series data.
// It calculates the sum of values within a given time window.

export class SlidingWindow {
  constructor(windowSeconds) {
    this.windowMillis = windowSeconds * 1000;
    this.data = [];
  }

  addData(value) {
    const now = Date.now();
    this.data.push({ timestamp: now, value });
    this.cleanup();
  }

  cleanup() {
    const now = Date.now();
    const windowStart = now - this.windowMillis;
    this.data = this.data.filter(dp => dp.timestamp >= windowStart);
  }

  getSum() {
    this.cleanup();
    return this.data.reduce((sum, dp) => sum + dp.value, 0);
  }

  getCount() {
    this.cleanup();
    return this.data.length;
  }
}


