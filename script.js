// Replace with your deployed Google Apps Script Web App URL
const SCRIPT_URL = "https://script.google.com/macros/s/YOUR_SCRIPT_ID/exec";
// Replace with your supervisor WhatsApp number (international format, no +)
const SUPERVISOR_WHATSAPP = "966500000000";

const translations = {
  en: {
    title: "Driver Zone & Shift Portal",
    subtitle: "Select your preferred zone and daily shift to register on the fleet roster.",
    fullNameLabel: "Full Name",
    idLabel: "ID / Iqama Number (10 digits)",
    mobileLabel: "Mobile Number (05XXXXXXXX)",
    zoneLabel: "Preferred Zone",
    selectZone: "-- Select Zone --",
    shiftLabel: "Daily Shift",
    selectShift: "-- Select Shift --",
    submitBtn: "Submit Registration",
    whatsappBtn: "Send Confirmation via WhatsApp",
    toggleText: "العربية",
    successMsg: "Registration saved successfully! You can now send your summary on WhatsApp.",
    demoMsg: "Demo mode: Form validated! Connect your Google Apps Script URL in script.js to save to Google Sheets.",
    errName: "Please enter a valid full name (at least 3 characters).",
    errId: "ID / Iqama must be exactly 10 digits.",
    errMobile: "Mobile number must start with 05 and be 10 digits.",
    errSelect: "Please select an option."
  },
  ar: {
    title: "بوابة تسجيل المناطق والمناوبات",
    subtitle: "اختر المنطقة والمناوبة اليومية للتسجيل في جدول الأسطول.",
    fullNameLabel: "الاسم الكامل",
    idLabel: "رقم الهوية / الإقامة (10 أرقام)",
    mobileLabel: "رقم الجوال (05XXXXXXXX)",
    zoneLabel: "المنطقة المفضلة",
    selectZone: "-- اختر المنطقة --",
    shiftLabel: "المناوبة اليومية",
    selectShift: "-- اختر المناوبة --",
    submitBtn: "إرسال التسجيل",
    whatsappBtn: "إرسال التأكيد عبر واتساب",
    toggleText: "English",
    successMsg: "تم حفظ التسجيل بنجاح! يمكنك الآن إرسال ملخصك عبر واتساب.",
    demoMsg: "وضع التجربة: البيانات صحيحة! اربط رابط Google Apps Script في script.js للحفظ في Google Sheets.",
    errName: "يرجى إدخال الاسم الكامل بشكل صحيح (3 أحرف على الأقل).",
    errId: "يجب أن يتكون رقم الهوية / الإقامة من 10 أرقام بالضبط.",
    errMobile: "يجب أن يبدأ رقم الجوال بـ 05 ويتكون من 10 أرقام.",
    errSelect: "يرجى اختيار أحد الخيارات."
  }
};

let currentLang = "en";

document.getElementById("langToggle").addEventListener("click", () => {
  currentLang = currentLang === "en" ? "ar" : "en";
  document.documentElement.lang = currentLang;
  document.documentElement.dir = currentLang === "ar" ? "rtl" : "ltr";

  document.querySelectorAll("[data-i18n]").forEach((el) => {
    const key = el.getAttribute("data-i18n");
    el.textContent = translations[currentLang][key];
  });
  document.getElementById("langToggle").textContent = translations[currentLang].toggleText;
});

function clearErrors() {
  document.querySelectorAll(".error").forEach((el) => (el.textContent = ""));
}

document.getElementById("registrationForm").addEventListener("submit", async (e) => {
  e.preventDefault();
  clearErrors();

  const t = translations[currentLang];
  const fullName = document.getElementById("fullName").value.trim();
  const nationalId = document.getElementById("nationalId").value.trim();
  const mobile = document.getElementById("mobile").value.trim();
  const zone = document.getElementById("zone").value;
  const shift = document.getElementById("shift").value;

  let isValid = true;
  if (fullName.length < 3) {
    document.getElementById("fullNameError").textContent = t.errName;
    isValid = false;
  }
  if (!/^\d{10}$/.test(nationalId)) {
    document.getElementById("idError").textContent = t.errId;
    isValid = false;
  }
  if (!/^05\d{8}$/.test(mobile)) {
    document.getElementById("mobileError").textContent = t.errMobile;
    isValid = false;
  }
  if (!zone) {
    document.getElementById("zoneError").textContent = t.errSelect;
    isValid = false;
  }
  if (!shift) {
    document.getElementById("shiftError").textContent = t.errSelect;
    isValid = false;
  }

  if (!isValid) return;

  const statusBox = document.getElementById("statusBox");
  const whatsappLink = document.getElementById("whatsappLink");
  const summaryText =
    `New Shift Registration\n` +
    `Name: ${fullName}\n` +
    `ID: ${nationalId}\n` +
    `Mobile: ${mobile}\n` +
    `Zone: ${zone}\n` +
    `Shift: ${shift}`;

  whatsappLink.href = `https://wa.me/${SUPERVISOR_WHATSAPP}?text=${encodeURIComponent(summaryText)}`;

  if (SCRIPT_URL.includes("YOUR_SCRIPT_ID")) {
    statusBox.textContent = t.demoMsg;
    statusBox.classList.remove("hidden");
    whatsappLink.classList.remove("hidden");
    return;
  }

  try {
    await fetch(SCRIPT_URL, {
      method: "POST",
      mode: "no-cors",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ fullName, nationalId, mobile, zone, shift })
    });
    statusBox.textContent = t.successMsg;
    statusBox.classList.remove("hidden");
    whatsappLink.classList.remove("hidden");
    e.target.reset();
  } catch (err) {
    statusBox.textContent = "Error submitting registration. Please try again.";
    statusBox.classList.remove("hidden");
  }
});
