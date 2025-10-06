"use client";
import React, { useEffect, useRef } from "react";
import { useFormik } from "formik";
import * as Yup from "yup";
import { X, Upload, User, Mail, Phone, FileText } from "lucide-react";

interface JobApplyProps {
  isOpen: boolean;
  onClose: () => void;
}

interface JobFormValues {
  firstName: string;
  lastName: string;
  email: string;
  phone: string;
  resume: File | null;
}

const initialValues: JobFormValues = {
  firstName: "",
  lastName: "",
  email: "",
  phone: "",
  resume: null,
};

function JobApply({ isOpen, onClose }: JobApplyProps) {
  const modalRef = useRef<HTMLDivElement>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const formik = useFormik<JobFormValues>({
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
      resume: Yup.mixed()
        .required("Resume is required")
        .test("fileType", "Please upload a PDF, DOC, or DOCX file", (value) =>
          value instanceof File
            ? ["application/pdf", "application/msword", "application/vnd.openxmlformats-officedocument.wordprocessingml.document"].includes(value.type)
            : false
        )
        .test("fileSize", "File size must be less than 5MB", (value) =>
          value instanceof File ? value.size <= 5 * 1024 * 1024 : false
        ),
    }),
    onSubmit: async (values, { setSubmitting }) => {
      try {
        await new Promise(resolve => setTimeout(resolve, 1000));
        
        alert("Application submitted successfully! We'll get back to you soon.");
        
        formik.resetForm();
        handleClose();
      } catch (error) {
        console.error("Submission error:", error);
        alert("There was an error submitting your application. Please try again.");
      } finally {
        setSubmitting(false);
      }
    },
  });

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

  const handleFileUpload = () => {
    fileInputRef.current?.click();
  };

  const getFileIcon = () => {
    if (!formik.values.resume) return <Upload className="w-6 h-6 text-gray-400" />;
    return <FileText className="w-6 h-6 text-green-600" />;
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="apply-modal-title"
    >
      <div
        ref={modalRef}
        className="bg-white rounded-2xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-hidden flex flex-col"
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="relative bg-gradient-to-r from-gray-50 to-white border-b border-gray-100 p-6">
          <button
            className="absolute top-4 right-4 p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-full transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
            onClick={handleClose}
            aria-label="Close modal"
          >
            <X size={20} />
          </button>
          
          <div className="pr-12">
            <h2 id="apply-modal-title" className="text-2xl font-bold text-gray-900 mb-2">
              Apply for Position
            </h2>
            <p className="text-gray-600">
              Fill out the form below to submit your application. We'll review it and get back to you soon.
            </p>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-6">
          <form onSubmit={formik.handleSubmit} className="space-y-6">
            {/* Name Fields */}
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
                  className={`w-full px-4 py-3 border text-black rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent ${
                    formik.touched.firstName && formik.errors.firstName
                      ? "border-red-300 bg-red-50"
                      : "border-gray-300 hover:border-gray-400"
                  }`}
                  placeholder="Enter your first name"
                />
                {formik.touched.firstName && formik.errors.firstName && (
                  <p className="text-red-600 text-sm mt-1 flex items-center">
                    <span className="w-4 h-4 rounded-full bg-red-100 text-red-600 text-xs flex items-center justify-center mr-1">!</span>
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
                  className={`w-full px-4 py-3 border text-black rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent ${
                    formik.touched.lastName && formik.errors.lastName
                      ? "border-red-300 bg-red-50"
                      : "border-gray-300 hover:border-gray-400"
                  }`}
                  placeholder="Enter your last name"
                />
                {formik.touched.lastName && formik.errors.lastName && (
                  <p className="text-red-600 text-sm mt-1 flex items-center">
                    <span className="w-4 h-4 rounded-full bg-red-100 text-red-600 text-xs flex items-center justify-center mr-1">!</span>
                    {formik.errors.lastName}
                  </p>
                )}
              </div>
            </div>

            {/* Email */}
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
                className={`w-full px-4 py-3 border text-black rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent ${
                  formik.touched.email && formik.errors.email
                    ? "border-red-300 bg-red-50"
                    : "border-gray-300 hover:border-gray-400"
                }`}
                placeholder="Enter your email address"
              />
              {formik.touched.email && formik.errors.email && (
                <p className="text-red-600 text-sm mt-1 flex items-center">
                  <span className="w-4 h-4 rounded-full bg-red-100 text-red-600 text-xs flex items-center justify-center mr-1">!</span>
                  {formik.errors.email}
                </p>
              )}
            </div>

            {/* Phone */}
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
                className={`w-full px-4 py-3 border text-black rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-black focus:border-transparent ${
                  formik.touched.phone && formik.errors.phone
                    ? "border-red-300 bg-red-50"
                    : "border-gray-300 hover:border-gray-400"
                }`}
                placeholder="Enter your phone number"
              />
              {formik.touched.phone && formik.errors.phone && (
                <p className="text-red-600 text-sm mt-1 flex items-center">
                  <span className="w-4 h-4 rounded-full bg-red-100 text-red-600 text-xs flex items-center justify-center mr-1">!</span>
                  {formik.errors.phone}
                </p>
              )}
            </div>

            {/* Resume Upload */}
            <div>
              <label className="block text-sm font-semibold text-gray-700 mb-2">
                <FileText className="inline w-4 h-4 mr-1" />
                Resume/CV
              </label>
              
              <div
                onClick={handleFileUpload}
                className={`w-full px-4 py-6 border-2 border-dashed rounded-lg cursor-pointer transition-all duration-200 hover:border-gray-400 hover:bg-gray-50 ${
                  formik.touched.resume && formik.errors.resume
                    ? "border-red-300 bg-red-50"
                    : formik.values.resume
                    ? "border-green-300 bg-green-50"
                    : "border-gray-300"
                }`}
              >
                <div className="text-center">
                  {getFileIcon()}
                  <div className="mt-2">
                    {formik.values.resume ? (
                      <div>
                        <p className="text-sm font-medium text-green-700">
                          {formik.values.resume.name}
                        </p>
                        <p className="text-xs text-green-600 mt-1">
                          {(formik.values.resume.size / 1024 / 1024).toFixed(2)} MB
                        </p>
                      </div>
                    ) : (
                      <div>
                        <p className="text-sm font-medium text-gray-700">
                          Click to upload your resume
                        </p>
                        <p className="text-xs text-gray-500 mt-1">
                          PDF, DOC, DOCX up to 5MB
                        </p>
                      </div>
                    )}
                  </div>
                </div>
              </div>

              <input
                ref={fileInputRef}
                type="file"
                name="resume"
                accept=".pdf,.doc,.docx"
                onChange={(event) => {
                  const file = event.currentTarget.files?.[0] || null;
                  formik.setFieldValue("resume", file);
                }}
                className="hidden"
              />
              
              {formik.touched.resume && formik.errors.resume && (
                <p className="text-red-600 text-sm mt-2 flex items-center">
                  <span className="w-4 h-4 rounded-full bg-red-100 text-red-600 text-xs flex items-center justify-center mr-1">!</span>
                  {formik.errors.resume}
                </p>
              )}
            </div>
          </form>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-100 bg-gray-50 p-6">
          <div className="flex flex-col sm:flex-row gap-3 sm:gap-4 sm:justify-end">
            <button
              type="button"
              className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-100 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
              onClick={handleClose}
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={formik.isSubmitting}
              onClick={(e) => {
                e.preventDefault();
                formik.handleSubmit();
              }}
              className="px-6 py-3 bg-black text-white rounded-lg hover:bg-gray-900 disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-black focus:ring-offset-2 flex items-center justify-center"
            >
              {formik.isSubmitting ? (
                <div className="flex items-center">
                  <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin mr-2"></div>
                  Submitting...
                </div>
              ) : (
                "Submit Application"
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default JobApply;