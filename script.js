
        document.addEventListener('DOMContentLoaded', function () {
            
            // --- Looping Typewriter Effect ---
            const typewriterElement = document.getElementById('typewriter');
            const textToType = "Providing compassionate and comprehensive medical care for you and your family.";
            const typingSpeed = 60;
            const erasingSpeed = 30;
            const delayBeforeErase = 2000; // 2 seconds
            let textIndex = 0;

            function type() {
                if (textIndex < textToType.length) {
                    typewriterElement.textContent += textToType.charAt(textIndex);
                    textIndex++;
                    setTimeout(type, typingSpeed);
                } else {
                    setTimeout(erase, delayBeforeErase);
                }
            }

            function erase() {
                if (textIndex > 0) {
                    typewriterElement.textContent = textToType.substring(0, textIndex - 1);
                    textIndex--;
                    setTimeout(erase, erasingSpeed);
                } else {
                    setTimeout(type, typingSpeed + 1100);
                }
            }

            // Start the effect
            setTimeout(type, typingSpeed + 500);


            // --- Bootstrap Form Validation ---
            const forms = document.querySelectorAll('.needs-validation');
            Array.from(forms).forEach(form => {
                form.addEventListener('submit', event => {
                    if (!form.checkValidity()) {
                        event.preventDefault();
                        event.stopPropagation();
                    } else {
                        event.preventDefault(); // Prevent actual submission for this demo
                        alert('Thank you! Your submission has been received.');
                        form.reset();
                        form.classList.remove('was-validated');
                    }
                    form.classList.add('was-validated');
                }, false);
            });

            // --- Set Min Date for Appointment Date Picker ---
            const datePicker = document.getElementById('appointmentDate');
            if(datePicker) {
                const today = new Date();
                const yyyy = today.getFullYear();
                const mm = String(today.getMonth() + 1).padStart(2, '0'); // Months are 0-based
                const dd = String(today.getDate()).padStart(2, '0');
                datePicker.min = `${yyyy}-${mm}-${dd}`;
            }

        });
