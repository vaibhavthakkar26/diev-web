import React, { useEffect, useRef } from "react";
import { X } from "lucide-react";
import Button from "../ui/Button";

interface JobDetailsProps {
  isOpen: boolean;
  onClose: () => void;
  onApplyClick?: () => void; // Add callback for Apply Now button
  jobData?: {
    title: string;
    location: string;
    description: string;
    responsibilities: {
      category: string;
      items: string[];
    }[];
    requirements?: string[]; // Optional requirements section
    benefits?: string[]; // Optional benefits section
  };
}

const JobDetailsModal = ({
  isOpen,
  onClose,
  onApplyClick,
  jobData = {
  title: "EV Plant Operations Manager",
  location: "Ahmedabad, Gujarat",
  description:
    "We are seeking a seasoned Plant Operations Manager to lead our EV manufacturing facility. The ideal candidate will bring expertise in production planning, team management, quality control, and logistics to ensure seamless daily operations and continuous improvement in efficiency and safety.",
  responsibilities: [
    {
      category: "Production & Operations Management",
      items: [
        "Oversee daily operations of the EV manufacturing plant to ensure production goals are met.",
        "Manage production schedules, workforce, and equipment to maintain optimal efficiency.",
        "Implement lean manufacturing principles to reduce waste and improve workflow.",
        "Monitor inventory levels, materials, and supply chain logistics to prevent downtime.",
      ],
    },
    {
      category: "Team Leadership & Coordination",
      items: [
        "Lead a multidisciplinary team including production, maintenance, and logistics personnel.",
        "Ensure proper training, motivation, and performance management of all team members.",
        "Promote a safety-first culture across the plant operations.",
        "Collaborate with engineering, quality, and R&D teams to align production goals.",
      ],
    },
    {
      category: "Quality & Compliance",
      items: [
        "Ensure adherence to quality standards, ISO norms, and regulatory requirements.",
        "Lead audits and inspections, and address any non-conformities proactively.",
        "Continuously monitor and improve product quality and process reliability.",
      ],
    },
  ],
  requirements: [
    "Bachelor's degree in Mechanical, Electrical, or Industrial Engineering (Master's preferred)",
    "10+ years of experience in plant or operations management in the automotive/electronics sector",
    "Strong leadership skills and ability to manage large teams and cross-functional operations",
    "Experience in lean manufacturing, Six Sigma, or Kaizen is highly preferred",
    "Excellent problem-solving, communication, and analytical skills",
  ],
  benefits: [
    "Competitive salary and performance-based incentives",
    "Health and wellness insurance packages",
    "Opportunities to work on cutting-edge EV technologies",
    "Supportive and collaborative team environment",
    "Relocation assistance if required",
  ],
}
}: JobDetailsProps) => {
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = "hidden";
      // Focus management for accessibility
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
    onClose();
  };

  const handleApplyClick = () => {
    if (onApplyClick) {
      onApplyClick();
    } else {
      // Fallback: you can add default behavior here
      console.log("Apply Now clicked for:", jobData.title);
    }
  };

  const handleBackdropClick = (e: React.MouseEvent) => {
    if (e.target === e.currentTarget) {
      handleClose();
    }
  };

  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-2 sm:p-4"
      onClick={handleBackdropClick}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
    >
      <div
        ref={modalRef}
        className="bg-white rounded-lg sm:rounded-xl shadow-2xl w-full max-w-xs sm:max-w-md md:max-w-2xl lg:max-w-4xl max-h-[95vh] sm:max-h-[90vh] overflow-hidden flex flex-col"
        tabIndex={-1}
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="flex items-start justify-between p-3 sm:p-4 md:p-6 border-b border-gray-200 bg-gray-50">
          <div className="flex-1 pr-2 sm:pr-4 min-w-0">
            <h2
              id="modal-title"
              className="text-lg sm:text-xl md:text-2xl font-bold text-gray-900 mb-1 leading-tight"
            >
              {jobData.title}
            </h2>
            <p className="text-sm sm:text-base text-gray-600 flex items-center">
              <svg
                className="w-3 h-3 sm:w-4 sm:h-4 mr-1 flex-shrink-0"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                />
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                />
              </svg>
              <span className="truncate">{jobData.location}</span>
            </p>
          </div>
          <div className="flex items-center gap-2 sm:gap-3 flex-shrink-0">
            {/* Apply button - hidden on very small screens, shown in header on larger screens */}
            <Button
              variant="primary"
              size="sm"
              onClick={handleApplyClick}
              className="hidden sm:block"
            >
              <span className="hidden md:inline">Apply Now</span>
              <span className="md:hidden">Apply</span>
            </Button>
            <button
              className="p-1.5 sm:p-2 text-gray-400 hover:text-gray-600 hover:bg-gray-100 rounded-lg transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-gray-500 focus:ring-offset-2"
              onClick={handleClose}
              aria-label="Close modal"
            >
              <X size={16} className="sm:w-5 sm:h-5" />
            </button>
          </div>
        </div>

        {/* Content */}
        <div className="flex-1 overflow-y-auto p-3 sm:p-4 md:p-6">
          {/* Job Description */}
          <section className="mb-6 sm:mb-8">
            <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-2 sm:mb-3">
              Job Description
            </h3>
            <p className="text-sm sm:text-base text-gray-700 leading-relaxed">
              {jobData.description}
            </p>
          </section>

          {/* Requirements */}
          {jobData.requirements && jobData.requirements.length > 0 && (
            <section className="mb-6 sm:mb-8">
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 sm:mb-4">
                Requirements
              </h3>
              <ul className="space-y-2 sm:space-y-3">
                {jobData.requirements.map((requirement, index) => (
                  <li key={index} className="flex items-start">
                    <span className="inline-block w-1.5 h-1.5 sm:w-2 sm:h-2 bg-blue-500 rounded-full mt-1.5 sm:mt-2 mr-2 sm:mr-3 flex-shrink-0"></span>
                    <span className="text-sm sm:text-base text-gray-700 leading-relaxed">
                      {requirement}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          )}

          {/* Responsibilities */}
          <section className="mb-6 sm:mb-8">
            <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 sm:mb-4">
              Key Responsibilities
            </h3>
            {jobData.responsibilities.map((section, index) => (
              <div key={index} className="mb-4 sm:mb-6">
                <h4 className="text-base sm:text-lg font-medium text-gray-800 mb-2 sm:mb-3">
                  {section.category}:
                </h4>
                <ul className="space-y-2 sm:space-y-3">
                  {section.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start">
                      <span className="inline-block w-1.5 h-1.5 sm:w-2 sm:h-2 bg-orange-500 rounded-full mt-1.5 sm:mt-2 mr-2 sm:mr-3 flex-shrink-0"></span>
                      <span className="text-sm sm:text-base text-gray-700 leading-relaxed">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </section>

          {/* Benefits */}
          {jobData.benefits && jobData.benefits.length > 0 && (
            <section className="mb-6 sm:mb-8">
              <h3 className="text-lg sm:text-xl font-semibold text-gray-900 mb-3 sm:mb-4">
                What We Offer
              </h3>
              <ul className="space-y-2 sm:space-y-3">
                {jobData.benefits.map((benefit, index) => (
                  <li key={index} className="flex items-start">
                    <span className="inline-block w-1.5 h-1.5 sm:w-2 sm:h-2 bg-green-500 rounded-full mt-1.5 sm:mt-2 mr-2 sm:mr-3 flex-shrink-0"></span>
                    <span className="text-sm sm:text-base text-gray-700 leading-relaxed">
                      {benefit}
                    </span>
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 p-3 sm:p-4 md:p-6 bg-gray-50">
          <div className="flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-0">
            <p className="text-xs sm:text-sm text-gray-500 text-center sm:text-left">
              Ready to join our team? Apply now to get started.
            </p>
            <div className="flex gap-2 sm:gap-3 w-full sm:w-auto">
              <Button
                variant="outline"
                size="sm"
                onClick={handleClose}
                className="flex-1 sm:flex-none"
              >
                Close
              </Button>
              <Button
                variant="primary"
                size="sm"
                onClick={handleApplyClick}
                className="flex-1 sm:flex-none"
              >
                Apply Now
              </Button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobDetailsModal;