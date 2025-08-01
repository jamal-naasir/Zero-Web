// app/api/contact-us/route.js

import { NextResponse } from 'next/server';
import { connectDb } from '../../../lib/mongo/conectDB';
import Contact from '../../../lib/mongo/schema/contactSechema';

export async function POST(request) {
  try {
    // Connect to the database
    await connectDb();

    // Parse the request body
    const { firstName, lastName, email, phone } = await request.json();

    // Validation check for required fields
    if (!firstName || !lastName || !email || !phone) {
      return NextResponse.json(
        { error: 'All required fields must be provided.' },
        { status: 400 }
      );
    }

    // Save the contact data to MongoDB
    const newContact = new Contact({ firstName, lastName, email, phone });
    const savedContact = await newContact.save();

    // Respond with success
    return NextResponse.json(
      { message: 'Contact saved successfully', contact: savedContact },
      { status: 201 }
    );
  } catch (error) {
    // Log the error and respond with a 500 status
    console.error('Error saving contact:', error);
    return NextResponse.json(
      { error: 'Server error. Please try again later.' },
      { status: 500 }
    );
  }
}
