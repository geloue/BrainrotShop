        document.getElementById('recoveryForm').addEventListener('submit', function(e) {
            e.preventDefault();
            
            const email = document.getElementById('email').value;
            const successMessage = document.getElementById('successMessage');
            
            console.log('Запрос на восстановление пароля для:', email);
            
            successMessage.classList.add('success');
            successMessage.style.display = 'block';
            
            const steps = document.querySelectorAll('.step');
            steps[0].classList.add('completed');
            steps[1].classList.add('active');
            
            const submitBtn = this.querySelector('button');
            submitBtn.style.transform = 'scale(0.95)';
            setTimeout(() => {
                submitBtn.style.transform = '';
            }, 150);
            
            // В реальном приложении здесь был бы редирект на страницу подтверждения
            // setTimeout(() => {
            //     window.location.href = 'recovery-confirm.html';
            // }, 2000);
        });

        const emailInput = document.getElementById('email');
        
        emailInput.addEventListener('input', function() {
            const email = this.value;
            const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            
            if (email && !emailRegex.test(email)) {
                this.style.borderColor = '#ff4081';
                this.style.boxShadow = '0 0 0 3px rgba(255, 64, 129, 0.2)';
            } else {
                this.style.borderColor = '';
                this.style.boxShadow = '';
            }
        });

        document.addEventListener('DOMContentLoaded', function() {
            const formGroups = document.querySelectorAll('.form-group');
            formGroups.forEach((group, index) => {
                group.style.animation = fadeIn 0.6s ease-out ${index * 0.1}s both;
            });
        });