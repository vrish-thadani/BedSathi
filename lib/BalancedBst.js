// A simplified Binary Search Tree for demonstration.
// Note: This implementation is NOT self-balancing (like AVL or Red-Black trees).
// It serves to illustrate the concept of efficient searching.

class TreeNode {
  constructor(id, data) {
    this.id = id;
    this.data = data;
    this.left = null;
    this.right = null;
  }
}

export class BalancedBst {
  constructor() {
    this.root = null;
  }

  insert(id, data) {
    const newNode = new TreeNode(id, data);
    if (!this.root) {
      this.root = newNode;
      return;
    }
    this.insertNode(this.root, newNode);
  }

  insertNode(node, newNode) {
    if (newNode.id < node.id) {
      if (!node.left) {
        node.left = newNode;
      } else {
        this.insertNode(node.left, newNode);
      }
    } else {
      if (!node.right) {
        node.right = newNode;
      } else {
        this.insertNode(node.right, newNode);
      }
    }
  }

  search(id) {
    return this.searchNode(this.root, id);
  }

  searchNode(node, id) {
    if (!node) {
      return null;
    }

    if (id < node.id) {
      return this.searchNode(node.left, id);
    } else if (id > node.id) {
      return this.searchNode(node.right, id);
    } else {
      return node.data;
    }
  }
}


