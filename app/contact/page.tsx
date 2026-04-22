'use client'

import { useState } from 'react'
import { toast } from 'sonner'
export default function ContactPage() {
    const [loading, setLoading] = useState(false)
    const [form, setForm] = useState({
        name: '',
        email: '',
        message: '',
    })



    const handleChange = (e: any) => {
        setForm({ ...form, [e.target.name]: e.target.value })
    }

    const handleSubmit = async (e: any) => {
        e.preventDefault()
        setLoading(true)   // ✅ ADD

        try {
            const res = await fetch('http://localhost:5000/api/inquiry', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({
                    ...form,
                    message: form.message.trim(), // optional cleanup
                }),
            })

            const data = await res.json()

            if (res.ok) {
                toast.success('Inquiry submitted successfully!')
                setForm({ name: '', email: '', message: '' })
            } else {
                toast.error(data || 'Something went wrong')
            }
        } catch (err) {
            toast.error('Server not reachable')
        }

        setLoading(false)   // ✅ ADD
    }

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <form
                onSubmit={handleSubmit}
                className="bg-white p-8 rounded-xl shadow-md w-full max-w-md"
            >
                <h2 className="text-2xl font-bold mb-6 text-center">
                    Contact Us
                </h2>

                <input
                    type="text"
                    name="name"
                    placeholder="Name"
                    value={form.name}
                    onChange={handleChange}
                    className="w-full mb-4 p-2 border rounded"
                    required
                />

                <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={form.email}
                    onChange={handleChange}
                    className="w-full mb-4 p-2 border rounded"
                    required
                />

                <textarea
                    name="message"
                    placeholder="Message"
                    value={form.message}
                    onChange={handleChange}
                    className="w-full mb-4 p-2 border rounded"
                    required
                />

                <button
                    type="submit"
                    disabled={loading}
                    className="w-full bg-blue-600 text-white py-2 rounded disabled:opacity-50"
                >
                    {loading ? 'Submitting...' : 'Submit'}
                </button>


            </form>
        </div>
    )
}