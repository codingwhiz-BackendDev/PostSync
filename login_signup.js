  // Form validation and submission
        const form = document.getElementById('signupForm');
        const signupBtn = document.getElementById('signupBtn');
        const googleBtn = document.getElementById('googleBtn');

        // Real-time validation
        const inputs = form.querySelectorAll('input[type="text"], input[type="email"], input[type="password"]');
        inputs.forEach(input => {
            input.addEventListener('blur', validateField);
            input.addEventListener('focus', () => {
                clearError(input.id);
            });
        });

        function validateField(e) {
            const field = e.target;
            const errorElement = document.getElementById(field.id + 'Error');

            if (field.id === 'email') {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(field.value)) {
                    showError(field.id, 'Please enter a valid email address');
                }
            } else if (field.id === 'password') {
                if (field.value.length < 8) {
                    showError(field.id, 'Password must be at least 8 characters');
                }
            } else if (field.id === 'confirmPassword') {
                const password = document.getElementById('password').value;
                if (field.value !== password) {
                    showError(field.id, 'Passwords do not match');
                }
            } else if (field.id === 'fullname') {
                if (field.value.trim().length < 2) {
                    showError(field.id, 'Please enter your full name');
                }
            }
        }

        function showError(fieldId, message) {
            const errorElement = document.getElementById(fieldId + 'Error');
            errorElement.textContent = message;
            errorElement.classList.add('show');
        }

        function clearError(fieldId) {
            const errorElement = document.getElementById(fieldId + 'Error');
            errorElement.textContent = '';
            errorElement.classList.remove('show');
        }

        // Form submission
        form.addEventListener('submit', async (e) => {
            e.preventDefault();

            // Validate all fields
            let isValid = true;
            inputs.forEach(input => {
                if (!input.value.trim()) {
                    showError(input.id, 'This field is required');
                    isValid = false;
                }
            });

            if (!document.getElementById('terms').checked) {
                showError('terms', 'You must agree to the terms');
                isValid = false;
            }

            if (!isValid) return;

            // Show loading state
            signupBtn.classList.add('loading');
            signupBtn.innerHTML = '<span class="spinner"></span> Creating Account...';

            // Simulate API call
            setTimeout(() => {
                document.getElementById('successMessage').style.display = 'block';
                
                setTimeout(() => {
                    // Redirect to dashboard or login
                    window.location.href = 'dashboard.html';
                }, 2000);
            }, 1500);
        });

        // Google sign up
        googleBtn.addEventListener('click', (e) => {
            e.preventDefault();
            googleBtn.classList.add('loading');
            googleBtn.innerHTML = '<span class="spinner"></span> Connecting...';

            // Simulate Google OAuth flow
            setTimeout(() => {
                alert('Google OAuth integration would be implemented here with your Google Client ID');
                googleBtn.classList.remove('loading');
                googleBtn.innerHTML = `
                    <svg viewBox="0 0 24 24" fill="currentColor">
                        <path d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"/>
                        <path d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
                        <path d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"/>
                        <path d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
                    </svg>
                    Sign up with Google
                `;
            }, 1500);
        });

        // Smooth scroll for links
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                e.preventDefault();
            });
        });