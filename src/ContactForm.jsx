import React, { useRef, useState } from "react";
import emailjs from "@emailjs/browser";

export default function ContactForm() {
  const formRef = useRef(null);
  const [status, setStatus] = useState({ loading: false, success: null, message: "" });

  const sendEmail = async (e) => {
    e.preventDefault();
    if (status.loading) return;

    setStatus({ loading: true, success: null, message: "" });

    const serviceId = process.env.REACT_APP_EMAILJS_SERVICE_ID;
    const templateId = process.env.REACT_APP_EMAILJS_TEMPLATE_ID;
    const publicKey = process.env.REACT_APP_EMAILJS_PUBLIC_KEY;

    if (!serviceId || !templateId || !publicKey) {
      setStatus({ loading: false, success: false, message: "Missing EmailJS config. Check .env file." });
      return;
    }

    try {
      await emailjs.sendForm(serviceId, templateId, formRef.current, publicKey);
      setStatus({ loading: false, success: true, message: "✅ Message sent!" });
      formRef.current.reset();
    } catch (err) {
      console.error("EmailJS error:", err);
      setStatus({ loading: false, success: false, message: "❌ Failed to send message." });
    }
  };

  return (
    <div style={{ display: "flex", justifyContent: "center", marginTop: "50px" }}>
      <form ref={formRef} onSubmit={sendEmail} style={{ width: "300px", display: "flex", flexDirection: "column", gap: "10px" }}>
        <h2>Contact Us</h2>

        <input type="text" name="user_name" placeholder="Your Name" required />
        <input type="email" name="user_email" placeholder="Your Email" required />
        <textarea name="message" placeholder="Your Message" rows="5" required />

        <button type="submit" disabled={status.loading}>
          {status.loading ? "Sending..." : "Send"}
        </button>

        {status.success === true && <p style={{ color: "green" }}>{status.message}</p>}
        {status.success === false && <p style={{ color: "red" }}>{status.message}</p>}
      </form>
    </div>
  );
}
