import React from 'react'
import { Link } from 'react-router-dom'
import {
    FaGraduationCap,
    FaVideo,
    FaFileAlt,
    FaClipboardCheck,
    FaUsers,
    FaChartBar,
    FaStar,
    FaArrowRight
} from 'react-icons/fa'

const Home = () => {
    const features = [
        {
            icon: FaVideo,
            title: 'Live Video Classes',
            description: 'Interactive video sessions with screen sharing, chat, and real-time collaboration using Jitsi Meet.'
        },
        {
            icon: FaGraduationCap,
            title: 'Course Management',
            description: 'Create and manage courses with materials, schedules, and enrollments effortlessly.'
        },
        {
            icon: FaFileAlt,
            title: 'Assignment System',
            description: 'Create, submit, and grade assignments with feedback and deadline tracking.'
        },
        {
            icon: FaClipboardCheck,
            title: 'Attendance Tracking',
            description: 'Automated attendance recording with detailed reports and analytics.'
        },
        {
            icon: FaUsers,
            title: 'Student Collaboration',
            description: 'Discussion forums and chat functionality for enhanced learning experience.'
        },
        {
            icon: FaChartBar,
            title: 'Analytics & Reports',
            description: 'Comprehensive performance tracking and exportable reports for students and teachers.'
        }
    ]

    const stats = [
        { value: '500+', label: 'Active Students' },
        { value: '50+', label: 'Expert Teachers' },
        { value: '100+', label: 'Courses Available' },
        { value: '98%', label: 'Success Rate' }
    ]

    return (
        <div className="min-h-screen bg-gradient-to-br from-blue-50 via-indigo-50 to-purple-50 dark:from-gray-900 dark:via-gray-800 dark:to-gray-900">
            {/* Navigation */}
            <nav className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md shadow-sm sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex justify-between items-center h-16">
                        <div className="flex items-center">
                            <FaGraduationCap className="h-8 w-8 text-indigo-600 dark:text-indigo-400" />
                            <span className="ml-2 text-xl font-bold text-gray-900 dark:text-white">
                                Virtual Classroom
                            </span>
                        </div>
                        <div className="flex items-center space-x-4">
                            <Link
                                to="/login"
                                className="text-gray-700 dark:text-gray-300 hover:text-indigo-600 dark:hover:text-indigo-400 px-3 py-2 rounded-md text-sm font-medium transition-colors"
                            >
                                Login
                            </Link>
                            <Link
                                to="/register"
                                className="bg-indigo-600 hover:bg-indigo-700 text-white px-4 py-2 rounded-lg text-sm font-medium transition-colors shadow-md hover:shadow-lg"
                            >
                                Get Started
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Hero Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-20 pb-16">
                <div className="text-center">
                    <div className="flex justify-center mb-6">
                        <div className="inline-flex items-center px-4 py-2 bg-indigo-100 dark:bg-indigo-900/30 rounded-full">
                            <FaStar className="h-5 w-5 text-indigo-600 dark:text-indigo-400 mr-2" />
                            <span className="text-sm font-medium text-indigo-700 dark:text-indigo-300">
                                Modern Learning Platform
                            </span>
                        </div>
                    </div>

                    <h1 className="text-5xl md:text-6xl font-extrabold text-gray-900 dark:text-white mb-6">
                        Transform Your Learning
                        <span className="block text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600 dark:from-indigo-400 dark:to-purple-400 mt-2">
                            Experience
                        </span>
                    </h1>

                    <p className="text-xl text-gray-600 dark:text-gray-300 mb-8 max-w-3xl mx-auto">
                        A comprehensive platform designed to facilitate online learning and classroom management.
                        Join thousands of students and teachers in creating an exceptional educational experience.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center items-center">
                        <Link
                            to="/register"
                            className="group inline-flex items-center px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5"
                        >
                            Start Learning Today
                            <FaArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                        </Link>
                        <Link
                            to="/login"
                            className="inline-flex items-center px-8 py-4 bg-white dark:bg-gray-800 hover:bg-gray-50 dark:hover:bg-gray-700 text-gray-900 dark:text-white text-lg font-semibold rounded-xl shadow-md hover:shadow-lg transition-all border border-gray-200 dark:border-gray-700"
                        >
                            Sign In
                        </Link>
                    </div>
                </div>
            </section>

            {/* Stats Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
                    {stats.map((stat, index) => (
                        <div key={index} className="text-center">
                            <div className="text-4xl font-bold text-indigo-600 dark:text-indigo-400 mb-2">
                                {stat.value}
                            </div>
                            <div className="text-sm text-gray-600 dark:text-gray-400 font-medium">
                                {stat.label}
                            </div>
                        </div>
                    ))}
                </div>
            </section>

            {/* Features Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="text-center mb-16">
                    <h2 className="text-4xl font-bold text-gray-900 dark:text-white mb-4">
                        Everything You Need for Online Learning
                    </h2>
                    <p className="text-lg text-gray-600 dark:text-gray-300 max-w-2xl mx-auto">
                        Powerful features designed to enhance the teaching and learning experience
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
                    {features.map((feature, index) => {
                        const Icon = feature.icon
                        return (
                            <div
                                key={index}
                                className="bg-white dark:bg-gray-800 rounded-2xl p-8 shadow-md hover:shadow-xl transition-all transform hover:-translate-y-1 border border-gray-100 dark:border-gray-700"
                            >
                                <div className="bg-indigo-100 dark:bg-indigo-900/30 w-14 h-14 rounded-xl flex items-center justify-center mb-6">
                                    <Icon className="h-7 w-7 text-indigo-600 dark:text-indigo-400" />
                                </div>
                                <h3 className="text-xl font-bold text-gray-900 dark:text-white mb-3">
                                    {feature.title}
                                </h3>
                                <p className="text-gray-600 dark:text-gray-300">
                                    {feature.description}
                                </p>
                            </div>
                        )
                    })}
                </div>
            </section>

            {/* CTA Section */}
            <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
                <div className="bg-gradient-to-r from-indigo-600 to-purple-600 rounded-3xl p-12 shadow-2xl">
                    <div className="text-center">
                        <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                            Ready to Get Started?
                        </h2>
                        <p className="text-xl text-indigo-100 mb-8 max-w-2xl mx-auto">
                            Join our community of learners and educators today. Create your free account and experience the future of online education.
                        </p>
                        <Link
                            to="/register"
                            className="inline-flex items-center px-8 py-4 bg-white hover:bg-gray-50 text-indigo-600 text-lg font-semibold rounded-xl shadow-lg hover:shadow-xl transition-all transform hover:-translate-y-0.5"
                        >
                            Create Free Account
                            <FaArrowRight className="ml-2 h-5 w-5" />
                        </Link>
                    </div>
                </div>
            </section>

            {/* Footer */}
            <footer className="bg-white dark:bg-gray-800 border-t border-gray-200 dark:border-gray-700 mt-20">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
                    <div className="grid md:grid-cols-4 gap-8">
                        <div className="col-span-2">
                            <div className="flex items-center mb-4">
                                <FaGraduationCap className="h-8 w-8 text-indigo-600 dark:text-indigo-400" />
                                <span className="ml-2 text-xl font-bold text-gray-900 dark:text-white">
                                    Virtual Classroom
                                </span>
                            </div>
                            <p className="text-gray-600 dark:text-gray-400 mb-4">
                                Empowering education through innovative technology and seamless online learning experiences.
                            </p>
                        </div>

                        <div>
                            <h3 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-4">
                                Platform
                            </h3>
                            <ul className="space-y-2">
                                <li>
                                    <Link to="/register" className="text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                                        Get Started
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/login" className="text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                                        Sign In
                                    </Link>
                                </li>
                            </ul>
                        </div>

                        <div>
                            <h3 className="text-sm font-semibold text-gray-900 dark:text-white uppercase tracking-wider mb-4">
                                Support
                            </h3>
                            <ul className="space-y-2">
                                <li>
                                    <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                                        Help Center
                                    </a>
                                </li>
                                <li>
                                    <a href="#" className="text-gray-600 dark:text-gray-400 hover:text-indigo-600 dark:hover:text-indigo-400 transition-colors">
                                        Contact Us
                                    </a>
                                </li>
                            </ul>
                        </div>
                    </div>

                    <div className="border-t border-gray-200 dark:border-gray-700 mt-8 pt-8 text-center">
                        <p className="text-gray-500 dark:text-gray-400 text-sm">
                            © {new Date().getFullYear()} Virtual Classroom. All rights reserved.
                        </p>
                    </div>
                </div>
            </footer>
        </div>
    )
}

export default Home
