// Model Unisex Salon - Client-Side JavaScript (Modules 6 & 7)

document.addEventListener("DOMContentLoaded", function () {
    // 1. Mobile Navigation Menu Toggle
    const menuToggleBtn = document.getElementById("menu-toggle");
    const navMenu = document.getElementById("nav-menu");

    if (menuToggleBtn !== null && navMenu !== null) {
        menuToggleBtn.addEventListener("click", function () {
            navMenu.classList.toggle("open");
            if (navMenu.classList.contains("open")) {
                menuToggleBtn.textContent = "Close";
            } else {
                menuToggleBtn.textContent = "Menu";
            }
        });
    }

    // 2. Light / Dark Mode Switch
    const themeToggleBtn = document.getElementById("theme-toggle");

    if (themeToggleBtn !== null) {
        themeToggleBtn.addEventListener("click", function () {
            document.body.classList.toggle("dark-mode");
            if (document.body.classList.contains("dark-mode")) {
                themeToggleBtn.textContent = "Light Mode";
            } else {
                themeToggleBtn.textContent = "Dark Mode";
            }
        });
    }

    // 3. Lookbook Gallery Slider (Home Page)
    const sliderImage = document.getElementById("slider-image");
    const sliderCaption = document.getElementById("slider-caption");
    const sliderCounter = document.getElementById("slider-counter");
    const prevSlideBtn = document.getElementById("prev-slide");
    const nextSlideBtn = document.getElementById("next-slide");

    if (sliderImage !== null && sliderCaption !== null && sliderCounter !== null) {
        const slides = [
            {
                src: "./images/hero-salon.jpg",
                alt: "Main styling floor at Model Unisex Salon in Maldahiya, Varanasi",
                caption: "Our main styling floor on the 2nd Floor, Vinayak Plaza Mall."
            },
            {
                src: "./images/hair-styling.jpg",
                alt: "Stylist finishing a layered haircut and blowout",
                caption: "Signature layered haircuts and glossy blowouts for every hair type."
            },
            {
                src: "./images/skin-facial.jpg",
                alt: "Quiet facial and skincare treatment room",
                caption: "Calm private skincare suite for Hydra Glow and De-Tan rituals."
            },
            {
                src: "./images/beard-grooming.jpg",
                alt: "Precision fade and beard shaping session",
                caption: "Sharp skin fades, beard sculpting, and hot towel grooming."
            }
        ];

        let currentSlide = 0;

        function updateSlider(index) {
            const slide = slides[index];
            sliderImage.setAttribute("src", slide.src);
            sliderImage.setAttribute("alt", slide.alt);
            sliderCaption.textContent = slide.caption;
            sliderCounter.textContent = `${index + 1} / ${slides.length}`;
        }

        if (nextSlideBtn !== null) {
            nextSlideBtn.addEventListener("click", function () {
                currentSlide = (currentSlide + 1) % slides.length;
                updateSlider(currentSlide);
            });
        }

        if (prevSlideBtn !== null) {
            prevSlideBtn.addEventListener("click", function () {
                currentSlide = (currentSlide - 1 + slides.length) % slides.length;
                updateSlider(currentSlide);
            });
        }

        // Automatically advance the lookbook every 5 seconds
        setInterval(function () {
            currentSlide = (currentSlide + 1) % slides.length;
            updateSlider(currentSlide);
        }, 5000);
    }

    // 4. Service Category Filter (Services Page)
    const filterButtons = document.querySelectorAll(".filter-btn");
    const serviceCards = document.querySelectorAll(".service-card");

    if (filterButtons.length > 0 && serviceCards.length > 0) {
        for (let i = 0; i < filterButtons.length; i++) {
            filterButtons[i].addEventListener("click", function (e) {
                const clickedBtn = e.currentTarget;
                const selectedCategory = clickedBtn.getAttribute("data-filter");

                for (let j = 0; j < filterButtons.length; j++) {
                    filterButtons[j].classList.remove("active");
                }
                clickedBtn.classList.add("active");

                for (let k = 0; k < serviceCards.length; k++) {
                    const cardCategory = serviceCards[k].getAttribute("data-category");
                    if (selectedCategory === "all" || cardCategory === selectedCategory) {
                        serviceCards[k].classList.remove("hidden");
                    } else {
                        serviceCards[k].classList.add("hidden");
                    }
                }
            });
        }
    }

    // 5. Appointment Booking Form Validation (Contact Page)
    const bookingForm = document.getElementById("booking-form");

    if (bookingForm !== null) {
        bookingForm.addEventListener("submit", function (e) {
            e.preventDefault();

            const nameInput = document.getElementById("client-name");
            const phoneInput = document.getElementById("client-phone");
            const emailInput = document.getElementById("client-email");
            const serviceSelect = document.getElementById("service-select");
            const dateInput = document.getElementById("preferred-date");
            const policyCheckbox = document.getElementById("confirm-policy");
            const feedbackEl = document.getElementById("form-feedback");
            const summaryBox = document.getElementById("booking-summary");

            const clientName = nameInput.value.trim();
            const clientPhone = phoneInput.value.trim();
            const clientEmail = emailInput.value.trim();
            const chosenService = serviceSelect.value;
            const preferredDate = dateInput.value.trim();

            const selectedSlot = document.querySelector('input[name="timeSlot"]:checked');
            let timeSlotValue = "Morning (10 AM - 1 PM)";
            if (selectedSlot !== null) {
                timeSlotValue = selectedSlot.value;
            }

            feedbackEl.classList.remove("error");
            feedbackEl.classList.remove("success");

            if (clientName.length < 2) {
                feedbackEl.textContent = "Please enter your full name (at least 2 characters).";
                feedbackEl.classList.add("error");
                return;
            }

            if (clientPhone.length !== 10) {
                feedbackEl.textContent = "Please enter a valid 10-digit WhatsApp or mobile number.";
                feedbackEl.classList.add("error");
                return;
            }

            if (clientEmail.indexOf("@") === -1 || clientEmail.indexOf(".") === -1) {
                feedbackEl.textContent = "Please enter a valid email address.";
                feedbackEl.classList.add("error");
                return;
            }

            if (chosenService === "") {
                feedbackEl.textContent = "Please choose a service from the list.";
                feedbackEl.classList.add("error");
                return;
            }

            if (preferredDate.length < 3) {
                feedbackEl.textContent = "Please enter your preferred date.";
                feedbackEl.classList.add("error");
                return;
            }

            if (!policyCheckbox.checked) {
                feedbackEl.textContent = "Please confirm your booking details before submitting.";
                feedbackEl.classList.add("error");
                return;
            }

            feedbackEl.textContent = "Booking request prepared! Review your appointment summary below.";
            feedbackEl.classList.add("success");

            // Build confirmation summary safely using DOM methods
            summaryBox.innerHTML = "";
            summaryBox.classList.remove("hidden");

            const heading = document.createElement("h3");
            heading.textContent = "Appointment Request Ready";
            summaryBox.appendChild(heading);

            const details = [
                `Name: ${clientName}`,
                `Phone: ${clientPhone}`,
                `Service: ${chosenService}`,
                `Date & Slot: ${preferredDate} (${timeSlotValue})`,
                "Location: Vinayak Plaza Mall, Maldahiya, Varanasi (2nd Floor)"
            ];

            for (let m = 0; m < details.length; m++) {
                const line = document.createElement("p");
                line.textContent = details[m];
                summaryBox.appendChild(line);
            }

            const emailBtn = document.createElement("a");
            emailBtn.setAttribute(
                "href",
                `mailto:kormaxenterprises@gmail.com?subject=Salon%20Booking%20-%20${chosenService}&body=Name:%20${clientName}%0APhone:%20${clientPhone}%0ADate:%20${preferredDate}%0ASlot:%20${timeSlotValue}`
            );
            emailBtn.classList.add("btn", "btn-primary", "btn-small");
            emailBtn.textContent = "Send via Email Now";
            summaryBox.appendChild(emailBtn);
        });
    }
});