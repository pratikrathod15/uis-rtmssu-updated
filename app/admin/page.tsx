'use client'

import { useEffect, useState } from 'react'

export default function AdminPage() {
    const [data, setData] = useState([])

    useEffect(() => {
        fetch('http://localhost:5000/api/inquiries')
            .then(res => res.json())
            .then(setData)
    }, [])

    return (
        <div className="p-10">
            <h1 className="text-3xl font-bold mb-6">Admin Panel</h1>

            <table className="w-full border border-gray-300">
                <thead>
                    <tr className="bg-gray-100">
                        <th className="p-2 border">Name</th>
                        <th className="p-2 border">Email</th>
                        <th className="p-2 border">Message</th>
                    </tr>
                </thead>

                <tbody>
                    {data.map((item: any) => (
                        <tr key={item.id}>
                            <td className="p-2 border">{item.name}</td>
                            <td className="p-2 border">{item.email}</td>
                            <td className="p-2 border">{item.message}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    )
}