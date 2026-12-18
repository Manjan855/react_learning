import { useState } from "react";

const INITIAL_STATE = {
  name: "",
  email: "",
  message: "",
};

const MAX_CHARS = 500;

const validateForm = (values) => {
  const errors = {};

  if (!values.name.trim()) {
    errors.name = "Full name is required.";
  } else if (values.name.trim().length < 2) {
    errors.name = "Name must be at least 2 characters.";
  }

  if (!values.email.trim()) {
    errors.email = "Email address is required.";
  } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email)) {
    errors.email = "Please enter a valid email address.";
  }

  if (!values.message.trim()) {
    errors.message = "Message cannot be empty.";
  } else if (values.message.trim().length < 10) {
    errors.message = "Message must be at least 10 characters.";
  }

  return errors;
};

export default function ContactForm() {
  const [formData, setFormData] = useState(INITIAL_STATE);
  const [errors, setErrors] = useState({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;

    if (name === "message" && value.length > MAX_CHARS) return;

    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: "" }));
    }
  };

  // const handleSubmit = async (e) => {
  //   e.preventDefault();
  //   setIsSuccess(false);

  //   const validationErrors = validateForm(formData);
  //   if (Object.keys(validationErrors).length > 0) {
  //     setErrors(validationErrors);
  //     return;
  //   }

  //   setErrors({});
  //   setIsSubmitting(true);

  //   try {
  //     // Simulate an API request
  //     await new Promise((resolve) => setTimeout(resolve, 1000));
  //     console.log("Form submitted:", formData);

  //     setIsSuccess(true);
  //     setFormData(INITIAL_STATE);
  //   } catch (err) {
  //     setErrors({ form: "Something went wrong. Please try again." });
  //   } finally {
  //     setIsSubmitting(false);
  //   }
  // };

  return (
    <div className="w-full max-w-md rounded-xl border border-zinc-800 bg-zinc-900/90 p-6 shadow-2xl sm:p-8">
      <div className="mb-6">
        <h2 className="text-xl font-semibold tracking-tight text-zinc-100">
          Get in Touch
        </h2>
        <p className="mt-1 text-sm text-zinc-400">
          Fill out the form below and we will get back to you shortly.
        </p>
      </div>

      {isSuccess && (
        <div className="mb-5 rounded-lg border border-emerald-500/30 bg-emerald-500/10 px-4 py-3 text-sm text-emerald-400">
          Message sent successfully. We will reply soon.
        </div>
      )}

      {errors.form && (
        <div className="mb-5 rounded-lg border border-red-500/30 bg-red-500/10 px-4 py-3 text-sm text-red-400">
          {errors.form}
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="space-y-4">
        {/* Name Field */}
        <div>
          <label
            htmlFor="name"
            className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-zinc-400"
          >
            Name
          </label>
          <input
            type="text"
            id="name"
            name="name"
            value={formData.name}
            onChange={handleChange}
            placeholder="Jane Doe"
            className={`w-full rounded-lg border bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 transition-colors focus:outline-none ${
              errors.name
                ? "border-red-500 focus:border-red-500"
                : "border-zinc-800 focus:border-zinc-500"
            }`}
          />
          {errors.name && (
            <p className="mt-1.5 text-xs text-red-400">{errors.name}</p>
          )}
        </div>

        {/* Email Field */}
        <div>
          <label
            htmlFor="email"
            className="mb-1.5 block text-xs font-medium uppercase tracking-wider text-zinc-400"
          >
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleChange}
            placeholder="jane@example.com"
            className={`w-full rounded-lg border bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 transition-colors focus:outline-none ${
              errors.email
                ? "border-red-500 focus:border-red-500"
                : "border-zinc-800 focus:border-zinc-500"
            }`}
          />
          {errors.email && (
            <p className="mt-1.5 text-xs text-red-400">{errors.email}</p>
          )}
        </div>

        {/* Message Field */}
        <div>
          <div className="mb-1.5 flex items-center justify-between">
            <label
              htmlFor="message"
              className="block text-xs font-medium uppercase tracking-wider text-zinc-400"
            >
              Message
            </label>
            <span className="text-xs text-zinc-500">
              {formData.message.length}/{MAX_CHARS}
            </span>
          </div>
          <textarea
            id="message"
            name="message"
            rows="4"
            value={formData.message}
            onChange={handleChange}
            placeholder="Tell us about your project..."
            className={`w-full resize-none rounded-lg border bg-zinc-950 px-3.5 py-2.5 text-sm text-zinc-100 placeholder-zinc-600 transition-colors focus:outline-none ${
              errors.message
                ? "border-red-500 focus:border-red-500"
                : "border-zinc-800 focus:border-zinc-500"
            }`}
          />
          {errors.message && (
            <p className="mt-1.5 text-xs text-red-400">{errors.message}</p>
          )}
        </div>

        {/* Submit Button */}
        {/* <button
          type="submit"
          disabled={isSubmitting}
          className="mt-2 w-full rounded-lg bg-zinc-100 px-4 py-2.5 text-sm font-medium text-zinc-950 transition-all hover:bg-zinc-200 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-50"
        >
          {isSubmitting ? "Sending..." : "Send Message"}
        </button> */}
      </form>
    </div>
  );
}
