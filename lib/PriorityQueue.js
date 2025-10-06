// Implements a Max-Heap based Priority Queue
// The priority is a numeric value; higher numbers have higher priority.

export class PriorityQueue {
  constructor(initialItems) {
    this.heap = [];
    if (initialItems) {
      this.heap = [...initialItems];
      this.buildHeap();
    }
  }

  buildHeap() {
    for (let i = Math.floor(this.heap.length / 2) - 1; i >= 0; i--) {
      this.heapifyDown(i);
    }
  }

  parent(i) { return Math.floor((i - 1) / 2); }
  left(i) { return 2 * i + 1; }
  right(i) { return 2 * i + 2; }

  swap(i, j) {
    [this.heap[i], this.heap[j]] = [this.heap[j], this.heap[i]];
  }

  heapifyUp(i) {
    while (i > 0 && this.heap[this.parent(i)].priority < this.heap[i].priority) {
      this.swap(i, this.parent(i));
      i = this.parent(i);
    }
  }

  heapifyDown(i) {
    let maxIndex = i;
    const l = this.left(i);
    const r = this.right(i);

    if (l < this.heap.length && this.heap[l].priority > this.heap[maxIndex].priority) {
      maxIndex = l;
    }

    if (r < this.heap.length && this.heap[r].priority > this.heap[maxIndex].priority) {
      maxIndex = r;
    }

    if (i !== maxIndex) {
      this.swap(i, maxIndex);
      this.heapifyDown(maxIndex);
    }
  }

  enqueue(value, priority) {
    this.heap.push({ value, priority });
    this.heapifyUp(this.heap.length - 1);
  }

  dequeue() {
    if (this.isEmpty()) {
      return null;
    }
    this.swap(0, this.heap.length - 1);
    const root = this.heap.pop();
    if (!this.isEmpty()) {
      this.heapifyDown(0);
    }
    return root?.value ?? null;
  }

  peek() {
    return this.isEmpty() ? null : this.heap[0].value;
  }

  isEmpty() {
    return this.heap.length === 0;
  }
  
  size() {
    return this.heap.length;
  }

  toArray() {
    const sortedHeap = [...this.heap].sort((a, b) => b.priority - a.priority);
    return sortedHeap.map(item => item.value);
  }
}


