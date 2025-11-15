const passwordInput = document.getElementById('password');
const passwordStrength = document.querySelector('.password-strength');
const passwordStrengthBar = document.querySelector('.password-strength-bar');

passwordInput.addEventListener('input', function() {
    const password = this.value;
    let strength = 0;
            
            if (password.length >= 8) strength += 1;
            
            if (/\d/.test(password)) strength += 1;
            
            if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength += 1;
            
            if (/[^a-zA-Z0-9]/.test(password)) strength += 1;
            
            passwordStrength.className = 'password-strength';
            if (password.length > 0) {
                if (strength <= 1) {
                    passwordStrength.classList.add('password-weak');
                } else if (strength <= 2) {
                    passwordStrength.classList.add('password-medium');
                } else {
                    passwordStrength.classList.add('password-strong');
                }
            }
        });
        
        const confirmPasswordInput = document.getElementById('confirmPassword');
        
        confirmPasswordInput.addEventListener('input', function() {
            const password = passwordInput.value;
            const confirmPassword = this.value;
            
            if (confirmPassword && password !== confirmPassword) {
                this.style.borderColor = '#ff4081';
                this.style.boxShadow = '0 0 0 3px rgba(255, 64, 129, 0.2)';
            } else {
                this.style.borderColor = '';
                this.style.boxShadow = '';
            }
        });
        
        document.getElementById('registrationForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const password = passwordInput.value;
            const confirmPassword = confirmPasswordInput.value;
            
            if (password !== confirmPassword) {
                alert('Пароли не совпадают!');
                return;
            }
            
            alert('Регистрация успешно завершена! Добро пожаловать в Brainrot Figures!');
        });