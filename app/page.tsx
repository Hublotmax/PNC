"use client"

import { useState } from "react"
import { Button } from "@/components/ui/button"
import { Search, User, Globe, Menu, X } from "lucide-react"
import Image from "next/image"
import { SignOnModal } from "@/components/sign-on-modal"

export default function HomePage() {
  const [isSignOnModalOpen, setIsSignOnModalOpen] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  return (
    <div className="min-h-screen bg-white">
      {/* Header */}
      <header className="bg-slate-700 text-white relative z-50">
        {/* Top Navigation */}
        <div className="border-b border-slate-600">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="flex items-center justify-between h-12">
              <div className="flex items-center space-x-2 md:space-x-8">
                <div className="flex items-center space-x-2">
                  <Image src="/pnc-logo.png" alt="PNC Bank" width={80} height={32} className="h-6 md:h-8 w-auto" />
                </div>
              </div>
              <nav className="hidden lg:flex space-x-8">
                <a href="#" className="text-white hover:text-orange-300 transition-colors text-sm">
                  PERSONAL
                </a>
                <a href="#" className="text-white hover:text-orange-300 transition-colors text-sm">
                  SMALL BUSINESS
                </a>
                <a href="#" className="text-white hover:text-orange-300 transition-colors text-sm">
                  CORPORATE & INSTITUTIONAL
                </a>
                <a href="#" className="text-white hover:text-orange-300 transition-colors text-sm">
                  ABOUT
                </a>
              </nav>
              <div className="hidden lg:flex items-center space-x-4 text-xs">
                <div className="flex items-center space-x-1">
                  <Globe className="w-3 h-3" />
                  <span>Español</span>
                </div>
                <span>Customer Service</span>
                <span>Locations</span>
                <span>Security</span>
              </div>
              <button
                className="lg:hidden p-2"
                onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                aria-label="Toggle mobile menu"
              >
                {isMobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
              </button>
            </div>
          </div>
        </div>

        {/* Secondary Navigation */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            <nav className="hidden md:flex space-x-8">
              <a href="#" className="text-white hover:text-orange-300 transition-colors font-medium text-sm">
                PRODUCTS & SERVICES
              </a>
              <a href="#" className="text-white hover:text-orange-300 transition-colors font-medium text-sm">
                LEARNING
              </a>
              <a href="#" className="text-white hover:text-orange-300 transition-colors font-medium text-sm">
                SUPPORT
              </a>
              <a href="#" className="text-white hover:text-orange-300 transition-colors font-medium text-sm">
                OFFERS
              </a>
            </nav>
            <nav className="md:hidden flex space-x-6 overflow-x-auto scrollbar-hide flex-1">
              <a
                href="#"
                className="text-white hover:text-orange-300 transition-colors font-medium text-sm whitespace-nowrap"
              >
                PRODUCTS & SERVICES
              </a>
              <a
                href="#"
                className="text-white hover:text-orange-300 transition-colors font-medium text-sm whitespace-nowrap"
              >
                LEARNING
              </a>
              <a
                href="#"
                className="text-white hover:text-orange-300 transition-colors font-medium text-sm whitespace-nowrap"
              >
                SUPPORT
              </a>
              <a
                href="#"
                className="text-white hover:text-orange-300 transition-colors font-medium text-sm whitespace-nowrap"
              >
                OFFERS
              </a>
            </nav>
            <div className="flex items-center space-x-2 md:space-x-4">
              <div className="hidden sm:flex items-center space-x-2 bg-slate-600 rounded-md px-3 py-2">
                <Search className="w-4 h-4" />
                <span className="text-sm">SEARCH</span>
              </div>
              <button className="sm:hidden p-2">
                <Search className="w-5 h-5" />
              </button>
              <Button
                variant="outline"
                className="bg-transparent border-white text-white hover:bg-white hover:text-slate-700 text-xs md:text-sm px-2 md:px-4"
                onClick={() => setIsSignOnModalOpen(true)}
              >
                <User className="w-4 h-4 mr-1 md:mr-2" />
                SIGN ON
              </Button>
            </div>
          </div>
        </div>

        {isMobileMenuOpen && (
          <div className="lg:hidden absolute top-full left-0 right-0 bg-slate-700 border-t border-slate-600 z-40">
            <div className="px-4 py-6 space-y-4">
              {/* Main Navigation */}
              <div className="space-y-3">
                <a href="#" className="block text-white hover:text-orange-300 transition-colors font-medium">
                  PERSONAL
                </a>
                <a href="#" className="block text-white hover:text-orange-300 transition-colors font-medium">
                  SMALL BUSINESS
                </a>
                <a href="#" className="block text-white hover:text-orange-300 transition-colors font-medium">
                  CORPORATE & INSTITUTIONAL
                </a>
                <a href="#" className="block text-white hover:text-orange-300 transition-colors font-medium">
                  ABOUT
                </a>
              </div>
              {/* Divider */}
              <div className="border-t border-slate-600 my-4"></div>
              {/* Utility Links */}
              <div className="space-y-3 text-sm text-gray-300">
                <div className="flex items-center space-x-2">
                  <Globe className="w-4 h-4" />
                  <span>Español</span>
                </div>
                <a href="#" className="block hover:text-white transition-colors">
                  Customer Service
                </a>
                <a href="#" className="block hover:text-white transition-colors">
                  Locations
                </a>
                <a href="#" className="block hover:text-white transition-colors">
                  Security
                </a>
              </div>
              {/* Search */}
              <div className="pt-4">
                <div className="flex items-center space-x-2 bg-slate-600 rounded-md px-3 py-2">
                  <Search className="w-4 h-4" />
                  <input
                    type="text"
                    placeholder="Search..."
                    className="bg-transparent text-white placeholder-gray-300 outline-none flex-1"
                  />
                </div>
              </div>
            </div>
          </div>
        )}
      </header>

      {/* Hero Section */}
      <section className="relative bg-gray-100 overflow-hidden">
        {/* Large PNC Background Text */}
        <div className="absolute inset-0 flex items-center justify-start pl-4 md:pl-8">
          <span className="text-[6rem] sm:text-[8rem] md:text-[12rem] lg:text-[20rem] font-bold text-gray-200 select-none leading-none">
            PNC
          </span>
        </div>

        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8 sm:py-12 md:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 sm:gap-8 md:gap-12 items-center">
            {/* Left Content */}
            <div className="space-y-4 md:space-y-6 text-center lg:text-left order-2 lg:order-1">
              <div>
                <h1 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl font-light text-gray-700 leading-tight">
                  Checking & Savings.
                  <br />
                  Together.
                </h1>
                <div className="w-12 sm:w-16 h-1 bg-orange-500 mt-3 sm:mt-4 mx-auto lg:mx-0"></div>
              </div>
              <div className="space-y-3 md:space-y-4">
                <h2 className="text-lg sm:text-xl md:text-2xl font-light text-gray-600">Earn up to $400</h2>
                <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                  as a new checking customer when you set up qualifying
                  <br className="hidden sm:block" />
                  direct deposit(s) to a <span className="font-medium">Virtual Wallet</span>
                  <sup>®</sup> spend account.
                </p>
              </div>
              <Button className="bg-blue-600 hover:bg-blue-700 text-white px-4 sm:px-6 md:px-8 py-2 md:py-3 text-sm sm:text-base md:text-lg">
                Get Started
              </Button>
            </div>
            {/* Right Content - Phone Mockup */}
            <div className="relative flex justify-center lg:justify-end order-1 lg:order-2">
              {/* Orange Circles Background */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="w-48 sm:w-64 md:w-80 lg:w-96 h-48 sm:h-64 md:h-80 lg:h-96 bg-orange-500 rounded-full opacity-90"></div>
                <div className="w-36 sm:w-48 md:w-64 lg:w-80 h-36 sm:h-48 md:h-64 lg:h-80 bg-orange-400 rounded-full absolute -right-8 sm:-right-12 md:-right-16 lg:-right-20 opacity-80"></div>
              </div>
              {/* Phone Mockup */}
              <div className="relative z-10 transform rotate-12 scale-50 sm:scale-60 md:scale-75 lg:scale-100">
                <div className="w-64 h-[500px] bg-white rounded-3xl shadow-2xl p-4 border-8 border-gray-800">
                  <div className="bg-gray-50 rounded-2xl h-full p-4">
                    {/* Mock spending interface */}
                    <div className="text-center mb-4">
                      <div className="text-xs text-gray-500 mb-1">SPENDING + BUDGETS</div>
                      <div className="text-sm text-gray-400">AUGUST</div>
                      <div className="text-2xl font-bold text-gray-800 mt-2">$417.00</div>
                    </div>
                    {/* Pie Chart Mockup */}
                    <div className="flex justify-center mb-4">
                      <div className="w-32 h-32 rounded-full border-8 border-blue-500 relative">
                        <div
                          className="absolute inset-0 rounded-full"
                          style={{
                            background: `conic-gradient(
                            #ef4444 0deg 60deg,
                            #f97316 60deg 120deg,
                            #eab308 120deg 180deg,
                            #22c55e 180deg 240deg,
                            #3b82f6 240deg 300deg,
                            #8b5cf6 300deg 360deg
                          )`,
                          }}
                        ></div>
                        <div className="absolute inset-4 bg-white rounded-full flex items-center justify-center">
                          <div className="text-center">
                            <div className="text-xs text-gray-500">Healthcare</div>
                            <div className="text-sm font-bold">$111</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    {/* Category List */}
                    <div className="space-y-2 text-xs">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <div className="w-3 h-3 bg-yellow-400 rounded-full"></div>
                          <span>Auto + Gas</span>
                        </div>
                        <div className="text-right">
                          <div>$90 left</div>
                          <div className="text-gray-400">$12 spent</div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <div className="w-3 h-3 bg-blue-400 rounded-full"></div>
                          <span>Bills + Utilities</span>
                        </div>
                        <div className="text-right">
                          <div>$117 left</div>
                          <div className="text-gray-400">$83 spent</div>
                        </div>
                      </div>
                      <div className="flex items-center justify-between">
                        <div className="flex items-center space-x-2">
                          <div className="w-3 h-3 bg-green-400 rounded-full"></div>
                          <span>Entertainment</span>
                        </div>
                        <div className="text-right">
                          <div>$25 left</div>
                          <div className="text-gray-400">$75 spent</div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products & Services Section */}
      <section className="py-12 sm:py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h2 className="text-2xl sm:text-3xl md:text-4xl font-light text-gray-700 mb-2">Products & Services</h2>
          <div className="w-12 sm:w-16 h-1 bg-orange-500 mx-auto mb-6 sm:mb-8"></div>
          <p className="text-lg sm:text-xl text-gray-600 mb-12 sm:mb-16">Explore and apply online.</p>
          {/* Service Icons Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4 sm:gap-6 lg:gap-8">
            {/* Checking */}
            <div className="flex flex-col items-center space-y-4">
              <div className="w-16 h-16 bg-orange-100 rounded-lg flex items-center justify-center">
                <svg className="w-8 h-8 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                  />
                </svg>
              </div>
              <div>
                <h3 className="font-medium text-blue-600 hover:text-blue-800 cursor-pointer">Checking →</h3>
              </div>
            </div>
            {/* Credit Cards */}
            <div className="flex flex-col items-center space-y-4">
              <div className="w-16 h-16 bg-orange-100 rounded-lg flex items-center justify-center">
                <svg className="w-8 h-8 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                  />
                </svg>
              </div>
              <div>
                <h3 className="font-medium text-blue-600 hover:text-blue-800 cursor-pointer">Credit Cards →</h3>
              </div>
            </div>
            {/* Savings */}
            <div className="flex flex-col items-center space-y-4">
              <div className="w-16 h-16 bg-orange-100 rounded-lg flex items-center justify-center">
                <svg className="w-8 h-8 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M17 9V7a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2m2 4h10a2 2 0 002-2v-6a2 2 0 00-2-2H9a2 2 0 00-2 2v6a2 2 0 002 2zm7-5a2 2 0 11-4 0 2 2 0 014 0z"
                  />
                </svg>
              </div>
              <div>
                <h3 className="font-medium text-blue-600 hover:text-blue-800 cursor-pointer">Savings →</h3>
              </div>
            </div>
            {/* Home Loans */}
            <div className="flex flex-col items-center space-y-4">
              <div className="w-16 h-16 bg-orange-100 rounded-lg flex items-center justify-center">
                <svg className="w-8 h-8 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"
                  />
                </svg>
              </div>
              <div>
                <h3 className="font-medium text-blue-600 hover:text-blue-800 cursor-pointer">Home Loans →</h3>
              </div>
            </div>
            {/* Retirement */}
            <div className="flex flex-col items-center space-y-4">
              <div className="w-16 h-16 bg-orange-100 rounded-lg flex items-center justify-center">
                <svg className="w-8 h-8 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M12 8c-1.657 0-3 .895-3 2s1.343 2 3 2 3 .895 3 2m0-8c1.11 0 2.08.402 2.599 1M12 8V7m0 1v8m0 0v1m0-1c-1.11 0-2.08-.402-2.599-1M21 12a9 9 0 11-18 0 9 9 0 0118 0z"
                  />
                </svg>
              </div>
              <div>
                <h3 className="font-medium text-blue-600 hover:text-blue-800 cursor-pointer">Retirement →</h3>
              </div>
            </div>
            {/* Auto Loans */}
            <div className="flex flex-col items-center space-y-4">
              <div className="w-16 h-16 bg-orange-100 rounded-lg flex items-center justify-center">
                <svg className="w-8 h-8 text-orange-500" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={1.5}
                    d="M8 7h12m0 0l-4-4m4 4l-4 4m0 6H4m0 0l4 4m-4-4l4-4"
                  />
                </svg>
              </div>
              <div>
                <h3 className="font-medium text-blue-600 hover:text-blue-800 cursor-pointer">Auto Loans →</h3>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Boring Before Brilliant Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
            {/* Left - Scott Dixon Image */}
            <div className="flex justify-center lg:justify-start order-2 lg:order-1">
              <div className="w-64 sm:w-72 md:w-80 h-64 sm:h-72 md:h-80 rounded-full overflow-hidden">
                <Image
                  src="/scott-dixon.jpg"
                  alt="Scott Dixon celebrating INDYCAR victory"
                  width={320}
                  height={320}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            {/* Right - Content */}
            <div className="space-y-4 sm:space-y-6 text-center lg:text-left order-1 lg:order-2">
              <div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-light text-gray-700 mb-3 sm:mb-4">
                  Boring Before Brilliant
                </h2>
                <div className="w-12 sm:w-16 h-1 bg-orange-500 mx-auto lg:mx-0"></div>
              </div>
              <div className="space-y-3 sm:space-y-4">
                <p className="text-lg sm:text-xl text-gray-600 leading-relaxed">
                  Winning is in the details
                  <br />
                  with Scott Dixon
                </p>
                <p className="text-base sm:text-lg text-gray-600">6x INDYCAR Series Champion</p>
              </div>
              <div className="space-y-3 sm:space-y-4">
                <a
                  href="#"
                  className="inline-flex items-center text-blue-600 hover:text-blue-800 font-medium text-sm sm:text-base"
                >
                  <span className="mr-2">🔗</span>
                  View Scott's Story
                </a>
                <div>
                  <Button className="bg-blue-600 hover:bg-blue-700 text-white px-4 sm:px-6 lg:px-8 py-2 sm:py-3 text-sm sm:text-base lg:text-lg">
                    Learn What Boring Banking Can Do for You →
                  </Button>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Financial Wellness Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-slate-700 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
            {/* Left - Content */}
            <div className="space-y-4 sm:space-y-6 text-center lg:text-left">
              <div>
                <h2 className="text-2xl sm:text-3xl md:text-4xl font-light mb-3 sm:mb-4">Financial Wellness</h2>
                <div className="w-12 sm:w-16 h-1 bg-orange-500 mx-auto lg:mx-0"></div>
              </div>
              <p className="text-lg sm:text-xl leading-relaxed text-gray-100">
                We can help you get a clear picture of where you are today and help you plan for the future you want
                with manageable, actionable steps.
              </p>
              <div className="pt-4 sm:pt-8">
                <a
                  href="#"
                  className="inline-flex items-center text-white hover:text-orange-300 font-medium text-base sm:text-lg transition-colors"
                >
                  Learn more and schedule your Financial Wellness conversation today →
                </a>
              </div>
            </div>
            {/* Right - Illustration */}
            <div className="flex justify-center lg:justify-end">
              <div className="w-72 sm:w-80 md:w-96 h-48 sm:h-56 md:h-64">
                <Image
                  src="/financial-wellness-illustration.jpg"
                  alt="Financial wellness planning illustration"
                  width={384}
                  height={256}
                  className="w-full h-full object-contain"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mobile App Section */}
      <section className="py-12 sm:py-16 lg:py-20 bg-gray-50 relative overflow-hidden">
        {/* Orange Circles Background */}
        <div className="absolute bottom-0 right-0 hidden sm:block">
          <div className="w-48 sm:w-64 h-24 sm:h-32 bg-orange-500 rounded-full transform translate-x-24 sm:translate-x-32"></div>
          <div className="w-36 sm:w-48 h-18 sm:h-24 bg-slate-700 rounded-full transform translate-x-18 sm:translate-x-24 -translate-y-6 sm:-translate-y-8"></div>
          <div className="w-24 sm:w-32 h-12 sm:h-16 bg-orange-400 rounded-full transform translate-x-12 sm:translate-x-16 -translate-y-8 sm:-translate-y-12"></div>
        </div>
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Header */}
          <div className="text-center mb-12 sm:mb-16">
            <h2 className="text-2xl sm:text-3xl md:text-4xl font-light text-gray-700 mb-3 sm:mb-4">Mobile App</h2>
            <div className="w-12 sm:w-16 h-1 bg-orange-500 mx-auto mb-6 sm:mb-8"></div>
            <p className="text-lg sm:text-xl text-gray-600">
              Bank anytime, anywhere. Get started with the PNC Mobile App. <sup className="text-blue-600">[1]</sup>
            </p>
          </div>
          {/* Content Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 sm:gap-12 lg:gap-16 items-center">
            {/* Left - Content */}
            <div className="space-y-4 sm:space-y-6 text-center lg:text-left">
              <div>
                <h3 className="text-xl sm:text-2xl font-medium text-gray-700 mb-3 sm:mb-4">Visualize Your Money</h3>
                <div className="w-10 sm:w-12 h-1 bg-blue-600 mb-4 sm:mb-6 mx-auto lg:mx-0"></div>
              </div>
              <p className="text-gray-600 leading-relaxed text-sm sm:text-base">
                With your Virtual Wallet account, use Money Bar® to see how much is available to spend with your Free
                Balance, what you've scheduled for bills and how much you've set aside for goals.
              </p>
              <p className="text-xs sm:text-sm text-gray-500 italic">Image for illustrative purposes only.</p>
            </div>
            {/* Right - Phone Mockup */}
            <div className="flex justify-center lg:justify-end">
              <div className="relative scale-75 sm:scale-90 lg:scale-100">
                {/* Phone Frame */}
                <div className="w-72 h-[580px] bg-black rounded-[3rem] p-2 shadow-2xl">
                  <div className="w-full h-full bg-white rounded-[2.5rem] overflow-hidden">
                    {/* Phone Screen Content */}
                    <div className="p-6 h-full">
                      {/* Status Bar */}
                      <div className="flex justify-between items-center mb-6 text-xs">
                        <span className="font-medium">9:41</span>
                        <div className="flex space-x-1">
                          <div className="w-4 h-2 bg-black rounded-sm"></div>
                          <div className="w-4 h-2 bg-black rounded-sm"></div>
                          <div className="w-4 h-2 bg-black rounded-sm"></div>
                        </div>
                      </div>
                      {/* App Header */}
                      <div className="text-center mb-6">
                        <div className="text-xs text-gray-500 mb-2">SPENDING + BUDGETS</div>
                        <div className="flex items-center justify-center space-x-4 mb-2">
                          <button className="text-gray-400">‹</button>
                          <span className="text-sm font-medium">AUGUST</span>
                          <button className="text-gray-400">›</button>
                        </div>
                        <div className="text-2xl font-bold">$417.00</div>
                      </div>
                      {/* Balance Bar */}
                      <div className="mb-6">
                        <div className="flex rounded-full overflow-hidden h-3 mb-2">
                          <div className="bg-orange-500 flex-1"></div>
                          <div className="bg-green-500 flex-1"></div>
                          <div className="bg-blue-600 flex-1"></div>
                        </div>
                        <div className="flex justify-between text-xs text-gray-500">
                          <span>$850.00</span>
                          <span>$1,075.00</span>
                          <span>$350.00</span>
                        </div>
                      </div>
                      {/* Make a Transfer Button */}
                      <div className="mb-6">
                        <button className="w-full bg-orange-500 text-white py-3 rounded-lg font-medium">
                          MAKE A TRANSFER
                        </button>
                      </div>
                      {/* Transaction List */}
                      <div className="space-y-3">
                        <div className="flex items-center justify-between py-2 border-b border-gray-100">
                          <div className="flex items-center space-x-3">
                            <div className="w-2 h-2 bg-red-500 rounded-full"></div>
                            <span className="text-sm">Car Payment</span>
                          </div>
                          <div className="text-right">
                            <div className="text-sm font-medium">Aug 15</div>
                            <div className="text-xs text-gray-500">$425.00</div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between py-2 border-b border-gray-100">
                          <div className="flex items-center space-x-3">
                            <div className="w-2 h-2 bg-orange-500 rounded-full"></div>
                            <span className="text-sm">Check Bill</span>
                          </div>
                          <div className="text-right">
                            <div className="text-sm font-medium">Aug 14</div>
                            <div className="text-xs text-gray-500">$75.00</div>
                          </div>
                        </div>
                        <div className="flex items-center justify-between py-2 border-b border-gray-100">
                          <div className="flex items-center space-x-3">
                            <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                            <span className="text-sm">Subscription</span>
                          </div>
                          <div className="text-right">
                            <div className="text-sm font-medium">Aug 13</div>
                            <div className="text-xs text-gray-500">$12.99</div>
                          </div>
                        </div>
                      </div>
                      {/* Bottom Navigation */}
                      <div className="absolute bottom-6 left-6 right-6">
                        <div className="flex justify-between items-center">
                          <div className="text-center">
                            <div className="w-8 h-8 bg-gray-200 rounded-full mb-1"></div>
                            <span className="text-xs text-gray-500">Bill Pay</span>
                          </div>
                          <div className="text-center">
                            <div className="w-8 h-8 bg-gray-200 rounded-full mb-1"></div>
                            <span className="text-xs text-gray-500">Mobile Check</span>
                          </div>
                          <div className="text-center">
                            <div className="w-8 h-8 bg-gray-200 rounded-full mb-1"></div>
                            <span className="text-xs text-gray-500">Your Location</span>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* Navigation Dots */}
          <div className="flex justify-center space-x-2 mt-12 sm:mt-16">
            <button className="w-3 h-3 bg-blue-600 rounded-full"></button>
            <button className="w-3 h-3 bg-gray-300 rounded-full"></button>
            <button className="w-3 h-3 bg-gray-300 rounded-full"></button>
          </div>
          {/* Download Section */}
          <div className="text-center mt-12 sm:mt-16">
            <h3 className="text-xl sm:text-2xl font-light text-gray-700 mb-4 sm:mb-6">Download our app</h3>
            <p className="text-gray-600 text-sm sm:text-base">
              Find the PNC Mobile app in the{" "}
              <a href="#" className="text-blue-600 hover:text-blue-800 font-medium">
                📱 App Store
              </a>{" "}
              or{" "}
              <a href="#" className="text-blue-600 hover:text-blue-800 font-medium">
                📱 Google Play
              </a>
              .
            </p>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-slate-700 text-white py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8 mb-12">
            {/* Column 1 - Main Navigation */}
            <div className="space-y-4">
              <a href="#" className="block text-white hover:text-orange-300 transition-colors font-medium">
                PERSONAL
              </a>
              <a href="#" className="block text-white hover:text-orange-300 transition-colors font-medium">
                SMALL BUSINESS
              </a>
              <a href="#" className="block text-white hover:text-orange-300 transition-colors font-medium">
                CORPORATE & INSTITUTIONAL
              </a>
            </div>
            {/* Column 2 - Support */}
            <div>
              <h3 className="text-white font-medium mb-4">SUPPORT</h3>
              <div className="space-y-3">
                <a href="#" className="block text-gray-300 hover:text-white transition-colors">
                  Accessible Banking
                </a>
                <a href="#" className="block text-gray-300 hover:text-white transition-colors">
                  Customer Service
                </a>
                <a href="#" className="block text-gray-300 hover:text-white transition-colors">
                  @PNCBank_Help
                </a>
                <a href="#" className="block text-gray-300 hover:text-white transition-colors">
                  Feedback
                </a>
              </div>
            </div>
            {/* Column 3 - On The Go */}
            <div>
              <h3 className="text-white font-medium mb-4">ON THE GO</h3>
              <div className="space-y-3">
                <a href="#" className="block text-gray-300 hover:text-white transition-colors">
                  Locate ATM/Branch
                </a>
                <a href="#" className="block text-gray-300 hover:text-white transition-colors">
                  Mobile Apps Directory
                </a>
              </div>
            </div>
            {/* Column 4 - About */}
            <div>
              <h3 className="text-white font-medium mb-4">ABOUT</h3>
              <div className="space-y-3">
                <a href="#" className="block text-gray-300 hover:text-white transition-colors">
                  Careers
                </a>
                <a href="#" className="block text-gray-300 hover:text-white transition-colors">
                  Corporate Responsibility
                </a>
              </div>
            </div>
          </div>
          {/* Bottom Footer */}
          <div className="border-t border-slate-600 pt-8">
            <div className="flex flex-col lg:flex-row justify-between items-start lg:items-center space-y-6 lg:space-y-0">
              {/* Legal Links */}
              <div className="flex flex-wrap items-center gap-x-6 gap-y-2 text-sm text-gray-300">
                <a href="#" className="hover:text-white transition-colors">
                  Security
                </a>
                <span className="text-gray-500">|</span>
                <a href="#" className="hover:text-white transition-colors">
                  Terms & Conditions
                </a>
                <span className="text-gray-500">|</span>
                <a href="#" className="hover:text-white transition-colors">
                  Privacy Policy
                </a>
                <span className="text-gray-500">|</span>
                <a href="#" className="hover:text-white transition-colors">
                  Cookie Preferences
                </a>
                <span className="text-gray-500">|</span>
                <a href="#" className="hover:text-white transition-colors">
                  Do Not Sell or Share My Personal Information
                </a>
              </div>
              {/* Social Media Icons */}
              <div className="flex items-center space-x-4">
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                  </svg>
                </a>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M22.46 6c-.77.35-1.6.58-2.46.69.88-.53 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                  </svg>
                </a>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
                  </svg>
                </a>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12.017 0C5.396 0 .029 5.367.029 11.987c0 5.079 3.158 9.417 7.618 11.174-.105-.949-.199-2.403.041-3.439.219-.937 1.406-5.957 1.406-5.957s-.359-.72-.359-1.781c0-1.663.967-2.911 2.168-2.911 1.024 0 1.518.769 1.518 1.688 0 1.029-.653 2.567-.992 3.992-.285 1.193.6 2.165 1.775 2.165 2.128 0 3.768-2.245 3.768-5.487 0-2.861-2.063-4.869-5.008-4.869-3.41 0-5.409 2.562-5.409 5.199 0 1.033.394 2.143.889 2.741.097.118.112.221.085.345-.09.375-.293 1.199-.334 1.363-.053.225-.172.271-.402.165-1.495-.69-2.433-2.878-2.433-4.646 0-3.776 2.748-7.252 7.92-7.252 4.158 0 7.392 2.967 7.392 6.923 0 4.135-2.607 7.462-6.233 7.462-1.214 0-2.357-.629-2.75-1.378l-.748 2.853c-.271 1.043-1.002 2.35-1.492 3.146C9.57 23.812 10.763 24.009 12.017 24.009c6.624 0 11.99-5.367 11.99-11.988C24.007 5.367 18.641.001 12.017.001z" />
                  </svg>
                </a>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.073-1.689-.073-4.849 0-3.204.013-3.663.072-4.849.196-4.354 2.617-6.78 6.979-6.98 1.281-.057 1.689-.069 4.948-.069zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.2-6.78 2.618-6.98 6.98-.059 1.281-.073 1.689-.073 4.948 0 3.259.014 3.668.072 4.948.2 4.358 2.618 6.78 6.98 6.98 1.281.058 1.69.073 4.949.073 4.354 0 6.782-2.618 6.979-6.98.059-1.28.073-1.689.073-4.948 0-3.259-.014-3.667-.072-4.947-.196-4.354-2.617-6.78-6.979-6.98-1.281-.059-1.69-.073-4.949-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.79-4-4 0-2.209 1.791-4 4-4s4 1.791 4 4c0 2.21-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z" />
                  </svg>
                </a>
                <a href="#" className="text-gray-300 hover:text-white transition-colors">
                  <svg className="w-5 h-5" fill="currentColor" viewBox="0 0 24 24">
                    <path d="M23.498 6c-.77.35-1.6.58-2.46.69.88-.53 1.798-1.574 2.165-2.724-.951.564-2.005.974-3.127 1.195-.897-.957-2.178-1.555-3.594-1.555-3.179 0-5.515 2.966-4.797 6.045-4.091-.205-7.719-2.165-10.148-5.144-1.29 2.213-.669 5.108 1.523 6.574-.806-.026-1.566-.247-2.229-.616-.054 2.281 1.581 4.415 3.949 4.89-.693.188-1.452.232-2.224.084.626 1.956 2.444 3.379 4.6 3.419-2.07 1.623-4.678 2.348-7.29 2.04 2.179 1.397 4.768 2.212 7.548 2.212 9.142 0 14.307-7.721 13.995-14.646.962-.695 1.797-1.562 2.457-2.549z" />
                  </svg>
                </a>
              </div>
            </div>
            {/* Copyright */}
            <div className="mt-8 text-sm text-gray-300">
              ©2025 The PNC Financial Services Group, Inc. All rights reserved.
            </div>
          </div>
        </div>
      </footer>

      {/* Sign On Modal */}
      <SignOnModal isOpen={isSignOnModalOpen} onClose={() => setIsSignOnModalOpen(false)} />
    </div>
  )
}
