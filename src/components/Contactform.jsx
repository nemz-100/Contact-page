import { useState } from "react";

export default function Contactform() {
  const [form, setForm] = useState(
    { fullName: "", email: "", phone: "", message: "" },
  );

  
  function handleChange(e){
    setForm({...form, [e.target.name]: e.target.value})
  }
  
  return (
   
  <div className=" shadow-lg rounded-xl p-10 h-140 bg-gray-50 w-full">
    <form className="flex flex-col gap-5">
      <input
        name="fullName"
        placeholder="Full Name"
        className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-400"
        onChange={handleChange}
      />

      <input
        name="email"
        placeholder="Email Address"
        className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-400"
        onChange={handleChange}
      />

      <div>
        <input
          name="phone"
          placeholder="Phone Number"
          className="w-full p-3 rounded-lg border border-red-400 focus:outline-none focus:ring-2 focus:ring-red-400"
          onChange={handleChange}
        />
        <p className="text-red-500 text-xs mt-1">Enter a valid number</p>
      </div>

      <textarea
        name="message"
        placeholder="Message"
        rows="5"
        className="w-full p-3 rounded-lg border border-gray-300 focus:outline-none focus:ring-2 focus:ring-orange-400"
        onChange={handleChange}
      />

      <button className="bg-orange-400 hover:bg-orange-500 text-white py-3 rounded-xl transition">
        Submit
      </button>
    </form>
  </div>

  );
}
