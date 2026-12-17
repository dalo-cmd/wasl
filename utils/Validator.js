export default class Validator {
    constructor(value = '') {
        this.value = value;
        this.errors = [];
    }

    get inputValue() {
        return this.value;
    }

    set inputValue(newValue) {
        this.value = newValue;
        this.errors = [];
    }

    addError(message) {
        if (!this.errors.includes(message)) {
            this.errors.push(message);
        }
    }

    isRequired() {
        const value = String(this.value ?? '');

        if (value.trim() === '') {
            this.addError('هذا الحقل مطلوب');
            return false;
        }

        return true;
    }

    isEmail() {
        const value = String(this.value ?? '').trim();
        const pattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!pattern.test(value)) {
            this.addError('البريد الإلكتروني غير صحيح');
            return false;
        }

        return true;
    }

    minLength(length) {
        const value = String(this.value ?? '');

        if (value.length < length) {
            this.addError(`يجب ألا يقل الحقل عن ${length} أحرف`);
            return false;
        }

        return true;
    }

    matches(value) {
        if (this.value !== value) {
            this.addError('كلمة المرور غير متطابقتين');
            return false;
        }

        return true;
    }

    getErrors() {
        return this.errors;
    }

    isValid() {
        return this.errors.length === 0;
    }
}