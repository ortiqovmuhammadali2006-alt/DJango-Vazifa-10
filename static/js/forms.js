/* =============================================
   FORMS.JS — Umumiy form logikasi
   Car form + Category form uchun bitta fayl
   ============================================= */

document.addEventListener('DOMContentLoaded', () => {

    // ── 1. UNIVERSAL FORM VALIDATION ─────────────────────
    // Har bir formda data-required="true" bo'lgan fieldlarni tekshiradi

    const form = document.querySelector('form');
    const submitBtn = document.getElementById('submitBtn');

    if (!form || !submitBtn) return;

    // Majburiy fieldlarni data-required atributi orqali aniqlash
    const requiredInputs = form.querySelectorAll('[data-required]');

    requiredInputs.forEach(input => {
        input.addEventListener('input', () => {
            const field = input.closest('.field');
            if (field) field.classList.remove('error');
        });
    });

    form.addEventListener('submit', (e) => {
        let hasError = false;

        requiredInputs.forEach(input => {
            const field = input.closest('.field');
            if (!field) return;

            const val = input.value.trim();
            if (!val) {
                field.classList.add('error');
                hasError = true;
            } else {
                field.classList.remove('error');
            }
        });

        // Year validatsiya (agar year input mavjud bo'lsa)
        const yearInput = document.getElementById('year');
        if (yearInput && yearInput.value) {
            const yearVal = parseInt(yearInput.value);
            const currentYear = new Date().getFullYear();
            const field = yearInput.closest('.field');
            if (!/^\d{4}$/.test(yearInput.value) || yearVal < 1900 || yearVal > currentYear + 1) {
                if (field) field.classList.add('error');
                hasError = true;
            }
        }

        if (hasError) {
            e.preventDefault();
            // Shake button
            submitBtn.classList.remove('shake');
            void submitBtn.offsetWidth;
            submitBtn.classList.add('shake');
            submitBtn.addEventListener('animationend', () => submitBtn.classList.remove('shake'), { once: true });

            // Scroll to first error
            const firstError = form.querySelector('.field.error');
            if (firstError) firstError.scrollIntoView({ behavior: 'smooth', block: 'center' });
            return;
        }

        // Loading state
        submitBtn.classList.add('loading');
    });


    // ── 2. IMAGE UPLOAD (agar sahifada bo'lsa) ────────────
    const uploadBox = document.getElementById('uploadBox');
    const fileInput = document.getElementById('imageFile');
    const uploadPlaceholder = document.getElementById('uploadPlaceholder');
    const uploadPreview = document.getElementById('uploadPreview');
    const previewImg = document.getElementById('previewImg');
    const removeBtn = document.getElementById('removeBtn');

    if (uploadBox && fileInput) {

        function showPreview(file) {
            if (!file || !file.type.startsWith('image/')) return;
            const reader = new FileReader();
            reader.onload = (e) => {
                previewImg.src = e.target.result;
                uploadPlaceholder.style.display = 'none';
                uploadPreview.style.display = 'block';
            };
            reader.readAsDataURL(file);
        }

        fileInput.addEventListener('change', () => {
            if (fileInput.files[0]) showPreview(fileInput.files[0]);
        });

        uploadBox.addEventListener('dragover', (e) => {
            e.preventDefault();
            uploadBox.classList.add('drag-over');
        });

        uploadBox.addEventListener('dragleave', () => uploadBox.classList.remove('drag-over'));

        uploadBox.addEventListener('drop', (e) => {
            e.preventDefault();
            uploadBox.classList.remove('drag-over');
            const file = e.dataTransfer.files[0];
            if (file) {
                const dt = new DataTransfer();
                dt.items.add(file);
                fileInput.files = dt.files;
                showPreview(file);
            }
        });

        if (removeBtn) {
            removeBtn.addEventListener('click', (e) => {
                e.stopPropagation();
                fileInput.value = '';
                previewImg.src = '';
                uploadPreview.style.display = 'none';
                uploadPlaceholder.style.display = 'flex';
            });
        }
    }


    // ── 3. COLOR PICKER SYNC (agar sahifada bo'lsa) ───────
    const colorPicker = document.getElementById('colorPicker');
    const colorSwatch = document.getElementById('colorSwatch');

    if (colorPicker && colorSwatch) {
        colorSwatch.style.background = colorPicker.value;
        colorPicker.addEventListener('input', () => {
            colorSwatch.style.background = colorPicker.value;
        });
    }

    // ── 4. APPLY COLOR FROM DATA ATTRIBUTE ─────────────────
    document.querySelectorAll('[data-color]').forEach(el => {
        el.style.backgroundColor = el.dataset.color;
    });

    // ── 5. TOGGLE PASSWORD VISIBILITY ──────────────────────
    document.querySelectorAll('.toggle-pass').forEach(btn => {
        btn.addEventListener('click', () => {
            const targetId = btn.getAttribute('data-target');
            const passwordInput = document.getElementById(targetId);
            if (passwordInput) {
                if (passwordInput.type === 'password') {
                    passwordInput.type = 'text';
                    btn.textContent = '🙈';
                } else {
                    passwordInput.type = 'password';
                    btn.textContent = '👁';
                }
            }
        });
    });

});