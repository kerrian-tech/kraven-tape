document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("contact-form");
  const statusEl = document.getElementById("contact-status");
  const submitBtn = document.getElementById("contact-submit-btn");

  if (!form || !statusEl || !submitBtn) return;

  function setStatus(message, isError = false) {
    statusEl.textContent = message;
    statusEl.classList.toggle("error", isError);
    statusEl.classList.toggle("success", !isError && !!message);
  }

  form.addEventListener("submit", async (event) => {
    event.preventDefault();
    setStatus("");

    const formData = new FormData(form);
	const turnstileInput = form.querySelector('[name="cf-turnstile-response"]');
	const turnstileToken = turnstileInput ? turnstileInput.value : "";

	

	const payload = {
	  name: (formData.get("name") || "").trim(),
	  email: (formData.get("email") || "").trim(),
	  inquiryType: (formData.get("inquiry-type") || "").trim(),
	  tapeWidth: (formData.get("tape-width") || "").trim(),
	  deviceType: (formData.get("device-type") || "").trim(),
	  message: (formData.get("message") || "").trim(),
	  botField: (formData.get("bot-field") || "").trim(),
	  turnstileToken
	};

    if (payload.botField) {
      setStatus("Submission blocked.", true);
      return;
    }

    if (payload.name.length < 2) {
      setStatus("Please enter your name.", true);
      return;
    }

    if (!payload.email) {
      setStatus("Please enter your email address.", true);
      return;
    }

    if (!payload.inquiryType) {
      setStatus("Please select an inquiry type.", true);
      return;
    }

    if (payload.message.length < 20) {
      setStatus("Please enter a longer message so I can help properly.", true);
      return;
    }

    if (!payload.turnstileToken) {
      setStatus("Please complete the verification check.", true);
      return;
    }

    submitBtn.disabled = true;
    submitBtn.textContent = "Sending...";
    setStatus("Sending...");

    try {
      const response = await fetch("/.netlify/functions/contact-submit", {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(payload)
      });

      let result = {};

      try {
        result = await response.json();
      } catch {
        result = { error: "Invalid server response." };
      }

      if (!response.ok) {
        throw new Error(result.error || "Submission failed.");
      }

      form.reset();

      if (window.turnstile) {
        window.turnstile.reset();
      }

      setStatus("Message sent successfully. I’ll get back to you soon.");
    } catch (error) {
      setStatus(error.message || "Sorry, something went wrong.", true);
    } finally {
      submitBtn.disabled = false;
      submitBtn.textContent = "Send Message";
    }
  });
});