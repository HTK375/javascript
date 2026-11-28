/**
 * FormValidator — kiểm tra form phía client với thông báo lỗi tiếng Việt.
 * Cách dùng:
 * const validator = new FormValidator('#my-form', {
 *   email: { required: true, email: true },
 *   password: { required: true, minLength: 8 },
 * });
 * validator.init();
 */
class FormValidator {
  constructor(formSelector, rules) {
    this.form = document.querySelector(formSelector);
    this.rules = rules;
    this.errors = {};
  }

  init() {
    if (!this.form) return;
    this.form.addEventListener('submit', (e) => {
      e.preventDefault();
      if (this.validate()) {
        this.form.dispatchEvent(new CustomEvent('form:valid', { detail: this.getData() }));
        this.form.reset();
      }
    });

    Object.keys(this.rules).forEach(name => {
      const field = this.form.elements[name];
      if (field) field.addEventListener('input', () => this.validateField(name));
    });
  }

  validateField(name) {
    const field = this.form.elements[name];
    const rule = this.rules[name];
    const value = field.value.trim();
    let error = '';

    if (rule.required && !value) error = 'Vui lòng nhập trường này.';
    else if (rule.email && value && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value)) error = 'Email không hợp lệ.';
    else if (rule.phone && value && !/^(0|\+84)[0-9]{9,10}$/.test(value.replace(/\s/g, ''))) error = 'Số điện thoại không hợp lệ.';
    else if (rule.minLength && value.length < rule.minLength) error = `Cần ít nhất ${rule.minLength} ký tự.`;
    else if (rule.match && value !== this.form.elements[rule.match].value) error = 'Giá trị không khớp.';

    this.errors[name] = error;
    this.showError(field, error);
    return !error;
  }

  validate() {
    return Object.keys(this.rules)
      .map(name => this.validateField(name))
      .every(Boolean);
  }

  showError(field, message) {
    let msg = field.parentElement.querySelector('.error-message');
    if (!msg) {
      msg = document.createElement('small');
      msg.className = 'error-message';
      msg.style.cssText = 'display:block;color:#e5484d;font-size:12px;margin-top:4px';
      field.parentElement.appendChild(msg);
    }
    msg.textContent = message;
    field.style.borderColor = message ? '#e5484d' : '';
  }

  getData() {
    return Object.fromEntries(new FormData(this.form).entries());
  }
}

// Ví dụ khởi tạo
const contactForm = document.querySelector('#contact-form');
if (contactForm) {
  new FormValidator('#contact-form', {
    name: { required: true, minLength: 2 },
    email: { required: true, email: true },
    phone: { required: true, phone: true },
    message: { required: true, minLength: 10 },
  }).init();
}
