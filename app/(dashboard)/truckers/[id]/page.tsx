"use client";

import { useParams, useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { ArrowLeft, User, Building2, CreditCard, FileText, Image as ImageIcon, Mail, Phone, Truck, MapPin, Calendar } from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

export default function TruckerProfilePage() {
  const params = useParams();
  const router = useRouter();
  const truckerId = params.id as string;

  const [formData, setFormData] = useState({
    // Basic Details
    name: "Prince Singh",
    companyName: "Singh Express Carriers",
    email: "prince.singh@singhexpress.com",
    mobile: "+91 98765 43210",
    alternatePhone: "+91 98765 43211",
    website: "www.singhexpress.com",
    
    // Business Details
    yearsInBusiness: "5-10",
    fleetSize: "10-20",
    officeAddress: "Plot No. 45, Transport Nagar, Industrial Area Phase 2",
    state: "Karnataka",
    city: "Bangalore",
    pinCode: "560058",
    registrationNumber: "KA-2018-SEC-123456",
    establishedYear: "2015",
    
    // Bank Details
    bankName: "hdfc",
    accountNumber: "50200012345678",
    confirmAccountNumber: "50200012345678",
    ifscCode: "HDFC0001234",
    accountHolderName: "Singh Express Carriers Pvt Ltd",
    branchName: "Bangalore - Koramangala",
    
    // KYC Details
    pan: "ABCPS1234D",
    gst: "29ABCPS1234D1Z5",
    aadhar: "1234 5678 9012",
    
    // Additional Stats
    totalVehicles: 15,
    completedLoads: 342,
    rating: 4.8,
    activeLoads: 8,
  });

  const [hoveredDoc, setHoveredDoc] = useState<string | null>(null);

  const handleInputChange = (field: string, value: string) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    // Handle form submission
    console.log("Form submitted:", formData);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 py-6 space-y-5">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex items-center gap-3"
        >
          <Button
            variant="outline"
            size="sm"
            onClick={() => router.back()}
            className="h-9 w-9 p-0 rounded-lg hover:bg-gray-100"
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-gray-900">Profile</h1>
            <p className="text-sm text-gray-500">Dashboard</p>
          </div>
        </motion.div>

        {/* Profile Header Card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="border border-gray-200">
            <div className="p-5">
              <div className="flex items-center justify-between">
                {/* Left Section: Avatar + Info */}
                <div className="flex items-center gap-4">
                  <div className="h-16 w-16 rounded-xl bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center text-white text-xl font-bold">
                    {formData.name.split(" ").map(n => n[0]).join("")}
                  </div>
                  
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">{formData.name}</h2>
                    <p className="text-sm text-gray-600 mt-0.5">{formData.companyName}</p>
                    <div className="flex items-center gap-2 mt-2">
                      <span className="px-2.5 py-1 rounded-md bg-blue-50 text-xs font-semibold text-blue-700">
                        TM ID: TM2507KA03136
                      </span>
                      <span className="px-2.5 py-1 rounded-md bg-emerald-50 text-xs font-semibold text-emerald-700">
                        ✓ Verified
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right Section: Stats */}
                <div className="flex items-center gap-3">
                  <div className="px-4 py-3 rounded-lg bg-blue-50 border border-blue-100 min-w-[130px]">
                    <div className="flex items-center gap-2 mb-1">
                      <Truck className="h-4 w-4 text-blue-600" />
                      <p className="text-xs font-medium text-blue-600">Total Vehicles</p>
                    </div>
                    <p className="text-2xl font-bold text-blue-900">{formData.totalVehicles}</p>
                  </div>
                  
                  <div className="px-4 py-3 rounded-lg bg-amber-50 border border-amber-100 min-w-[130px]">
                    <div className="flex items-center gap-2 mb-1">
                      <Calendar className="h-4 w-4 text-amber-600" />
                      <p className="text-xs font-medium text-amber-600">Active Loads</p>
                    </div>
                    <p className="text-2xl font-bold text-amber-900">{formData.activeLoads}</p>
                  </div>
                  
                  <div className="px-4 py-3 rounded-lg bg-purple-50 border border-purple-100 min-w-[130px]">
                    <div className="flex items-center gap-2 mb-1">
                      <MapPin className="h-4 w-4 text-purple-600" />
                      <p className="text-xs font-medium text-purple-600">Location</p>
                    </div>
                    <p className="text-base font-bold text-purple-900">{formData.city}</p>
                  </div>
                </div>
              </div>

              {/* Action Buttons - Bottom */}
              <div className="flex gap-2 mt-5 pt-5 border-t border-gray-100">
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="gap-2"
                  onClick={() => window.location.href = `mailto:${formData.email}`}
                >
                  <Mail className="h-4 w-4" />
                  Send Email
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="gap-2"
                  onClick={() => window.location.href = `tel:${formData.mobile}`}
                >
                  <Phone className="h-4 w-4" />
                  Call
                </Button>
                <Button
                  type="button"
                  size="sm"
                  className="gap-2 bg-blue-600 hover:bg-blue-700"
                  onClick={() => router.push(`/truckers/${truckerId}/vehicles`)}
                >
                  <Truck className="h-4 w-4" />
                  View Trucks
                </Button>
              </div>
            </div>
          </Card>
        </motion.div>

        <form onSubmit={handleSubmit} className="space-y-5">
          {/* Basic Details */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.15 }}
          >
            <Card className="border border-gray-200">
              <div className="p-5">
                <div className="flex items-center gap-3 mb-5">
                  <div className="h-10 w-10 rounded-lg bg-blue-600 flex items-center justify-center">
                    <User className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">Basic Details</h3>
                </div>
                
                <div className="grid gap-6 md:grid-cols-2">
                {/* Name */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.name}
                    onChange={(e) => handleInputChange("name", e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm"
                    placeholder="Enter your name"
                  />
                </div>

                {/* Company Name */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Company Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.companyName}
                    onChange={(e) => handleInputChange("companyName", e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm"
                    placeholder="Enter company name"
                  />
                </div>

                {/* Email */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    value={formData.email}
                    onChange={(e) => handleInputChange("email", e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm"
                    placeholder="Enter email address"
                  />
                </div>

                {/* Mobile No */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Mobile No <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    value={formData.mobile}
                    onChange={(e) => handleInputChange("mobile", e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm"
                    placeholder="Enter mobile number"
                  />
                </div>

                {/* Alternate Phone */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Alternate Phone
                  </label>
                  <input
                    type="tel"
                    value={formData.alternatePhone}
                    onChange={(e) => handleInputChange("alternatePhone", e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm"
                    placeholder="Enter alternate phone"
                  />
                </div>

                {/* Website */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Website
                  </label>
                  <input
                    type="url"
                    value={formData.website}
                    onChange={(e) => handleInputChange("website", e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all bg-white shadow-sm"
                    placeholder="Enter website URL"
                  />
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

          {/* Business Details */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="border border-gray-200">
              <div className="p-5">
                <div className="flex items-center gap-3 mb-5">
                  <div className="h-10 w-10 rounded-lg bg-purple-600 flex items-center justify-center">
                    <Building2 className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">Business Details</h3>
                </div>
              
              <div className="grid gap-6 md:grid-cols-2">
                {/* Years in Business */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Yrs in Business <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.yearsInBusiness}
                    onChange={(e) => handleInputChange("yearsInBusiness", e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all bg-white shadow-sm"
                  >
                    <option value="">Select Years</option>
                    <option value="1-3">1-3 years</option>
                    <option value="3-5">3-5 years</option>
                    <option value="5-10">5-10 years</option>
                    <option value="10-20">10-20 years</option>
                    <option value="20+">20 + years</option>
                  </select>
                </div>

                {/* Fleet Size */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Fleet Size <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.fleetSize}
                    onChange={(e) => handleInputChange("fleetSize", e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all bg-white shadow-sm"
                  >
                    <option value="">Select Fleet Size</option>
                    <option value="1-3">1-3 trucks</option>
                    <option value="3-5">3-5 trucks</option>
                    <option value="5-10">5-10 trucks</option>
                    <option value="10-20">10-20 trucks</option>
                    <option value="20+">20 + trucks</option>
                  </select>
                </div>

                {/* Office Address */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Office Address <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    value={formData.officeAddress}
                    onChange={(e) => handleInputChange("officeAddress", e.target.value)}
                    rows={3}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all bg-white shadow-sm resize-none"
                    placeholder="Enter office address"
                  />
                </div>

                {/* State */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    State <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.state}
                    onChange={(e) => handleInputChange("state", e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all bg-white shadow-sm"
                    placeholder="Enter state"
                  />
                </div>

                {/* City */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    City <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.city}
                    onChange={(e) => handleInputChange("city", e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all bg-white shadow-sm"
                    placeholder="Enter city"
                  />
                </div>

                {/* PIN Code */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    PIN Code <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={formData.pinCode}
                      onChange={(e) => handleInputChange("pinCode", e.target.value)}
                      className="w-full px-4 py-3 border-2 border-purple-300 rounded-xl focus:ring-4 focus:ring-purple-200 focus:border-purple-500 transition-all bg-gradient-to-r from-purple-50 to-pink-50 shadow-lg font-bold text-purple-900 text-lg tracking-wider"
                      placeholder="Enter PIN code"
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 px-3 py-1 bg-purple-600 text-white text-xs font-bold rounded-full">
                      PIN
                    </div>
                  </div>
                </div>

                {/* Registration Number */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Registration Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.registrationNumber}
                    onChange={(e) => handleInputChange("registrationNumber", e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all bg-white shadow-sm uppercase"
                    placeholder="Enter registration number"
                  />
                </div>

                {/* Established Year */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Established Year <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.establishedYear}
                    onChange={(e) => handleInputChange("establishedYear", e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all bg-white shadow-sm"
                    placeholder="Enter year"
                  />
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

          {/* Bank Details */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.25 }}
          >
            <Card className="border border-gray-200">
              <div className="p-5">
                <div className="flex items-center gap-3 mb-5">
                  <div className="h-10 w-10 rounded-lg bg-emerald-600 flex items-center justify-center">
                    <CreditCard className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">Bank Details</h3>
                </div>
              
              <div className="grid gap-6 md:grid-cols-2">
                {/* Bank Name */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Bank Name <span className="text-red-500">*</span>
                  </label>
                  <select
                    value={formData.bankName}
                    onChange={(e) => handleInputChange("bankName", e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all bg-white shadow-sm"
                  >
                    <option value="">Select Bank</option>
                    <option value="sbi">State Bank of India</option>
                    <option value="pnb">Punjab National Bank</option>
                    <option value="bob">Bank of Baroda</option>
                    <option value="icici">ICICI Bank</option>
                    <option value="hdfc">HDFC Bank</option>
                    <option value="axis">Axis Bank</option>
                    <option value="canara">Canara Bank</option>
                    <option value="union">Union Bank of India</option>
                    <option value="idbi">IDBI Bank</option>
                    <option value="indian">Indian Bank</option>
                    <option value="boi">Bank of India</option>
                    <option value="uco">UCO Bank</option>
                    <option value="iob">Indian Overseas Bank</option>
                    <option value="central">Central Bank of India</option>
                    <option value="yes">Yes Bank</option>
                    <option value="kotak">Kotak Mahindra Bank</option>
                    <option value="indusind">IndusInd Bank</option>
                    <option value="rbl">RBL Bank</option>
                    <option value="federal">Federal Bank</option>
                    <option value="sib">South Indian Bank</option>
                    <option value="cub">City Union Bank</option>
                    <option value="kvb">Karur Vysya Bank</option>
                    <option value="dcb">DCB Bank</option>
                    <option value="dhanlaxmi">Dhanlaxmi Bank</option>
                    <option value="bandhan">Bandhan Bank</option>
                    <option value="jk">Jammu & Kashmir Bank</option>
                    <option value="tmb">Tamilnad Mercantile Bank</option>
                    <option value="au">AU Small Finance Bank</option>
                    <option value="equitas">Equitas Small Finance Bank</option>
                    <option value="suryoday">Suryoday Small Finance Bank</option>
                    <option value="utkarsh">Utkarsh Small Finance Bank</option>
                    <option value="nesf">North East Small Finance Bank</option>
                  </select>
                </div>

                {/* Account Number */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Account Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.accountNumber}
                    onChange={(e) => handleInputChange("accountNumber", e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all bg-white shadow-sm"
                    placeholder="Enter account number"
                  />
                </div>

                {/* Re-Enter Account Number */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Re-Enter Account Number <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.confirmAccountNumber}
                    onChange={(e) => handleInputChange("confirmAccountNumber", e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all bg-white shadow-sm"
                    placeholder="Re-enter account number"
                  />
                </div>

                {/* IFSC Code */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    IFSC Code <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.ifscCode}
                    onChange={(e) => handleInputChange("ifscCode", e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all bg-white shadow-sm uppercase"
                    placeholder="Enter IFSC code"
                  />
                </div>

                {/* Account Holder Name */}
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Account Holder Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.accountHolderName}
                    onChange={(e) => handleInputChange("accountHolderName", e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all bg-white shadow-sm"
                    placeholder="Enter account holder name"
                  />
                </div>

                {/* Branch Name */}
                <div className="md:col-span-2">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Branch Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    value={formData.branchName}
                    onChange={(e) => handleInputChange("branchName", e.target.value)}
                    className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-all bg-white shadow-sm"
                    placeholder="Enter branch name"
                  />
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

          {/* KYC Details */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="border border-gray-200">
              <div className="p-5">
                <div className="flex items-center gap-3 mb-5">
                  <div className="h-10 w-10 rounded-lg bg-amber-600 flex items-center justify-center">
                    <FileText className="h-5 w-5 text-white" />
                  </div>
                  <h3 className="text-lg font-bold text-gray-900">KYC Details</h3>
                </div>
              
              <div className="grid gap-6 md:grid-cols-3">
                {/* PAN */}
                <div className="relative">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    PAN <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={formData.pan}
                      onChange={(e) => handleInputChange("pan", e.target.value)}
                      onMouseEnter={() => setHoveredDoc("pan")}
                      onMouseLeave={() => setHoveredDoc(null)}
                      className="w-full px-4 py-3 border-2 border-amber-300 rounded-xl focus:ring-4 focus:ring-amber-200 focus:border-amber-500 transition-all bg-gradient-to-r from-amber-50 to-yellow-50 shadow-lg font-bold text-amber-900 text-lg tracking-widest uppercase"
                      placeholder="Enter PAN"
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 px-3 py-1 bg-gradient-to-r from-amber-500 to-orange-500 text-white text-xs font-bold rounded-full shadow-md pointer-events-none">
                      PAN
                    </div>
                    {/* PAN Document Preview on Hover - Above */}
                    {hoveredDoc === "pan" && (
                      <div className="absolute left-0 bottom-full mb-2 z-50 pointer-events-none">
                        <div className="bg-white rounded-lg shadow-xl border border-gray-200 p-3">
                          <div className="w-56 h-36 bg-gradient-to-br from-amber-50 to-yellow-50 rounded-lg flex flex-col items-center justify-center border border-amber-200">
                            <FileText className="h-10 w-10 text-amber-600 mb-2" />
                            <span className="text-sm font-bold text-amber-900">PAN Card</span>
                            <span className="text-base font-bold text-amber-700 mt-2 tracking-wider">{formData.pan}</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* GST */}
                <div className="relative">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    GST <span className="text-red-500">*</span>
                  </label>
                  <div className="relative">
                    <input
                      type="text"
                      value={formData.gst}
                      onChange={(e) => handleInputChange("gst", e.target.value)}
                      onMouseEnter={() => setHoveredDoc("gst")}
                      onMouseLeave={() => setHoveredDoc(null)}
                      className="w-full px-4 py-3 border-2 border-blue-300 rounded-xl focus:ring-4 focus:ring-blue-200 focus:border-blue-500 transition-all bg-gradient-to-r from-blue-50 to-cyan-50 shadow-lg font-bold text-blue-900 text-lg tracking-wider uppercase"
                      placeholder="Enter GST"
                    />
                    <div className="absolute right-3 top-1/2 -translate-y-1/2 px-3 py-1 bg-gradient-to-r from-blue-500 to-cyan-500 text-white text-xs font-bold rounded-full shadow-md pointer-events-none">
                      GST
                    </div>
                    {/* GST Document Preview on Hover - Above */}
                    {hoveredDoc === "gst" && (
                      <div className="absolute left-0 bottom-full mb-2 z-50 pointer-events-none">
                        <div className="bg-white rounded-lg shadow-xl border border-gray-200 p-3">
                          <div className="w-56 h-36 bg-gradient-to-br from-blue-50 to-cyan-50 rounded-lg flex flex-col items-center justify-center border border-blue-200">
                            <FileText className="h-10 w-10 text-blue-600 mb-2" />
                            <span className="text-sm font-bold text-blue-900">GST Certificate</span>
                            <span className="text-base font-bold text-blue-700 mt-2 tracking-wider">{formData.gst}</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>

                {/* Aadhar */}
                <div className="relative">
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Aadhar <span className="text-red-500">*</span>
                  </label>
                  <div className="relative group">
                    <div className="relative">
                      <input
                        type="text"
                        value={formData.aadhar}
                        onChange={(e) => handleInputChange("aadhar", e.target.value)}
                        onMouseEnter={() => setHoveredDoc("aadhar")}
                        onMouseLeave={() => setHoveredDoc(null)}
                        className="w-full px-4 py-3 border-2 border-rose-300 rounded-xl focus:ring-4 focus:ring-rose-200 focus:border-rose-500 transition-all bg-gradient-to-r from-rose-50 to-pink-50 shadow-lg font-bold text-rose-900 text-lg tracking-widest"
                        placeholder="Enter Aadhar"
                      />
                      <div className="absolute right-3 top-1/2 -translate-y-1/2 px-3 py-1 bg-gradient-to-r from-rose-500 to-pink-500 text-white text-xs font-bold rounded-full shadow-md pointer-events-none">
                        AADHAR
                      </div>
                    </div>
                    {/* Aadhar Document Preview on Hover - Above */}
                    {hoveredDoc === "aadhar" && (
                      <div className="absolute left-0 bottom-full mb-2 z-50 pointer-events-none">
                        <div className="bg-white rounded-lg shadow-xl border border-gray-200 p-3">
                          <div className="w-56 h-36 bg-gradient-to-br from-rose-50 to-pink-50 rounded-lg flex flex-col items-center justify-center border border-rose-200">
                            <FileText className="h-10 w-10 text-rose-600 mb-2" />
                            <span className="text-sm font-bold text-rose-900">Aadhar Card</span>
                            <span className="text-base font-bold text-rose-700 mt-2 tracking-wider">{formData.aadhar}</span>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

          {/* Submit Button */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.35 }}
            className="flex justify-end gap-3"
          >
            <Button 
              type="button" 
              variant="outline" 
              onClick={() => router.back()}
              className="px-6 py-2"
            >
              Cancel
            </Button>
            <Button 
              type="submit"
              className="px-6 py-2 bg-blue-600 hover:bg-blue-700"
            >
              Save Profile
            </Button>
          </motion.div>
        </form>
      </div>
    </div>
  );
}
