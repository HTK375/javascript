/**
 * TodoApp — ứng dụng todo nhỏ, lưu dữ liệu bằng localStorage.
 * HTML gợi ý:
 * <form id="todo-form"><input id="todo-input" required></form>
 * <ul id="todo-list"></ul>
 * <div id="todo-count"></div>
 */
class TodoApp {
  constructor({ form, input, list, counter, storageKey = 'my-todos' }) {
    this.form = form;
    this.input = input;
    this.list = list;
    this.counter = counter;
    this.storageKey = storageKey;
    this.todos = this.load();
    this.bindEvents();
    this.render();
  }

  load() {
    try {
      return JSON.parse(localStorage.getItem(this.storageKey)) || [];
    } catch {
      return [];
    }
  }

  save() {
    localStorage.setItem(this.storageKey, JSON.stringify(this.todos));
  }

  bindEvents() {
    this.form.addEventListener('submit', (e) => {
      e.preventDefault();
      const text = this.input.value.trim();
      if (!text) return;
      this.todos.unshift({ id: Date.now(), text, done: false });
      this.input.value = '';
      this.save();
      this.render();
    });

    this.list.addEventListener('click', (e) => {
      const item = e.target.closest('[data-id]');
      if (!item) return;
      const id = Number(item.dataset.id);
      if (e.target.matches('.todo-toggle')) this.toggle(id);
      if (e.target.matches('.todo-delete')) this.remove(id);
    });
  }

  toggle(id) {
    this.todos = this.todos.map(todo =>
      todo.id === id ? { ...todo, done: !todo.done } : todo
    );
    this.save();
    this.render();
  }

  remove(id) {
    this.todos = this.todos.filter(todo => todo.id !== id);
    this.save();
    this.render();
  }

  render() {
    this.list.innerHTML = this.todos.map(todo => `
      <li data-id="${todo.id}" style="display:flex;align-items:center;gap:8px;padding:8px 0">
        <input type="checkbox" class="todo-toggle" ${todo.done ? 'checked' : ''}>
        <span style="${todo.done ? 'text-decoration:line-through;opacity:.5' : ''}">${this.escape(todo.text)}</span>
        <button class="todo-delete" style="margin-left:auto;border:0;background:none;cursor:pointer">✕</button>
      </li>
    `).join('');

    const remaining = this.todos.filter(todo => !todo.done).length;
    if (this.counter) this.counter.textContent = `${remaining} việc cần làm`;
  }

  escape(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
  }
}

// Khởi tạo nếu các phần tử tồn tại
const form = document.getElementById('todo-form');
if (form) {
  new TodoApp({
    form,
    input: document.getElementById('todo-input'),
    list: document.getElementById('todo-list'),
    counter: document.getElementById('todo-count'),
  });
}
