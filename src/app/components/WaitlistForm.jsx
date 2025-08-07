import { useState } from "react";

export default function WaitlistForm() {
    const [email, setEmail] = useState("");
    const [success, setSuccess] = useState(null);

    async function handleSubmit(e) {
        e.preventDefault();
        setSuccess(null);

        const res = await fetch("/api/smtp-mailer", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ email }),
        });
        console.log('res', res)
        if (res.ok) {
            setSuccess("Thanks! You'll be the first to know.");
            setEmail("");
        } else {
            setSuccess("There was an error. Try again?");
        }
    }

    return (
        <form onSubmit={handleSubmit} className="flex flex-col sm:flex-row gap-2 max-w-sm">
            <input
                type="email"
                required
                className="border border-gray-600 px-2 py-2 rounded bg-gray-900 text-gray-300 placeholder-gray-500 w-full"
                placeholder="Your email address"
                value={email}
                onChange={e => setEmail(e.target.value)}
            />
            <button
                type="submit"
                className="bg-sky-500 whitespace-nowrap text-white px-4 py-2 rounded font-semibold hover:bg-sky-600 transition w-full sm:w-auto"
            >
                Join Waitlist
            </button>
            {success && (
                <div className="text-xs mt-2 text-gray-400">
                    {success}
                </div>
            )}
        </form>
    );
}
