import React from 'react'
import { Link } from 'react-router-dom'

const Footer = () => {
return (
    <div>
        <footer className="mx-auto px-4 py-6 sm:px-6 lg:px-8 flex flex-col md:flex-row items-center justify-between bg-gray-800 text-white shadow-md">
            {/* left content */}
            <div className="text-center md:text-left mb-4 md:mb-0">
                <h1 className="text-2xl font-bold text-white">LankaStay</h1>
                <p className="mt-2 text-sm text-gray-600">
                    &copy; 2024 Hotel. All rights reserved.
                </p>
            </div>

            {/* right content */}
            <div className="flex space-x-6">
                <Link to="/about" className="text-sm text-gray-400 hover:text-gray-200 transition">
                    About Us
                </Link>
                <Link to="/contact" className="text-sm text-gray-400 hover:text-gray-200 transition">
                    Contact
                </Link>
                <Link to="/privacy" className="text-sm text-gray-400 hover:text-gray-200 transition">
                    Privacy Policy
                </Link>
            </div>
        </footer>
    </div>
)
}

export default Footer