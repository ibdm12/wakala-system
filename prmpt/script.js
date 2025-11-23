document.addEventListener('DOMContentLoaded', () => {
    // Form Inputs
    const principalNameInput = document.getElementById('principalName');
    const lawyerNameInput = document.getElementById('lawyerName');
    const idNumberInput = document.getElementById('idNumber');
    const idDateInput = document.getElementById('idDate');
    const addressInput = document.getElementById('address');
    const residenceCardInput = document.getElementById('residenceCard');
    const residenceCardDateInput = document.getElementById('residenceCardDate');

    // Preview Elements
    const previewPrincipalName = document.getElementById('previewPrincipalName');
    const previewLawyerName = document.getElementById('previewLawyerName');
    const previewPrincipalNameFooter = document.getElementById('previewPrincipalNameFooter');
    const previewIdNumber = document.getElementById('previewIdNumber');
    const previewIdDate = document.getElementById('previewIdDate');
    const previewAddress = document.getElementById('previewAddress');
    const previewResidenceCard = document.getElementById('previewResidenceCard');
    const previewResidenceCardDate = document.getElementById('previewResidenceCardDate');

    // Helper function to update text
    function updateText(input, ...previewElements) {
        const value = input.value || '........................';
        previewElements.forEach(element => {
            element.textContent = value;
        });
    }

    // Event Listeners
    principalNameInput.addEventListener('input', () => {
        updateText(principalNameInput, previewPrincipalName, previewPrincipalNameFooter);
    });

    lawyerNameInput.addEventListener('input', () => {
        updateText(lawyerNameInput, previewLawyerName);
    });

    idNumberInput.addEventListener('input', () => {
        updateText(idNumberInput, previewIdNumber);
    });

    idDateInput.addEventListener('input', () => {
        updateText(idDateInput, previewIdDate);
    });

    addressInput.addEventListener('input', () => {
        updateText(addressInput, previewAddress);
    });

    residenceCardInput.addEventListener('input', () => {
        updateText(residenceCardInput, previewResidenceCard);
    });

    residenceCardDateInput.addEventListener('input', () => {
        updateText(residenceCardDateInput, previewResidenceCardDate);
    });

    // Toggle Overlay Mode
    const toggleBtn = document.getElementById('toggleOverlayBtn');
    const printBtn = document.getElementById('printBtn');
    const resetBtn = document.getElementById('resetBtn');
    const documentPreview = document.getElementById('documentPreview');
    let isOverlayMode = false;

    toggleBtn.addEventListener('click', () => {
        isOverlayMode = !isOverlayMode;
        if (isOverlayMode) {
            documentPreview.classList.add('overlay-mode');
            toggleBtn.textContent = 'إلغاء وضع الطباعة (إظهار الكل)';
            toggleBtn.style.background = '#e74c3c'; // Red for cancel
        } else {
            documentPreview.classList.remove('overlay-mode');
            toggleBtn.textContent = 'تفعيل وضع الطباعة (القيم فقط)';
            toggleBtn.style.background = ''; // Reset to default
        }
    });

    // Reset Button Logic
    resetBtn.addEventListener('click', () => {
        if (confirm('هل أنت متأكد من رغبتك في إعادة تعيين النموذج؟ سيتم مسح جميع البيانات.')) {
            // Clear all inputs
            const inputs = document.querySelectorAll('input');
            inputs.forEach(input => input.value = '');

            // Trigger input event to update preview
            inputs.forEach(input => {
                const event = new Event('input');
                input.dispatchEvent(event);
            });
        }
    });

    // Print Button Logic
    printBtn.addEventListener('click', () => {
        // Check for empty required fields
        const requiredFields = document.querySelectorAll('input[required]');
        let hasEmptyFields = false;
        requiredFields.forEach(field => {
            if (!field.value.trim()) {
                hasEmptyFields = true;
                field.style.borderColor = 'red';
            } else {
                field.style.borderColor = '';
            }
        });

        if (hasEmptyFields) {
            if (!confirm('تنبيه: بعض الحقول المطلوبة فارغة. هل تريد المتابعة في الطباعة؟')) {
                return;
            }
        }

        window.print();
    });
});
