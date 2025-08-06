import { Resend } from "resend";
import { NextResponse } from "next/server";
console.log(process.env.RESEND_API_KEY)
const resend = new Resend(process.env.RESEND_API_KEY); // Set this env in your .env.local!

export async function POST(req) {
  try {
    const { email } = await req.json();

    if (!email || typeof email !== "string" || !email.includes("@")) {
      return NextResponse.json({ message: "Invalid email" }, { status: 400 });
    }

    // You can add the user's IP or a timestamp if you want
    const response = await resend.emails.send({
      from: "2612adityasingh2000@gmail.com", // Must be a verified domain in Resend setup!
      to: ["2612adityasingh2000@gmail.com"], // Replace with your receiving email
      subject: "New Waitlist Signup - EasyBoard",
      text: `A new user joined your waitlist!\n\nEmail: ${email}\nDate: ${new Date().toISOString()}`,
    });

    // Basic error catch (see resend docs for more advanced)
    if (response.error) {
      return NextResponse.json({ message: "Error sending email" }, { status: 500 });
    }

    return NextResponse.json({ message: "Success" });
  } catch (error) {
    return NextResponse.json({ message: "Unexpected server error" }, { status: 500 });
  }
}
