"use client";
import React, { useState } from "react";
import axios from "axios";
export default function ContactForm() {
    const [formData, setFormData] = useState({
        firstName: "",
        lastName: "",
        email: "",
        phone: "",
    });
    const [message, setMessage] = useState(""); // For success or error message
    const [loading, setLoading] = useState(false); // To show a loading state
    const handleChange = (e) => {
        const { name, value } = e.target;
        setFormData({
            ...formData,
            [name]: value,
        });
        console.log('Form data updated:', { ...formData, [name]: value }); // Debugging log
    };

    const handleSubmit = async (e) => {
        e.preventDefault();  // Prevent the default form submit action
        setLoading(true);  // Set loading state to true (button will be disabled)
        setMessage("");  // Reset any previous messages
        try {
            // Send the form data to the backend API
            const res = await axios.post(
                `/api/contact-us`,  // API endpoint (adjust if needed)
                formData,           // Form data to be sent
                { headers: { 'Content-Type': 'application/json' } }
            );
            if (res.status === 201) {
                // Successfully saved the contact data
                setMessage("Contact saved successfully!");
                setFormData({ firstName: "", lastName: "", email: "", phone: "" });  // Clear the form fields
            } else {
                setMessage(res.data.error || "Something went wrong.");
            }
        } catch (error) {
            console.error("Error submitting form:", error);
            setMessage("An error occurred. Please try again later.");
        } finally {
            setLoading(false);  // Reset loading state (button re-enabled)
        }
        // Hide the message after 3 seconds
        setTimeout(() => {
            setMessage("");
        }, 3000);
    };
    return (
        <div id="contact" className="bg-blue-50">
            <div className="max-w-[2000px] mx-auto">
                <div className="flex justify-center items-center min-h-screen md:py-20 py-16 px-10">
                    <div className="bg-white shadow-lg rounded-lg md:p-6 p-8 w-full max-w-md">
                        <h2 className="md:text-2xl text-[20px] font-semibold text-center md:mb-4 mb-2">Contact Us</h2>
                        <p className="text-center text-[14px] md:text-[20px] md:font-[400] font-[300] text-gray-500 md:mb-6 mb-8">
                            We will get back to you as soon as possible!
                        </p>


                        <form onSubmit={handleSubmit} className="space-y-6">
                            {/* First Name and Last Name */}
                            <div className="flex flex-col sm:flex-row sm:space-x-4">
                                <div className="w-full sm:w-1/2">
                                    <input
                                        type="text"
                                        id="firstName"
                                        name="firstName"
                                        placeholder="First Name"
                                        value={formData.firstName}
                                        onChange={handleChange}
                                        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                                        required
                                    />
                                </div>
                                <div className="w-full sm:w-1/2 mt-4 sm:mt-0">
                                    <input
                                        type="text"
                                        id="lastName"
                                        name="lastName"
                                        placeholder="Last Name"
                                        value={formData.lastName}
                                        onChange={handleChange}
                                        className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                                        required
                                    />
                                </div>
                            </div>
                            <div className="flex"></div>
                            {/* Email */}
                            <div>
                                <input
                                    type="email"
                                    id="email"
                                    name="email"
                                    placeholder="Email"
                                    value={formData.email}
                                    onChange={handleChange}
                                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                                    required
                                />
                            </div>
                            {/* Phone */}
                            <div>
                                <input
                                    type="tel"
                                    id="phone"
                                    name="phone"
                                    placeholder="Phone"
                                    value={formData.phone}
                                    onChange={handleChange}
                                    className="w-full p-3 border border-gray-300 rounded-lg focus:outline-none focus:border-blue-500"
                                    required
                                />
                            </div>
                            
                            {/* Submit Button */}
                            <div>
                                <button
                                    type="submit"
                                    className="w-full bg-[#007AFF] text-white py-3 rounded-lg hover:bg-[#0F6DC2] transition-all"
                                    disabled={loading}
                                >
                                    {loading ? "Sending..." : "Send"}
                                </button>
                            </div>
                        </form>
                        {/* Display success or error message */}
                        {message && (
                            <p className={`text-center mt-4 ${message.includes('successfully') ? 'text-green-500' : 'text-red-500'}`}>
                                {message}
                            </p>
                        )}
                        <p className="text-center text-gray-500 mt-6 text-[14px] md:text-[20px] md:font-[400] font-[300]">
                            You may also call us at <span className="font-semibold">333-33-33</span>
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
}
