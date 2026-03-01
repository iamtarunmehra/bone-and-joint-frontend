'use client'
import Image from 'next/image'
import Link from 'next/link'
import React from 'react'

export default function PcHeader({ appointmentModel, setAppointmentModel }) {
    return (
        <div className="hidden md:block">
            <div className="max-w-330 mx-auto lg:px-0 px-4 py-5 flex items-center justify-between">
                <Link href="/" className="flex items-center gap-2 font-bold text-white">
                    <Image
                        src="/logo.jpeg"
                        alt="Hospital Logo"
                        width={50}
                        height={50}
                        className="object-cover rounded-full"
                        priority
                    />
                    <p className="text-md font-extrabold text-white">
                        Bone & <span className="text-[#00B4D8]"> <br />  Joint</span> Hospital
                    </p>
                </Link>

                <nav>
                    <ul className="flex items-center gap-10 text-white text-[16px] font-medium">
                        {[
                            { name: 'Home', path: '/' },
                            { name: 'About Us', path: '/about' },
                            { name: 'Services', path: '/services' },
                            { name: 'Doctors', path: '/doctors' },
                            { name: 'Contact Us', path: '/contact' },
                        ].map((item) => (
                            <li key={item.name} className="relative group">
                                <Link href={item.path}>
                                    <span className="py-2 group-hover:text-[#00B4D8] duration-200">
                                        {item.name}
                                    </span>
                                    <span className="absolute left-0 -bottom-2 w-0 h-[2] bg-[#00B4D8] group-hover:w-full transition-all duration-300" />
                                </Link>
                            </li>
                        ))}

                        <li
                            onClick={() => setAppointmentModel(true)}
                            className="px-5 py-2 rounded-full bg-white text-gray-900 text-sm font-semibold hover:bg-[#00B4D8] hover:text-white duration-200 cursor-pointer">
                            Book Appointment
                        </li>
                    </ul>
                </nav>
            </div>
        </div>
    )
}
