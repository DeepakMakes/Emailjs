import React from "react";
import ContactForm from "./ContactForm";

function App() {
  return (
    <div className="min-h-screen flex items-center justify-center bg-gray-100">
      <div className="bg-white p-8 rounded-2xl shadow-lg w-full max-w-md">
        <h1 className="text-2xl font-bold mb-4">Contact Us</h1>
        <ContactForm />
      </div>
    </div>
  );
}

export default App;
