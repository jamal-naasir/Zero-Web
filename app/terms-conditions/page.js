"use client";

import React from 'react';
import Header from '../components/header.jsx';
import Footer from '../components/footer.jsx';
import Terms from './terms.jsx';
import ContactForm from '../components/Contact-from.jsx';
export default function Page() {
  return (
    <>
    <Header />
  <div className="max-w-[2000px] mx-auto">
  <Terms />
  <ContactForm/>
  </div>

    <Footer />
    </>
  );
}
