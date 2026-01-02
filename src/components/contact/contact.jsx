import React, { useState } from "react";
import {
  LuPhone,
  LuMail,
  LuMapPin,
  LuSend,
  LuChevronDown,
} from "react-icons/lu";
import staticText from "../../utils/staticText.json";

const Contact = () => {
  const [formData, setFormData] = useState({
    fullName: "",
    email: "",
    phone: "",
    service: "",
    projectDetails: "",
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    // Handle form submission here
    console.log("Form submitted:", formData);
  };

  return (
    <div className="w-full min-h-[700px] bg-gray-100 p-4 py-8 flex flex-col items-center justify-start space-y-6">
      <h2 className="2xl:text-5xl xl:text-5xl lg:text-5xl md:text-3xl sm:text-3xl xs:text-2xl xss:text-2xl mobile:text-2xl font-bold text-projectsTitle text-center">
        {staticText.contact.title}
      </h2>
      <p className="text-projectsDescription text-base lg:text-lg leading-relaxed text-center 2xl:max-w-6xl xl:max-w-6xl lg:max-w-6xl md:w-full sm:w-full xs:w-full xss:w-full mobile:w-full">
        {staticText.contact.description}
      </p>

      <div className="w-full max-w-7xl mx-auto grid 2xl:grid-cols-3 xl:grid-cols-3 lg:grid-cols-3 md:grid-cols-1 sm:grid-cols-1 xs:grid-cols-1 xss:grid-cols-1 mobile:grid-cols-1 gap-8 min-h-[550px]">
        {/* Left Section - Contact Information Cards */}
        <div className="grid grid-cols-1 space-y-6 2xl:col-span-1 xl:col-span-1 lg:col-span-1 md:col-span-1 sm:col-span-1 xs:col-span-1 xss:col-span-1 mobile:col-span-1">
          {/* Phone Card */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-start space-x-4">
              <div className="bg-contactIconBackground text-contactIconText p-3 rounded-lg flex-shrink-0">
                <LuPhone className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-lg text-contactText mb-2">
                  {staticText.contact.phone.title}
                </h3>
                {staticText.contact.phone.numbers.map((number, index) => (
                  <p key={index} className="text-contactText text-sm mb-1">
                    {number}
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* Email Card */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-start space-x-4">
              <div className="bg-contactIconBackground text-contactIconText p-3 rounded-lg flex-shrink-0">
                <LuMail className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-lg text-contactText mb-2">
                  {staticText.contact.email.title}
                </h3>
                {staticText.contact.email.addresses.map((email, index) => (
                  <p key={index} className="text-contactText text-sm mb-1">
                    {email}
                  </p>
                ))}
              </div>
            </div>
          </div>

          {/* Office Card */}
          <div className="bg-white p-6 rounded-lg shadow-md">
            <div className="flex items-start space-x-4">
              <div className="bg-contactIconBackground text-contactIconText p-3 rounded-lg flex-shrink-0">
                <LuMapPin className="w-6 h-6" />
              </div>
              <div className="flex-1">
                <h3 className="font-bold text-lg text-contactText mb-2">
                  {staticText.contact.office.title}
                </h3>
                {staticText.contact.office.address.map((line, index) => (
                  <p key={index} className="text-contactText text-sm mb-1">
                    {line}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Right Section - Contact Form */}
        <div className="bg-white p-6 rounded-lg shadow-md 2xl:col-span-2 xl:col-span-2 lg:col-span-2 md:col-span-1 sm:col-span-1 xs:col-span-1 xss:col-span-1 mobile:col-span-1">
          <form
            onSubmit={handleSubmit}
            className="grid 2xl:grid-cols-2 xl:grid-cols-2 lg:grid-cols-2 md:grid-cols-1 sm:grid-cols-1 xs:grid-cols-1 xss:grid-cols-1 mobile:grid-cols-1 gap-x-6 gap-y-5"
          >
            {/* Full Name */}
            <div className="2xl:col-span-1 xl:col-span-1 lg:col-span-1 md:col-span-1 sm:col-span-1 xs:col-span-1 xss:col-span-1 mobile:col-span-1 w-full">
              <label
                htmlFor="fullName"
                className="block text-sm font-medium text-contactText mb-2"
              >
                {staticText.contact.form.fullName}{" "}
                <span className="text-red-500">*</span>
              </label>
              <input
                type="text"
                id="fullName"
                name="fullName"
                value={formData.fullName}
                onChange={handleChange}
                placeholder="John Doe"
                required
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-contactText"
              />
            </div>

            {/* Email Address */}
            <div className="2xl:col-span-1 xl:col-span-1 lg:col-span-1 md:col-span-1 sm:col-span-1 xs:col-span-1 xss:col-span-1 mobile:col-span-1 w-full">
              <label
                htmlFor="email"
                className="block text-sm font-medium text-contactText mb-2"
              >
                {staticText.contact.form.email}{" "}
                <span className="text-red-500">*</span>
              </label>
              <input
                type="email"
                id="email"
                name="email"
                value={formData.email}
                onChange={handleChange}
                placeholder="john@example.com"
                required
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-contactText"
              />
            </div>

            {/* Phone Number */}
            <div className="2xl:col-span-1 xl:col-span-1 lg:col-span-1 md:col-span-1 sm:col-span-1 xs:col-span-1 xss:col-span-1 mobile:col-span-1 w-full">
              <label
                htmlFor="phone"
                className="block text-sm font-medium text-contactText mb-2"
              >
                {staticText.contact.form.phone}
              </label>
              <input
                type="tel"
                id="phone"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                placeholder="+1 (555) 123-4567"
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-contactText"
              />
            </div>

            {/* Service Required */}
            <div className="2xl:col-span-1 xl:col-span-1 lg:col-span-1 md:col-span-1 sm:col-span-1 xs:col-span-1 xss:col-span-1 mobile:col-span-1 w-full">
              <label
                htmlFor="service"
                className="block text-sm font-medium text-contactText mb-2"
              >
                {staticText.contact.form.service}{" "}
                <span className="text-red-500">*</span>
              </label>
              <div className="relative">
                <select
                  id="service"
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-contactText appearance-none bg-white cursor-pointer pr-10"
                >
                  <option value="">
                    {staticText.contact.form.selectService}
                  </option>
                  {staticText.contact.form.services.map((service, index) => (
                    <option key={index} value={service}>
                      {service}
                    </option>
                  ))}
                </select>
                <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
                  <LuChevronDown className="w-5 h-5 text-gray-400" />
                </div>
              </div>
            </div>

            {/* Project Details */}
            <div className="2xl:col-span-2 xl:col-span-2 lg:col-span-2 md:col-span-1 sm:col-span-1 xs:col-span-1 xss:col-span-1 mobile:col-span-1 w-full">
              <label
                htmlFor="projectDetails"
                className="block text-sm font-medium text-contactText mb-2"
              >
                {staticText.contact.form.projectDetails}{" "}
                <span className="text-red-500">*</span>
              </label>
              <textarea
                id="projectDetails"
                name="projectDetails"
                value={formData.projectDetails}
                onChange={handleChange}
                placeholder={staticText.contact.form.projectPlaceholder}
                required
                rows={5}
                className="w-full px-4 py-2.5 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-transparent text-contactText resize-none"
              />
            </div>

            {/* Send Message Button */}
            <button
              type="submit"
              className="2xl:col-span-2 xl:col-span-2 lg:col-span-2 md:col-span-1 sm:col-span-1 xs:col-span-1 xss:col-span-1 mobile:col-span-1 w-full bg-orange-500 hover:bg-orange-600 text-white font-semibold py-3 px-6 rounded-lg transition-colors duration-200 flex items-center justify-center space-x-2"
            >
              <span>{staticText.contact.form.sendMessage}</span>
              <LuSend className="w-5 h-5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default Contact;
