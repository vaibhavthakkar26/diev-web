"use client";
import React, { useEffect, useRef } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { X, User, Mail, Phone, Car } from "lucide-react";
import Button from "../ui/Button";

interface BookDriveProps {
  isOpen: boolean;
  onClose: () => void;
}

interface BookDriveFormValues {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  dateOfBirth: string;
  licenseNumber: string;
  vehicleModel: string;
}

const initialValues: BookDriveFormValues = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  dateOfBirth: "",
  licenseNumber: "",
  vehicleModel: "",
};

const vehicleModels = ["Appro", "Cado", "Grace", "Skyhawk", "Max White"];

function BookDrive({ isOpen, onClose }: BookDriveProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const formik = useFormik<BookDriveFormValues>({
    initialValues,
    validationSchema: Yup.object({
      firstName: Yup.string()
        .min(2, "First name must be at least 2 characters")
        .required("First name is required"),
      lastName: Yup.string()
        .min(2, "Last name must be at least 2 characters")
        .required("Last name is required"),
      email: Yup.string()
        .email("Please enter a valid email address")
        .required("Email is required"),
      phone: Yup.string()
        .matches(/^[+]?[\d\s\-()]{10,}$/, "Please enter a valid phone number")
        .required("Phone number is required"),
      vehicleModel: Yup.string().required("Please select a vehicle model"),
    }),
    onSubmit: async (values, { setSubmitting }) => {
      try {
        const response = await fetch("/api/book-drive", {
          method: "POST",
          headers: {
            "Content-Type": "application/json",
          },
          body: JSON.stringify({
            firstName: values.firstName,
            lastName: values.lastName,
            email: values.email,
            phone: values.phone,
            vehicleModel: values.vehicleModel,
          }),
        });

        const data = await response.json();
        console.log(data, 'data');
        if (data.success) {
          alert("Test drive booked successfully!");
          formik.resetForm();
          handleClose();
        } else {
          alert(data.message || "Something went wrong. Please try again.");
        }
      } catch (error) {
        console.error("Error submitting test drive form:", error);
        alert("An error occurred. Please try again later.");
      } finally {
        setSubmitting(false);
      }
    },
  });

  // Handle modal effects
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      modalRef.current?.focus();
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
    };
  }, [isOpen]);

  // Handle escape key
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        handleClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
    };
  }, [isOpen]);

  const handleClose = () => {
    formik.resetForm();
    onClose();
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      handleClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="book-drive-modal-title"
    >
      <div
        ref={modalRef}
        className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col"
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="relative bg-gradient-to-r from-blue-50 to-white border-b border-gray-100 p-6">
          <button
            className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
            onClick={handleClose}
            aria-label="Close modal"
          >
            <X size={20} />
          </button>

          <div className="pr-12">
            <h2
              id="book-drive-modal-title"
              className="text-2xl font-bold text-gray-900 mb-2"
            >
              Book Your Test Drive
            </h2>
            <p className="text-gray-600">
              Please fill in your details to book a test drive
            </p>
          </div>
        </div>

        <form onSubmit={formik.handleSubmit} className="flex-1 flex flex-col">
          {/* Content */}
          <div className="flex-1 overflow-y-auto p-6">
            <div className="space-y-6">
              <div>
                <label className="block text-sm font-semibold text-gray-700 mb-2">
                  <Car className="inline w-4 h-4 mr-1" />
                  Vehicle Model
                </label>
                <select
                  name="vehicleModel"
                  onChange={formik.handleChange}
                  onBlur={formik.handleBlur}
                  value={formik.values.vehicleModel}
                  className={`w-full px-4 py-3 border text-black rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                    formik.touched.vehicleModel && formik.errors.vehicleModel
                      ? "border-red-300 bg-red-50"
                      : "border-gray-300 hover:border-gray-400"
                  }`}
                >
                  <option value="">Select a vehicle model</option>
                  {vehicleModels.map((model) => (
                    <option key={model} value={model}>
                      {model}
                    </option>
                  ))}
                </select>
                {formik.touched.vehicleModel && formik.errors.vehicleModel && (
                  <p className="text-red-600 text-sm mt-1">
                    {formik.errors.vehicleModel}
                  </p>
                )}
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <User className="inline w-4 h-4 mr-1" />
                    First Name
                  </label>
                  <input
                    type="text"
                    name="firstName"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.firstName}
                    className={`w-full px-4 py-3 border text-black rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      formik.touched.firstName && formik.errors.firstName
                        ? "border-red-300 bg-red-50"
                        : "border-gray-300 hover:border-gray-400"
                    }`}
                    placeholder="Enter your first name"
                  />
                  {formik.touched.firstName && formik.errors.firstName && (
                    <p className="text-red-600 text-sm mt-1">
                      {formik.errors.firstName}
                    </p>
                  )}
                </div>

                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <User className="inline w-4 h-4 mr-1" />
                    Last Name
                  </label>
                  <input
                    type="text"
                    name="lastName"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.lastName}
                    className={`w-full px-4 py-3 border text-black rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      formik.touched.lastName && formik.errors.lastName
                        ? "border-red-300 bg-red-50"
                        : "border-gray-300 hover:border-gray-400"
                    }`}
                    placeholder="Enter your last name"
                  />
                  {formik.touched.lastName && formik.errors.lastName && (
                    <p className="text-red-600 text-sm mt-1">
                      {formik.errors.lastName}
                    </p>
                  )}
                </div>
              </div>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <Mail className="inline w-4 h-4 mr-1" />
                    Email Address
                  </label>
                  <input
                    type="email"
                    name="email"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.email}
                    className={`w-full px-4 py-3 border text-black rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      formik.touched.email && formik.errors.email
                        ? "border-red-300 bg-red-50"
                        : "border-gray-300 hover:border-gray-400"
                    }`}
                    placeholder="Enter your email address"
                  />
                  {formik.touched.email && formik.errors.email && (
                    <p className="text-red-600 text-sm mt-1">
                      {formik.errors.email}
                    </p>
                  )}
                </div>
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    <Phone className="inline w-4 h-4 mr-1" />
                    Phone Number
                  </label>
                  <input
                    type="tel"
                    name="phone"
                    onChange={formik.handleChange}
                    onBlur={formik.handleBlur}
                    value={formik.values.phone}
                    className={`w-full px-4 py-3 border text-black rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent ${
                      formik.touched.phone && formik.errors.phone
                        ? "border-red-300 bg-red-50"
                        : "border-gray-300 hover:border-gray-400"
                    }`}
                    placeholder="Enter your phone number"
                  />
                  {formik.touched.phone && formik.errors.phone && (
                    <p className="text-red-600 text-sm mt-1">
                      {formik.errors.phone}
                    </p>
                  )}
                </div>
              </div>
            </div>
          </div>

          {/* Footer - now inside the form */}
          <div className="border-t border-gray-100 bg-gray-50 p-6">
            <div className="flex justify-end gap-2 sm:gap-3 w-full sm:w-auto">
              <Button
                variant="outline"
                size="sm"
                onClick={handleClose}
                className="flex-1 sm:flex-none"
                type="button"
              >
                Close
              </Button>
              <Button
                variant="primary"
                size="sm"
                className="flex-1 sm:flex-none"
                type="submit"
                disabled={formik.isSubmitting}
              >
                {formik.isSubmitting ? "Submitting..." : "Submit"}
              </Button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
}

export default BookDrive;