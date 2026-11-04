import { useState } from "react";
import { supabase } from "../../lib/supabase";
interface EnquiryFormProps {
  selectedRoom?: string;
  onClose?: () => void;
}

export const EnquiryForm = ({
  selectedRoom = "",
  onClose,
}: EnquiryFormProps) => {
  const [formData, setFormData] = useState({
    full_name: "",
    phone: "",
    email: "",
    room_type: selectedRoom,
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    try {
      const { error } = await supabase.from("enquiries").insert([
        {
          full_name: formData.full_name.trim(),
          phone: formData.phone.trim(),
          email: formData.email.trim() || null,
          room_type: formData.room_type,
          message: formData.message.trim() || null,
        },
      ]);

      if (error) {
        console.error("Supabase insert error:", error);
        alert("Failed to submit enquiry: " + error.message);
        return;
      }

      alert("Your enquiry has been submitted successfully!");

      setFormData({
        full_name: "",
        phone: "",
        email: "",
        room_type: "",
        message: "",
      });

      onClose?.();
    } catch (error) {
      console.error("Unexpected error:", error);
      alert("Something went wrong. Please try again.");
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div className="relative w-full max-w-[500px] rounded-2xl bg-white p-6 shadow-xl">
        <button
          type="button"
          onClick={onClose}
          className="absolute right-4 top-3 text-2xl text-gray-500 hover:text-black"
        >
          &times;
        </button>

        <h2 className="mb-2 text-2xl font-bold text-gray-900">
          Send an Enquiry
        </h2>

        <p className="mb-6 text-sm text-gray-500">
          Fill in your details and our team will contact you.
        </p>

        <form onSubmit={handleSubmit} className="flex flex-col gap-4">
          <input
            type="text"
            name="full_name"
            placeholder="Full Name"
            value={formData.full_name}
            onChange={handleChange}
            required
            className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-orange-500"
          />

          <input
            type="tel"
            name="phone"
            placeholder="Phone Number"
            value={formData.phone}
            onChange={handleChange}
            required
            className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-orange-500"
          />

          <input
            type="email"
            name="email"
            placeholder="Email Address (Optional)"
            value={formData.email}
            onChange={handleChange}
            className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-orange-500"
          />

          <select
            name="room_type"
            value={formData.room_type}
            onChange={handleChange}
            required
            className="w-full rounded-lg border border-gray-300 p-3 outline-none focus:border-orange-500"
          >
            <option value="">Select Room Type</option>
            <option value="Single Seater">Single Seater</option>
            <option value="Two Sharing">Two Sharing</option>
            <option value="Three Sharing">Three Sharing</option>
            <option value="Four Sharing">Four Sharing</option>
          </select>

          <textarea
            name="message"
            placeholder="Your Message (Optional)"
            value={formData.message}
            onChange={handleChange}
            rows={3}
            className="w-full resize-none rounded-lg border border-gray-300 p-3 outline-none focus:border-orange-500"
          />

          <button
            type="submit"
            className="w-full rounded-lg bg-orange-500 p-3 font-semibold text-white transition-colors hover:bg-orange-600"
          >
             Submit Enquiry
          </button>
        </form>
      </div>    
    </div>
  );
};
