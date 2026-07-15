/**
 * School Management Website - ES5 JavaScript Logic
 */

(function () {
    // 1. ES5 Variables
    var schoolName = "ABC High School";
    var totalStudents = 1250;
    var currentYear = 2026;

    // 2. Arrays
    var clubs = [
        "Science Club",
        "Debate Club",
        "Sports Club",
        "ICT Club",
        "Cultural Club"
    ];

    // Helper to run functions after DOM content is loaded
    document.addEventListener("DOMContentLoaded", function () {
        initTheme();
        initClock();
        initScrollToTop();
        initClubList();
        initAdmissionForm();
        initMouseOverEffects();
        initStudentCounter();
    });

    // --- Dynamic Student Counter ---
    function initStudentCounter() {
        var counterVal = document.getElementById("student-counter-value");
        if (counterVal) {
            counterVal.textContent = totalStudents + " Registered Students";
        }
    }

    // --- Theme Control (Dark/Light Mode) ---
    function initTheme() {
        // Load saved theme if any
        var savedTheme = localStorage.getItem("site-theme");
        if (savedTheme === "dark") {
            document.body.classList.add("dark-theme");
            updateThemeButtonText(true);
        }

        var themeBtn = document.getElementById("theme-toggle-btn");
        if (themeBtn) {
            themeBtn.addEventListener("click", function () {
                changeTheme();
            });
        }
    }

    // Theme Changer function (Function Requirement)
    function changeTheme() {
        var body = document.body;
        body.classList.toggle("dark-theme");
        var isDark = body.classList.contains("dark-theme");
        localStorage.setItem("site-theme", isDark ? "dark" : "light");
        updateThemeButtonText(isDark);
    }

    function updateThemeButtonText(isDark) {
        var themeBtn = document.getElementById("theme-toggle-btn");
        if (themeBtn) {
            themeBtn.textContent = isDark ? "☀️ Light Mode" : "🌙 Dark Mode";
        }
    }

    // --- Digital Clock & Greetings ---
    function initClock() {
        updateClock();
        setInterval(updateClock, 1000);
    }

    function updateClock() {
        var clockEl = document.getElementById("digital-clock");
        var greetingEl = document.getElementById("time-greeting");
        var dateEl = document.getElementById("current-date");

        if (!clockEl && !greetingEl && !dateEl) return;

        var now = new Date();
        var hours = now.getHours();
        var minutes = now.getMinutes();
        var seconds = now.getSeconds();
        var ampm = hours >= 12 ? 'PM' : 'AM';

        // Convert 24h to 12h clock
        var displayHours = hours % 12;
        displayHours = displayHours ? displayHours : 12; // 0 should be 12
        var displayMinutes = minutes < 10 ? '0' + minutes : minutes;
        var displaySeconds = seconds < 10 ? '0' + seconds : seconds;

        // Digital Clock display
        if (clockEl) {
            clockEl.textContent = displayHours + ":" + displayMinutes + ":" + displaySeconds + " " + ampm;
        }

        // Time-based Greetings
        if (greetingEl) {
            var greetingText = "Welcome!";
            if (hours >= 5 && hours < 12) {
                greetingText = "Good Morning!";
            } else if (hours >= 12 && hours < 17) {
                greetingText = "Good Afternoon!";
            } else if (hours >= 17 && hours < 22) {
                greetingText = "Good Evening!";
            } else {
                greetingText = "Good Night!";
            }
            greetingEl.textContent = greetingText;
        }

        // Date Display
        if (dateEl) {
            var options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
            dateEl.textContent = now.toLocaleDateString('en-US', options);
        }
    }

    // --- Scroll to Top Button ---
    function initScrollToTop() {
        var scrollTopBtn = document.getElementById("scroll-top-btn");
        if (!scrollTopBtn) return;

        window.addEventListener("scroll", function () {
            if (window.pageYOffset > 300) {
                scrollTopBtn.style.display = "flex";
            } else {
                scrollTopBtn.style.display = "none";
            }
        });

        scrollTopBtn.addEventListener("click", function () {
            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });
        });
    }

    // --- Dynamic Club List (Add / Delete Operations) ---
    function initClubList() {
        var addClubBtn = document.getElementById("add-club-btn");
        var clubInput = document.getElementById("new-club-input");

        renderClubs();

        if (addClubBtn && clubInput) {
            addClubBtn.addEventListener("click", function () {
                var newClub = clubInput.value.trim();
                if (newClub.length > 0) {
                    addClub(newClub);
                    clubInput.value = "";
                } else {
                    alert("Please type a valid club name.");
                }
            });

            // Allow adding with Enter key
            clubInput.addEventListener("keyup", function (event) {
                if (event.key === "Enter") {
                    addClubBtn.click();
                }
            });
        }
    }

    function renderClubs() {
        var listContainer = document.getElementById("club-list");
        if (!listContainer) return;

        listContainer.innerHTML = ""; // Clear existing

        for (var i = 0; i < clubs.length; i++) {
            var clubItem = document.createElement("div");
            clubItem.className = "club-item";
            
            var textSpan = document.createElement("span");
            textSpan.textContent = clubs[i];
            
            var deleteBtn = document.createElement("button");
            deleteBtn.className = "btn btn-danger btn-sm";
            deleteBtn.style.padding = "4px 8px";
            deleteBtn.style.fontSize = "0.8rem";
            deleteBtn.style.margin = "0";
            deleteBtn.textContent = "Delete";
            
            // ES5 closure to bind correct index for deletion
            (function (index) {
                deleteBtn.addEventListener("click", function () {
                    deleteClub(index);
                });
            })(i);

            clubItem.appendChild(textSpan);
            clubItem.appendChild(deleteBtn);
            listContainer.appendChild(clubItem);
        }
    }

    function addClub(clubName) {
        clubs.push(clubName);
        renderClubs();
    }

    function deleteClub(index) {
        clubs.splice(index, 1);
        renderClubs();
    }

    // --- Form validation and Processing ---
    function initAdmissionForm() {
        var form = document.getElementById("registration-form");
        if (!form) return;

        var nameInput = document.getElementById("student-name");
        var processedNameBox = document.getElementById("processed-name-box");

        // Keyup event for live string processing (String Operations Requirement)
        if (nameInput && processedNameBox) {
            nameInput.addEventListener("keyup", function () {
                var rawValue = nameInput.value;
                var trimmedValue = rawValue.trim();
                var uppercaseValue = trimmedValue.toUpperCase();
                
                if (trimmedValue.length > 0) {
                    processedNameBox.style.display = "block";
                    processedNameBox.textContent = "Processed Display Name: " + uppercaseValue + " (Length: " + uppercaseValue.length + ")";
                } else {
                    processedNameBox.style.display = "none";
                }
            });
        }

        // DOB field change to live calculate age
        var dobInput = document.getElementById("dob");
        var ageResultBox = document.getElementById("age-result-box");
        if (dobInput && ageResultBox) {
            dobInput.addEventListener("change", function () {
                var dobVal = dobInput.value;
                if (dobVal) {
                    var ageResult = calculateAge(dobVal);
                    ageResultBox.style.display = "block";
                    ageResultBox.textContent = ageResult.message;
                    
                    if (ageResult.eligible) {
                        ageResultBox.style.color = "#065f46"; // Green color
                        ageResultBox.style.borderColor = "#a7f3d0";
                        ageResultBox.style.backgroundColor = "#d1fae5";
                    } else {
                        ageResultBox.style.color = "#dc2626"; // Red color
                        ageResultBox.style.borderColor = "#fca5a5";
                        ageResultBox.style.backgroundColor = "#fee2e2";
                    }
                } else {
                    ageResultBox.style.display = "none";
                }
            });
        }

        // Form Submit Handler
        form.addEventListener("submit", function (e) {
            e.preventDefault();
            
            // Remove previous error classes
            var formGroups = form.querySelectorAll(".form-group");
            for (var k = 0; k < formGroups.length; k++) {
                formGroups[k].classList.remove("has-error");
            }

            var isValid = true;

            // Elements validation checks
            var sName = document.getElementById("student-name");
            var fName = document.getElementById("father-name");
            var mName = document.getElementById("mother-name");
            var dob = document.getElementById("dob");
            var genderChecked = form.querySelector('input[name="gender"]:checked');
            var bloodGroup = document.getElementById("blood-group");
            var studentClass = document.getElementById("student-class");
            var section = document.getElementById("section");
            var phone = document.getElementById("phone");
            var email = document.getElementById("email");
            var address = document.getElementById("address");
            var password = document.getElementById("password");
            var confirmPassword = document.getElementById("confirm-password");

            // Helper to flag errors
            function markInvalid(element, messageId, messageText) {
                isValid = false;
                var group = element.closest(".form-group");
                if (group) {
                    group.classList.add("has-error");
                    var errorEl = group.querySelector(".error-msg");
                    if (errorEl) {
                        errorEl.textContent = messageText;
                    }
                }
            }

            // 10. Form Validation Rules
            
            // Empty Checks
            if (!sName.value.trim()) markInvalid(sName, "err-student-name", "Student name is required.");
            if (!fName.value.trim()) markInvalid(fName, "err-father-name", "Father's name is required.");
            if (!mName.value.trim()) markInvalid(mName, "err-mother-name", "Mother's name is required.");
            if (!dob.value) markInvalid(dob, "err-dob", "Date of birth is required.");
            if (!studentClass.value.trim()) markInvalid(studentClass, "err-class", "Class is required.");
            if (!section.value.trim()) markInvalid(section, "err-section", "Section is required.");
            if (!address.value.trim()) markInvalid(address, "err-address", "Address is required.");

            // Radio Button Validation
            if (!genderChecked) {
                isValid = false;
                var genderGroup = document.querySelector('input[name="gender"]').closest(".form-group");
                if (genderGroup) {
                    genderGroup.classList.add("has-error");
                    var genderErr = genderGroup.querySelector(".error-msg");
                    if (genderErr) genderErr.textContent = "Please select gender.";
                }
            }

            // Email Format Check
            var emailVal = email.value.trim();
            var emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
            if (!emailVal) {
                markInvalid(email, "err-email", "Email is required.");
            } else if (!emailRegex.test(emailVal)) {
                markInvalid(email, "err-email", "Please enter a valid email format.");
            }

            // Phone Length Check
            var phoneVal = phone.value.trim();
            if (!phoneVal) {
                markInvalid(phone, "err-phone", "Phone number is required.");
            } else if (phoneVal.length < 11 || phoneVal.length > 15) {
                markInvalid(phone, "err-phone", "Phone number must be between 11 and 15 digits.");
            }

            // Password Length Check
            var passVal = password.value;
            if (!passVal) {
                markInvalid(password, "err-password", "Password is required.");
            } else if (passVal.length < 6) {
                markInvalid(password, "err-password", "Password must be at least 6 characters.");
            }

            // Password Confirmation Check
            var confirmVal = confirmPassword.value;
            if (!confirmVal) {
                markInvalid(confirmPassword, "err-confirm-password", "Please confirm your password.");
            } else if (passVal !== confirmVal) {
                markInvalid(confirmPassword, "err-confirm-password", "Passwords do not match.");
            }

            // Age Eligibility Check
            if (dob.value) {
                var ageResult = calculateAge(dob.value);
                if (!ageResult.eligible) {
                    markInvalid(dob, "err-dob", "Not Eligible for Admission: Age must be 5 years or older.");
                }
            }

            if (isValid) {
                // Success action
                var successAlert = document.getElementById("success-alert");
                if (successAlert) {
                    successAlert.style.display = "block";
                    successAlert.textContent = "Registration Form for " + sName.value.trim().toUpperCase() + " submitted successfully!";
                    window.scrollTo({ top: 0, behavior: "smooth" });
                }
                clearForm();
            }
        });

        // Form Reset Actions
        var resetBtn = form.querySelector('button[type="reset"]');
        if (resetBtn) {
            resetBtn.addEventListener("click", function (e) {
                e.preventDefault();
                clearForm();
            });
        }
    }

    // Function to calculate age (Function Requirement)
    function calculateAge(dobString) {
        var birthDate = new Date(dobString);
        var today = new Date();
        
        var birthYear = birthDate.getFullYear();
        var currentYr = today.getFullYear();
        
        // Type Casting (Convert to Number)
        var numericBirthYear = Number(birthYear);
        var numericCurrentYear = Number(currentYr);
        
        var age = numericCurrentYear - numericBirthYear;
        
        // Adjust for month/day
        var m = today.getMonth() - birthDate.getMonth();
        if (m < 0 || (m === 0 && today.getDate() < birthDate.getDate())) {
            age--;
        }

        // Conditional checks
        if (age < 5) {
            return { eligible: false, age: age, message: "Not Eligible for Admission (Age: " + age + " is less than 5)" };
        } else {
            return { eligible: true, age: age, message: "Eligible for Admission (Age: " + age + ")" };
        }
    }

    // Clear form function (Function Requirement)
    function clearForm() {
        var form = document.getElementById("registration-form");
        if (!form) return;
        
        form.reset();
        
        // Remove error classes
        var formGroups = form.querySelectorAll(".form-group");
        for (var k = 0; k < formGroups.length; k++) {
            formGroups[k].classList.remove("has-error");
        }

        var ageBox = document.getElementById("age-result-box");
        if (ageBox) ageBox.style.display = "none";

        var nameBox = document.getElementById("processed-name-box");
        if (nameBox) nameBox.style.display = "none";
    }

    // Welcome Show alert function (Function Requirement)
    function showWelcome() {
        alert("Welcome to " + schoolName + "! Elevating education since 2005.");
    }

    // Make showWelcome available globally for the index.html button
    window.showWelcomeAlert = showWelcome;

    // --- Mouseover / Dynamic Interactions ---
    function initMouseOverEffects() {
        var titleEl = document.getElementById("school-name");
        if (titleEl) {
            // Mouseover listener
            titleEl.addEventListener("mouseover", function () {
                titleEl.style.color = "#0f766e"; // Change to Teal on hover
                titleEl.style.transform = "scale(1.05)";
                titleEl.style.transition = "all 0.2s ease";
            });

            titleEl.addEventListener("mouseout", function () {
                titleEl.style.color = ""; // Reverts to CSS default
                titleEl.style.transform = "";
            });
        }

        // Dynamic Operations: Update Welcome text
        var updateWelcomeBtn = document.getElementById("update-welcome-btn");
        var welcomeMsgText = document.getElementById("welcome-message-text");
        if (updateWelcomeBtn && welcomeMsgText) {
            updateWelcomeBtn.addEventListener("click", function () {
                welcomeMsgText.innerHTML = "<strong>Update:</strong> Registration is now open for the session " + currentYear + "! Reserve your seat today.";
                welcomeMsgText.style.color = "#0f766e";
            });
        }

        // Dynamic Operations: Change image dynamically
        var bannerImg = document.getElementById("home-banner-img");
        var swapBannerBtn = document.getElementById("swap-banner-btn");
        if (bannerImg && swapBannerBtn) {
            var bannerState = 1;
            swapBannerBtn.addEventListener("click", function () {
                if (bannerState === 1) {
                    bannerImg.src = "images/banner.jpeg"; // swaps to teacher portrait as secondary view
                    bannerState = 2;
                    swapBannerBtn.textContent = "Revert Banner Image";
                } else {
                    bannerImg.src = "images/campus1.jpg";
                    bannerState = 1;
                    swapBannerBtn.textContent = "Change Banner Image";
                }
            });
        }
    }

})();
