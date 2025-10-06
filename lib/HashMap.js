// A simple Hash Map implementation for demonstration purposes.
// In a real-world JS application, you would use the built-in `Map` object or a plain object `{}`.
// This is to showcase the DSA concept as requested.

export class HashMap {
  constructor() {
    this.storage = {};
  }

  hash(key) {
    // A very simple hashing function. Not for production use.
    return JSON.stringify(key);
  }

  set(key, value) {
    const hashKey = this.hash(key);
    this.storage[hashKey] = { key, value };
  }

  get(key) {
    const hashKey = this.hash(key);
    return this.storage[hashKey]?.value;
  }

  has(key) {
    const hashKey = this.hash(key);
    return Object.prototype.hasOwnProperty.call(this.storage, hashKey);
  }

  delete(key) {
    const hashKey = this.hash(key);
    if (this.has(key)) {
      delete this.storage[hashKey];
      return true;
    }
    return false;
  }

  clear() {
    this.storage = {};
  }
}


