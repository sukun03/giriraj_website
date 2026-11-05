import { useEffect, useRef, useState } from "react";
import { supabase } from "../../lib/supabase";

interface EnquiryFormProps {
  selectedRoom?: string;
  onClose?: () => void;
}

interface FormData {
  full_name: string;
  phone: string;
  email: string;
  room_type: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormData, string>>;

export const EnquiryForm = ({
  selectedRoom = "",
  onClose,
}: EnquiryFormProps) => {
  const dialogRef = useRef<HTMLDivElement>(null);

  const [formData, setFormData] = useState<FormData>({
    full_name: "",
    phone: "",
    email: "",
    room_type: selectedRoom,
    message: "",
  });

  const [errors, setErrors] = useState<FormErrors>({});
  const [touched, setTouched] = useState<
    Partial<Record<keyof FormData, boolean>>
  >({});
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Focus management and keyboard accessibility
  useEffect(() => {
    const previousFocus =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const dialog = dialogRef.current;

    const firstField = dialog?.querySelector<HTMLElement>(
      "input:not([disabled]), select:not([disabled]), textarea:not([disabled])",
    );

    firstField?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose?.();
        return;
      }

      if (event.key !== "Tab" || !dialog) return;

      const focusable = dialog.querySelectorAll<HTMLElement>(
        'button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])',
      );

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last?.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first?.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      previousFocus?.focus();
    };
  }, [onClose]);

  // Validate individual fields
  const validateField = (name: keyof FormData, value: string): string => {
    const trimmedValue = value.trim();

    switch (name) {
      case "full_name": {
        if (!trimmedValue) {
          return "Full name is required.";
        }

        if (trimmedValue.length < 2) {
          return "Name must contain at least 2 characters.";
        }

        if (trimmedValue.length > 60) {
          return "Name cannot exceed 60 characters.";
        }

        // Allows letters, spaces, hyphens and apostrophes.
        if (
          !/^[\p{L}\p{M}]+(?:[ '\u2019-][\p{L}\p{M}]+)*$/u.test(trimmedValue)
        ) {
          return "Please enter a valid name.";
        }

        return "";
      }

      case "phone": {
        if (!trimmedValue) {
          return "Phone number is required.";
        }

        // Remove spaces, hyphens and brackets.
        let digits = trimmedValue.replace(/[\s\-()]/g, "");

        // Remove optional country code.
        if (digits.startsWith("+91")) {
          digits = digits.slice(3);
        } else if (digits.startsWith("91") && digits.length === 12) {
          digits = digits.slice(2);
        } else if (digits.startsWith("0") && digits.length === 11) {
          digits = digits.slice(1);
        }

        if (!/^[6-9]\d{9}$/.test(digits)) {
          return "Enter a valid 10-digit Indian mobile number.";
        }

        return "";
      }

      case "email": {
        // Email is optional.
        if (!trimmedValue) {
          return "";
        }

        if (trimmedValue.length > 254) {
          return "Email address is too long.";
        }

        const emailRegex =
          /^[a-zA-Z0-9.!#$%&'*+/=?^_`{|}~-]+@[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?(?:\.[a-zA-Z0-9](?:[a-zA-Z0-9-]*[a-zA-Z0-9])?)+$/;

        if (!emailRegex.test(trimmedValue)) {
          return "Please enter a valid email address.";
        }

        return "";
      }

      case "room_type": {
        const validRooms = [
          "Single Seater",
          "Two Sharing",
          "Three Sharing",
          "Four Sharing",
        ];

        if (!trimmedValue) {
          return "Please select a room type.";
        }

        if (!validRooms.includes(trimmedValue)) {
          return "Please select a valid room type.";
        }

        return "";
      }

      case "message": {
        if (trimmedValue.length > 500) {
          return "Message cannot exceed 500 characters.";
        }

        return "";
      }

      default:
        return "";
    }
  };

  // Validate entire form
  const validateForm = (): boolean => {
    const newErrors: FormErrors = {};

    (Object.keys(formData) as Array<keyof FormData>).forEach((key) => {
      const error = validateField(key, formData[key]);

      if (error) {
        newErrors[key] = error;
      }
    });

    setErrors(newErrors);

    // Mark all fields as touched.
    setTouched({
      full_name: true,
      phone: true,
      email: true,
      room_type: true,
      message: true,
    });

    return Object.keys(newErrors).length === 0;
  };

  // Handle input changes
  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    const fieldName = name as keyof FormData;

    setFormData((prev) => ({
      ...prev,
      [fieldName]: value,
    }));

    // Revalidate if the user has already interacted with the field.
    if (touched[fieldName]) {
      setErrors((prev) => ({
        ...prev,
        [fieldName]: validateField(fieldName, value),
      }));
    }
  };

  // Validate when leaving an input
  const handleBlur = (
    e: React.FocusEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >,
  ) => {
    const { name, value } = e.target;
    const fieldName = name as keyof FormData;

    setTouched((prev) => ({
      ...prev,
      [fieldName]: true,
    }));

    setErrors((prev) => ({
      ...prev,
      [fieldName]: validateField(fieldName, value),
    }));
  };

  // Reusable input styling
  const getInputClass = (field: keyof FormData) => `
    w-full rounded-lg border p-3 outline-none transition-colors
    ${
      errors[field] && touched[field]
        ? "border-red-500 focus:border-red-500"
        : "border-gray-300 focus:border-orange-500"
    }
  `;

  // Submit enquiry
  const handleSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (isSubmitting) return;

    // Stop submission if validation fails.
    if (!validateForm()) {
      const firstInvalidField = dialogRef.current?.querySelector<HTMLElement>(
        '[aria-invalid="true"]',
      );

      firstInvalidField?.focus();
      return;
    }

    setIsSubmitting(true);

    try {
      // Normalize phone number before saving.
      let normalizedPhone = formData.phone.replace(/[\s\-()]/g, "");

      if (normalizedPhone.startsWith("+91")) {
        normalizedPhone = normalizedPhone.slice(3);
      } else if (
        normalizedPhone.startsWith("91") &&
        normalizedPhone.length === 12
      ) {
        normalizedPhone = normalizedPhone.slice(2);
      } else if (
        normalizedPhone.startsWith("0") &&
        normalizedPhone.length === 11
      ) {
        normalizedPhone = normalizedPhone.slice(1);
      }

      const { error } = await supabase.from("enquiries").insert([
        {
          full_name: formData.full_name.trim(),
          phone: normalizedPhone,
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

      setErrors({});
      setTouched({});

      onClose?.();
    } catch (error) {
      console.error("Unexpected error:", error);
      alert("Something went wrong. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4">
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="enquiry-heading"
        className="relative w-full max-w-[500px] rounded-2xl bg-white p-6 shadow-xl"
      >
        <button
          type="button"
          aria-label="Close enquiry form"
          onClick={onClose}
          className="absolute right-4 top-3 text-2xl text-gray-500 hover:text-black"
        >
          &times;
        </button>

        <h2
          id="enquiry-heading"
          className="mb-2 text-2xl font-bold text-gray-900"
        >
          Send an Enquiry
        </h2>

        <p className="mb-6 text-sm text-gray-500">
          Fill in your details and our team will contact you.
        </p>

        <form
          onSubmit={handleSubmit}
          noValidate
          className="flex flex-col gap-4"
        >
          {/* Full Name */}
          <div>
            <label className="sr-only" htmlFor="enquiry-full-name">
              Full Name
            </label>

            <input
              id="enquiry-full-name"
              type="text"
              name="full_name"
              placeholder="Full Name"
              value={formData.full_name}
              onChange={handleChange}
              onBlur={handleBlur}
              required
              maxLength={60}
              autoComplete="name"
              aria-invalid={!!(errors.full_name && touched.full_name)}
              aria-describedby="full-name-error"
              className={getInputClass("full_name")}
            />

            {touched.full_name && errors.full_name && (
              <p
                id="full-name-error"
                className="mt-1 text-xs font-medium text-red-500"
                role="alert"
              >
                {errors.full_name}
              </p>
            )}
          </div>

          {/* Phone Number */}
          <div>
            <label className="sr-only" htmlFor="enquiry-phone">
              Phone Number
            </label>

            <input
              id="enquiry-phone"
              type="tel"
              name="phone"
              placeholder="Phone Number"
              value={formData.phone}
              onChange={handleChange}
              onBlur={handleBlur}
              required
              maxLength={15}
              autoComplete="tel"
              inputMode="tel"
              aria-invalid={!!(errors.phone && touched.phone)}
              aria-describedby="phone-error"
              className={getInputClass("phone")}
            />

            {touched.phone && errors.phone && (
              <p
                id="phone-error"
                className="mt-1 text-xs font-medium text-red-500"
                role="alert"
              >
                {errors.phone}
              </p>
            )}
          </div>

          {/* Email */}
          <div>
            <label className="sr-only" htmlFor="enquiry-email">
              Email Address (Optional)
            </label>

            <input
              id="enquiry-email"
              type="email"
              name="email"
              placeholder="Email Address (Optional)"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              maxLength={254}
              autoComplete="email"
              aria-invalid={!!(errors.email && touched.email)}
              aria-describedby="email-error"
              className={getInputClass("email")}
            />

            {touched.email && errors.email && (
              <p
                id="email-error"
                className="mt-1 text-xs font-medium text-red-500"
                role="alert"
              >
                {errors.email}
              </p>
            )}
          </div>

          {/* Room Type */}
          <div>
            <label className="sr-only" htmlFor="enquiry-room-type">
              Room Type
            </label>

            <select
              id="enquiry-room-type"
              name="room_type"
              value={formData.room_type}
              onChange={handleChange}
              onBlur={handleBlur}
              required
              aria-invalid={!!(errors.room_type && touched.room_type)}
              aria-describedby="room-type-error"
              className={getInputClass("room_type")}
            >
              <option value="">Select Room Type</option>
              <option value="Single Seater">Single Seater</option>
              <option value="Two Sharing">Two Sharing</option>
              <option value="Three Sharing">Three Sharing</option>
              <option value="Four Sharing">Four Sharing</option>
            </select>

            {touched.room_type && errors.room_type && (
              <p
                id="room-type-error"
                className="mt-1 text-xs font-medium text-red-500"
                role="alert"
              >
                {errors.room_type}
              </p>
            )}
          </div>

          {/* Message */}
          <div>
            <label className="sr-only" htmlFor="enquiry-message">
              Your Message (Optional)
            </label>

            <textarea
              id="enquiry-message"
              name="message"
              placeholder="Your Message (Optional)"
              value={formData.message}
              onChange={handleChange}
              onBlur={handleBlur}
              rows={3}
              maxLength={500}
              aria-invalid={!!(errors.message && touched.message)}
              aria-describedby="message-error"
              className={`${getInputClass("message")} resize-none`}
            />

            {touched.message && errors.message && (
              <p
                id="message-error"
                className="mt-1 text-xs font-medium text-red-500"
                role="alert"
              >
                {errors.message}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full rounded-lg bg-orange-500 p-3 font-semibold text-white transition-colors hover:bg-orange-600 disabled:cursor-not-allowed disabled:opacity-60"
          >
            {isSubmitting ? "Submitting..." : "Submit Enquiry"}
          </button>
        </form>
      </div>
    </div>
  );
};
