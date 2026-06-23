// registration.js
import { db } from "./firebase-config.js";
import { collection, addDoc, serverTimestamp } from "https://www.gstatic.com/firebasejs/12.14.0/firebase-firestore.js";

// --- Modal ---
function showModal(message) {
  document.getElementById('modal-message').textContent = message;
  document.getElementById('success-modal').classList.add('show');
}

document.getElementById('modal-close').addEventListener('click', () => {
  document.getElementById('success-modal').classList.remove('show');
});


const form = document.querySelector(".reg-body");
const submitBtn = document.querySelector(".submit-btn");

form.addEventListener("submit", async (e) => {
  e.preventDefault();

  // Grab all field values
  const data = {
    firstName:   document.getElementById("fname").value.trim(),
    lastName:    document.getElementById("lname").value.trim(),
    gender:      document.getElementById("gender").value,
    dateOfBirth: document.getElementById("dob").value,
    phone:       document.getElementById("phone").value.trim(),
    email:       document.getElementById("email").value.trim(),
    title:       document.getElementById("title").value,
    department:  document.getElementById("dept").value,
    dateJoined:  document.getElementById("joined").value,
    city:        document.getElementById("location").value.trim(),
    state:       document.getElementById("state").value,
    address:     document.getElementById("address").value.trim(),
    registeredAt: serverTimestamp()
  };

 
  // ✅ ONLY THIS BLOCK CHANGES — replace the old alert() validation with this:
  const errorEl = document.getElementById("form-error");
  if (!data.firstName || !data.lastName || !data.phone || !data.department || !data.email) {
    errorEl.textContent = "Kindly fill in all the information before submitting.";
    errorEl.style.display = "block";
    return;
  }
  errorEl.style.display = "none";
  // ✅ END OF CHANGE

  // Disable button while submitting
  submitBtn.disabled = true;
  submitBtn.textContent = "Submitting...";

  try {
    await addDoc(collection(db, "members"), data);
    showModal("Your registration was successful! Welcome to the workers' registry.");
    form.reset();
  } catch (err) {
    console.error("Firestore error:", err);
    alert("❌ Submission failed. Please try again.");
  } finally {
    submitBtn.disabled = false;
    submitBtn.innerHTML = '<i class="ti ti-circle-check"></i> Submit registration';
  }
});