import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import emailjs from "@emailjs/browser";
import Tilt from "react-parallax-tilt";

import { styles } from "../styles";
import { MenCanvas } from "./canvas";
import { SectionWrapper } from "../hoc";
import { slideIn } from "../utils/motion";
import Toast from "./Toast";

const Contact = () => {
  const formRef = useRef();
  const [form, setForm] = useState({
    name: "",
    email: "",
    message: "",
  });
  const [errors, setErrors] = useState({ name: "", email: "", message: "" });

  const [loading, setLoading] = useState(false);
  const [toast, setToast] = useState({
    isVisible: false,
    message: "",
    type: "success",
  });

  const handleChange = (e) => {
    const { target } = e;
    const { name, value } = target;

    setForm({
      ...form,
      [name]: value,
    });
  };

  const validateForm = () => {
    const newErrors = { name: "", email: "", message: "" };
    let isValid = true;

    // Regular expression to match special characters
    const specialCharRegex = /[^a-zA-Z0-9\s]/;

    // Regular expression to match email addresses
    const emailRegex = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;

    // Check if the name field is empty
    if (form.name.trim() === "") {
      newErrors.name = "Name is required.";
      isValid = false;
    }
    // Check if the name contains special characters
    else if (specialCharRegex.test(form.name)) {
      newErrors.name = "Name should not contain special characters.";
      isValid = false;
    } else if (form.name.length < 3) {
      newErrors.name = "Name should be at least 3 characters long.";
      isValid = false;
    }

    if (form.message.trim() === "") {
      newErrors.message = "Message is required.";
      isValid = false;
    } else if (form.message.trim().length > 1000) {
      newErrors.message = "Message should be less than 1000 characters.";
      isValid = false;
    }

    // Validate the email field
    if (form.email.trim() === "") {
      newErrors.email = "Email is required.";
      isValid = false;
    } else if (!emailRegex.test(form.email)) {
      newErrors.email = "Please enter a valid email address.";
      isValid = false;
    }
    setErrors(newErrors);
    return isValid;
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (!validateForm()) return;

    setLoading(true);

    emailjs
      .send(
        import.meta.env.VITE_APP_EMAILJS_SERVICE_ID,
        import.meta.env.VITE_APP_EMAILJS_TEMPLATE_ID,
        {
          from_name: form.name,
          to_name: "Ayush Agarwal",
          from_email: form.email,
          to_email: "ayushagarwal8126@gmail.com",
          message: form.message,
        },
        import.meta.env.VITE_APP_EMAILJS_PUBLIC_KEY
      )
      .then(
        () => {
          setLoading(false);
          setToast({
            isVisible: true,
            message: "Thank you. I will get back to you as soon as possible.",
            type: "success",
          });

          setForm({
            name: "",
            email: "",
            message: "",
          });
        },
        (error) => {
          setLoading(false);
          console.error("EmailJS send failed:", error?.status, error?.text || error);

          setToast({
            isVisible: true,
            message:
              "Sorry, your message could not be sent. Please try again later or email me directly at ayushagarwal8126@gmail.com.",
            type: "error",
          });
        }
      );
  };

  useEffect(() => {
    if (form.name) setErrors((prev) => ({ ...prev, name: "" }));
    if (form.email) setErrors((prev) => ({ ...prev, email: "" }));
    if (form.message) setErrors((prev) => ({ ...prev, message: "" }));
  }, [form.name, form.email, form.message]);

  return (
    <>
      <Toast
        message={toast.message}
        type={toast.type}
        duration={toast.type === "error" ? 10000 : 4000}
        isVisible={toast.isVisible}
        onClose={() => setToast((prev) => ({ ...prev, isVisible: false }))}
      />
      <div
        className={`xl:mt-12 flex xl:flex-row flex-col-reverse gap-10 overflow-hidden`}
    >
      <motion.div
        variants={slideIn("left", "tween", 0.2, 1)}
        className="flex-[0.75] bg-black-100 p-8 rounded-2xl"
      >
        <p className={styles.sectionSubText}>Get in touch</p>
        <h3 className={styles.sectionHeadText}>Contact.</h3>

        <form
          ref={formRef}
          onSubmit={handleSubmit}
          className="mt-12 flex flex-col gap-8"
        >
          <label className="flex flex-col">
            <span className="text-fg font-medium mb-4">*Your Name</span>
            <input
              type="text"
              name="name"
              value={form.name}
              onChange={handleChange}
              placeholder="What's your good name?"
              className="bg-tertiary py-4 px-6 placeholder:text-secondary text-fg rounded-lg outline-none border-none font-medium"
            />
            {errors.name && (
              <p className="text-red-500 text-lg">{errors.name}</p>
            )}
          </label>
          <label className="flex flex-col">
            <span className="text-fg font-medium mb-4">*Your email</span>
            <input
              type="text"
              name="email"
              value={form.email}
              onChange={handleChange}
              placeholder="What's your web address?"
              className="bg-tertiary py-4 px-6 placeholder:text-secondary text-fg rounded-lg outline-none border-none font-medium"
            />
            {errors.email && (
              <p className="text-red-500 text-lg">{errors.email}</p>
            )}
          </label>
          <label className="flex flex-col">
            <span className="text-fg font-medium mb-4">*Your Message</span>
            <textarea
              rows={7}
              name="message"
              value={form.message}
              onChange={handleChange}
              placeholder="What you want to say?"
              className="bg-tertiary py-4 px-6 placeholder:text-secondary text-fg rounded-lg outline-none border-none font-medium resize-none overflow-y-auto"
            />
            <p className="text-fg text-sm w-full text-right mt-4">
              {form.message.length}/1000 characters left.
            </p>
            {errors.message && (
              <p className="text-red-500 text-lg">{errors.message}</p>
            )}
          </label>
          <Tilt
            tiltMaxAngleX={20}
            tiltMaxAngleY={20}
            scale={1}
            transitionSpeed={450}
            className="flex justify-end"
          >
            {" "}
            <button
              type="submit"
              className="bg-tertiary py-3 px-8 rounded-xl outline-none w-fit text-fg font-bold shadow-md shadow-primary"
            >
              {loading ? "Sending..." : "Send"}
            </button>
          </Tilt>
        </form>
      </motion.div>

      <motion.div
        variants={slideIn("right", "tween", 0.2, 1)}
        className="hidden md:block w-full xl:flex-1 xl:h-auto md:h-[550px]"
      >
        <MenCanvas />
      </motion.div>
      </div>
    </>
  );
};

export default SectionWrapper(Contact, "contact");
