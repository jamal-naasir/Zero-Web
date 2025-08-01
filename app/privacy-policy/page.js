"use client"
import React from 'react'
import Header from '../components/header.jsx';
import Footer from '../components/footer.jsx';
import PrivacyPolicy from './policy.jsx';
import ContactForm from '../components/Contact-from.jsx';
export default function page() {
  return (
    <>
    <Header />
  <div className="max-w-[2000px] mx-auto">
    <PrivacyPolicy />
    <ContactForm />
    </div>
    <Footer />
    </>
  )
}
