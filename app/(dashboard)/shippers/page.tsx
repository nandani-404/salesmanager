"use client";

import { useState } from "react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { mockShippers, mockLoads } from "@/lib/mock-data";
import { mockTruckerBids } from "@/lib/mock-trucker-bids";
import { formatCurrency, formatDateTime, formatDate } from "@/lib/utils";
import {
  Search,
  Plus,
  Mail,
  Phone,
  TrendingUp,
  Check,
  X,
  User,
  Package,
  ArrowLeft,
  Eye,
  MapPin,
  Star,
  UserX,
  FileText,
  Clock,
  Grid3x3,
  List,
  Filter,
  Sparkles,
  Activity,
  AlertCircle,
  FileCheck,
  DollarSign,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

type ViewMode = "grid" | "profile" | "shipments" | "load-detail" | "bids";

export default function ShippersPage() {
  const [viewMode, setViewMode] = useState<ViewMode>("grid");
  const [selectedShipper, setSelectedShipper] = useState(mockShippers[0]);
  const [selectedLoad, setSelectedLoad] = useState<any>(null);
  const [searchQuery, setSearchQuery] = useState("");
  const [hoveredDoc, setHoveredDoc] = useState<string | null>(null);
  const [displayMode, setDisplayMode] = useState<"grid" | "list">("grid");
  const [showFilters, setShowFilters] = useState(false);
  const [filterStatus, setFilterStatus] = useState<"all" | "active" | "inactive">("all");
  const [flippedCards, setFlippedCards] = useState<{ [key: string]: boolean }>({});
  const [counterDialogOpen, setCounterDialogOpen] = useState<string | null>(null);
  const [counterAmount, setCounterAmount] = useState("");
  const [counterOffers, setCounterOffers] = useState<Record<string, number>>({});

  const filteredShippers = mockShippers.filter(
    (shipper) => {
      const matchesSearch = shipper.companyName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        shipper.email.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter = filterStatus === "all" ||
        (filterStatus === "active" && shipper.activeLoadsCount > 0) ||
        (filterStatus === "inactive" && shipper.activeLoadsCount === 0);
      return matchesSearch && matchesFilter;
    }
  );

  const shipperLoads = mockLoads.filter(
    (load) => load.shipperId === selectedShipper.id
  );

  const loadBids = selectedLoad
    ? mockTruckerBids.filter((bid) => bid.loadId === selectedLoad.id)
    : [];

  const getStatusBadge = (status: string) => {
    switch (status) {
      case "pending":
        return "pending";
      case "accepted":
        return "delivered";
      case "rejected":
        return "cancelled";
      case "counter-offered":
        return "in-transit";
      default:
        return "default";
    }
  };

  const handleViewProfile = (shipper: any) => {
    setSelectedShipper(shipper);
    setViewMode("profile");
  };

  const handleViewShipments = (shipper: any) => {
    setSelectedShipper(shipper);
    setViewMode("shipments");
  };

  const handleViewLoadDetail = (load: any) => {
    setSelectedLoad(load);
    setViewMode("load-detail");
  };

  const handleViewBids = (load: any) => {
    setSelectedLoad(load);
    setViewMode("bids");
  };

  const handleBackToGrid = () => {
    setViewMode("grid");
    setSelectedLoad(null);
  };

  const handleBackToShipments = () => {
    setViewMode("shipments");
    setSelectedLoad(null);
  };

  return (
    <AnimatePresence mode="wait">
      {viewMode === "grid" && (
        <motion.div
          key="grid"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.2 }}
          className="space-y-6"
        >
          {/* Page Header */}
          <div className="mb-6">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">My Shippers</h1>
            <p className="text-gray-600">Manage and track all your shipper relationships in one place</p>
          </div>

          {/* Stats Cards with Flip */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
            {/* Total Shippers Card */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="h-[140px] perspective-1000"
              onMouseEnter={() => setFlippedCards({ ...flippedCards, total: true })}
              onMouseLeave={() => setFlippedCards({ ...flippedCards, total: false })}
            >
              <div className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${flippedCards.total ? 'rotate-y-180' : ''
                }`}>
                {/* Front */}
                <Card className="absolute w-full h-full backface-hidden bg-gradient-to-br from-indigo-500 via-purple-500 to-pink-500 text-white border-0 shadow-lg hover:shadow-2xl hover:scale-[1.03] transition-all">
                  <div className="p-5">
                    <div className="flex items-center justify-between mb-2">
                      <User className="h-8 w-8 opacity-80" />
                      <span className="text-xs font-semibold bg-white/20 px-2 py-1 rounded-full">Total</span>
                    </div>
                    <p className="text-3xl font-bold mb-1">{mockShippers.length}</p>
                    <p className="text-sm opacity-90">Total Shippers</p>
                  </div>
                </Card>
                {/* Back */}
                <Card className="absolute w-full h-full backface-hidden rotate-y-180 bg-white border-0 shadow-lg">
                  <div className="p-4 h-full flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs">
                        <Sparkles className="h-3 w-3 text-violet-500" />
                        <span className="text-gray-600">+2 new this week</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <TrendingUp className="h-3 w-3 text-emerald-500" />
                        <span className="text-gray-600">↑ 12% vs last month</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <Star className="h-3 w-3 text-amber-500" />
                        <span className="text-gray-600 truncate">Top: Bharat Logistics</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <Package className="h-3 w-3 text-blue-500" />
                        <span className="text-gray-600">148 total shipments</span>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            </motion.div>

            {/* Active Shippers Card */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.15 }}
              className="h-[140px] perspective-1000"
              onMouseEnter={() => setFlippedCards({ ...flippedCards, active: true })}
              onMouseLeave={() => setFlippedCards({ ...flippedCards, active: false })}
            >
              <div className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${flippedCards.active ? 'rotate-y-180' : ''
                }`}>
                {/* Front */}
                <Card className="absolute w-full h-full backface-hidden bg-gradient-to-br from-emerald-500 via-teal-500 to-cyan-500 text-white border-0 shadow-lg hover:shadow-2xl hover:scale-[1.03] transition-all">
                  <div className="p-5">
                    <div className="flex items-center justify-between mb-2">
                      <Package className="h-8 w-8 opacity-80" />
                      <span className="text-xs font-semibold bg-white/20 px-2 py-1 rounded-full">Active</span>
                    </div>
                    <p className="text-3xl font-bold mb-1">
                      {mockShippers.filter((s) => s.activeLoadsCount > 0).length}
                    </p>
                    <p className="text-sm opacity-90">Active Shippers</p>
                  </div>
                </Card>
                {/* Back */}
                <Card className="absolute w-full h-full backface-hidden rotate-y-180 bg-white border-0 shadow-lg">
                  <div className="p-4 h-full flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs">
                        <Activity className="h-3 w-3 text-emerald-500" />
                        <span className="text-gray-600">14 active shipments</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <Check className="h-3 w-3 text-green-500" />
                        <span className="text-gray-600">6 completed today</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <Clock className="h-3 w-3 text-blue-500" />
                        <span className="text-gray-600">Avg response: 5 mins</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <Star className="h-3 w-3 text-amber-500" />
                        <span className="text-gray-600">Avg rating: 4.6</span>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            </motion.div>

            {/* Inactive Shippers Card */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="h-[140px] perspective-1000"
              onMouseEnter={() => setFlippedCards({ ...flippedCards, inactive: true })}
              onMouseLeave={() => setFlippedCards({ ...flippedCards, inactive: false })}
            >
              <div className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${flippedCards.inactive ? 'rotate-y-180' : ''
                }`}>
                {/* Front */}
                <Card className="absolute w-full h-full backface-hidden bg-gradient-to-br from-slate-500 via-gray-500 to-zinc-500 text-white border-0 shadow-lg hover:shadow-2xl hover:scale-[1.03] transition-all">
                  <div className="p-5">
                    <div className="flex items-center justify-between mb-2">
                      <UserX className="h-8 w-8 opacity-80" />
                      <span className="text-xs font-semibold bg-white/20 px-2 py-1 rounded-full">Inactive</span>
                    </div>
                    <p className="text-3xl font-bold mb-1">
                      {mockShippers.filter((s) => s.activeLoadsCount === 0).length}
                    </p>
                    <p className="text-sm opacity-90">Inactive Shippers</p>
                  </div>
                </Card>
                {/* Back */}
                <Card className="absolute w-full h-full backface-hidden rotate-y-180 bg-white border-0 shadow-lg">
                  <div className="p-4 h-full flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs">
                        <AlertCircle className="h-3 w-3 text-orange-500" />
                        <span className="text-gray-600">3 inactive this week</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <Package className="h-3 w-3 text-red-500" />
                        <span className="text-gray-600">1 no loads in 30 days</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <TrendingUp className="h-3 w-3 text-gray-500 rotate-180" />
                        <span className="text-gray-600">Activity drop: 9%</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <Phone className="h-3 w-3 text-violet-500" />
                        <span className="text-gray-600">Follow-up needed: 2</span>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            </motion.div>

            {/* Pending Shippers Card */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.25 }}
              className="h-[140px] perspective-1000"
              onMouseEnter={() => setFlippedCards({ ...flippedCards, pending: true })}
              onMouseLeave={() => setFlippedCards({ ...flippedCards, pending: false })}
            >
              <div className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${flippedCards.pending ? 'rotate-y-180' : ''
                }`}>
                {/* Front */}
                <Card className="absolute w-full h-full backface-hidden bg-gradient-to-br from-amber-500 via-orange-500 to-red-500 text-white border-0 shadow-lg hover:shadow-2xl hover:scale-[1.03] transition-all">
                  <div className="p-5">
                    <div className="flex items-center justify-between mb-2">
                      <Clock className="h-8 w-8 opacity-80" />
                      <span className="text-xs font-semibold bg-white/20 px-2 py-1 rounded-full">Pending</span>
                    </div>
                    <p className="text-3xl font-bold mb-1">
                      {mockShippers.filter((s) => s.activeLoadsCount === 0).length}
                    </p>
                    <p className="text-sm opacity-90">Pending Shippers</p>
                  </div>
                </Card>
                {/* Back */}
                <Card className="absolute w-full h-full backface-hidden rotate-y-180 bg-white border-0 shadow-lg">
                  <div className="p-4 h-full flex flex-col justify-between">
                    <div className="space-y-2">
                      <div className="flex items-center gap-2 text-xs">
                        <FileCheck className="h-3 w-3 text-orange-500" />
                        <span className="text-gray-600">2 awaiting approval</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <FileText className="h-3 w-3 text-red-500" />
                        <span className="text-gray-600">1 missing KYC docs</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <Mail className="h-3 w-3 text-violet-500" />
                        <span className="text-gray-600">Follow-up pending: 1</span>
                      </div>
                      <div className="flex items-center gap-2 text-xs">
                        <Clock className="h-3 w-3 text-blue-500" />
                        <span className="text-gray-600">Avg approval: 18 hrs</span>
                      </div>
                    </div>
                  </div>
                </Card>
              </div>
            </motion.div>
          </div>

          {/* Search Bar and View Toggle */}
          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4 mb-6">
            <div className="relative flex-1">
              <Search className="absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search shippers by name or email..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="h-12 w-full rounded-xl border border-gray-200 bg-white pl-12 pr-4 text-gray-700 placeholder:text-gray-400 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500/20 shadow-sm"
              />
            </div>
            <div className="flex gap-2 bg-white rounded-xl border border-gray-200 p-1 shadow-sm">
              <button
                onClick={() => setDisplayMode("grid")}
                className={`h-10 px-4 rounded-lg flex items-center gap-2 transition-all ${displayMode === "grid"
                  ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md"
                  : "text-gray-600 hover:bg-gray-100"
                  }`}
              >
                <Grid3x3 className="h-4 w-4" />
                <span className="text-sm font-medium">Grid</span>
              </button>
              <button
                onClick={() => setDisplayMode("list")}
                className={`h-10 px-4 rounded-lg flex items-center gap-2 transition-all ${displayMode === "list"
                  ? "bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md"
                  : "text-gray-600 hover:bg-gray-100"
                  }`}
              >
                <List className="h-4 w-4" />
                <span className="text-sm font-medium">List</span>
              </button>
            </div>

            {/* Filter Button */}
            <div className="relative">
              <Button
                onClick={() => setShowFilters(!showFilters)}
                className={`h-12 px-6 rounded-xl shadow-sm ${showFilters
                  ? "bg-indigo-600 hover:bg-indigo-700 text-white"
                  : "bg-white hover:bg-gray-50 text-gray-700 border-2 border-gray-200"
                  }`}
              >
                <Filter className="h-5 w-5 mr-2" />
                Filters
              </Button>

              {/* Filter Dropdown */}
              {showFilters && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="absolute right-0 mt-2 w-56 bg-white rounded-xl shadow-xl border border-gray-200 p-3 z-10"
                >
                  <p className="text-sm font-semibold text-gray-700 mb-3">
                    Filter by Status
                  </p>
                  <div className="space-y-2">
                    <button
                      onClick={() => setFilterStatus("all")}
                      className={`w-full text-left px-4 py-2.5 rounded-lg transition-all ${filterStatus === "all"
                        ? "bg-indigo-50 text-indigo-700 font-semibold"
                        : "text-gray-700 hover:bg-gray-50"
                        }`}
                    >
                      All Shippers
                    </button>
                    <button
                      onClick={() => setFilterStatus("active")}
                      className={`w-full text-left px-4 py-2.5 rounded-lg transition-all ${filterStatus === "active"
                        ? "bg-emerald-50 text-emerald-700 font-semibold"
                        : "text-gray-700 hover:bg-gray-50"
                        }`}
                    >
                      Active Only
                    </button>
                    <button
                      onClick={() => setFilterStatus("inactive")}
                      className={`w-full text-left px-4 py-2.5 rounded-lg transition-all ${filterStatus === "inactive"
                        ? "bg-gray-100 text-gray-700 font-semibold"
                        : "text-gray-700 hover:bg-gray-50"
                        }`}
                    >
                      Inactive Only
                    </button>
                  </div>
                </motion.div>
              )}
            </div>
          </div>

          {/* Results Count */}
          <div className="flex items-center justify-between mb-4">
            <p className="text-sm text-gray-600">
              Showing <span className="font-semibold text-gray-800">{filteredShippers.length}</span> of{" "}
              <span className="font-semibold text-gray-800">{mockShippers.length}</span> shippers
            </p>
          </div>

          {/* Shipper Cards - Grid or List View */}
          <div
            className={
              displayMode === "grid"
                ? "grid gap-5 sm:grid-cols-2 lg:grid-cols-3"
                : "flex flex-col gap-4"
            }
          >
            {filteredShippers.map((shipper, index) => (
              <motion.div
                key={shipper.id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3, delay: index * 0.05 }}
              >
                {displayMode === "grid" ? (
                  <Card className="group hover:shadow-xl transition-all duration-300 border border-gray-100 bg-white rounded-2xl overflow-hidden">
                    <CardContent className="p-0">
                      {/* Header with subtle gradient background */}
                      <div className="bg-gradient-to-br from-slate-50 to-gray-50 p-6 border-b border-gray-100">
                        <div className="flex items-start gap-4 mb-4">
                          <motion.button
                            layoutId={`profile-icon-${shipper.id}`}
                            onClick={() => handleViewProfile(shipper)}
                            className="h-14 w-14 rounded-full bg-gradient-to-br from-indigo-500 to-purple-600 hover:from-indigo-600 hover:to-purple-700 flex items-center justify-center flex-shrink-0 transition-all cursor-pointer shadow-md"
                          >
                            <User className="h-7 w-7 text-white" />
                          </motion.button>
                          <div className="flex-1">
                            <h3 className="font-bold text-gray-700 text-lg mb-1">
                              {shipper.companyName}
                            </h3>
                            <p className="text-xs text-gray-500 font-medium">
                              {shipper.shipperId}
                            </p>
                          </div>
                        </div>

                        {/* Email */}
                        <div className="flex items-center gap-2 text-sm text-gray-600 bg-white px-3 py-2 rounded-lg">
                          <Mail className="h-4 w-4 text-gray-400 flex-shrink-0" />
                          <span className="truncate">{shipper.email}</span>
                        </div>
                      </div>

                      {/* Stats Section */}
                      <div className="p-6">
                        <div className="grid grid-cols-2 gap-4 mb-5">
                          <div className="text-center p-4 rounded-xl bg-blue-50/50 border border-blue-100/50">
                            <div className="flex items-center justify-center gap-2 mb-2">
                              <Package className="h-4 w-4 text-blue-600" />
                              <p className="text-xs font-semibold text-blue-600 uppercase tracking-wide">
                                Loads
                              </p>
                            </div>
                            <p className="text-2xl font-bold text-gray-700">
                              {shipper.activeLoadsCount}
                            </p>
                          </div>
                          <div className="text-center p-4 rounded-xl bg-amber-50/50 border border-amber-100/50">
                            <div className="flex items-center justify-center gap-2 mb-2">
                              <Star className="h-4 w-4 text-amber-600" />
                              <p className="text-xs font-semibold text-amber-600 uppercase tracking-wide">
                                Rating
                              </p>
                            </div>
                            <p className="text-2xl font-bold text-gray-700">
                              {shipper.rating}
                            </p>
                          </div>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex gap-2">
                          <Button
                            variant="outline"
                            size="sm"
                            className="flex-1 border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-gray-300"
                            onClick={() => handleViewProfile(shipper)}
                          >
                            <Eye className="mr-1.5 h-4 w-4" />
                            View
                          </Button>
                          <Button
                            size="sm"
                            className="flex-1 bg-blue-600 hover:bg-blue-700 text-white"
                            onClick={() => handleViewShipments(shipper)}
                          >
                            <Package className="mr-1.5 h-4 w-4" />
                            Shipments
                          </Button>
                          <Button
                            size="sm"
                            className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white"
                          >
                            <Phone className="mr-1.5 h-4 w-4" />
                            Call
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                ) : (
                  <Card className="group hover:shadow-lg transition-all duration-300 border border-gray-100 bg-white rounded-xl overflow-hidden">
                    <CardContent className="p-5">
                      <div className="flex flex-col lg:flex-row items-start lg:items-center gap-4 lg:gap-6">
                        {/* Profile Icon */}
                        <motion.button
                          layoutId={`profile-icon-${shipper.id}`}
                          onClick={() => handleViewProfile(shipper)}
                          className="h-14 w-14 rounded-xl bg-slate-100 hover:bg-slate-200 flex items-center justify-center flex-shrink-0 cursor-pointer transition-all"
                        >
                          <User className="h-6 w-6 text-slate-600" />
                        </motion.button>

                        {/* Company Info */}
                        <div className="flex-1 min-w-0">
                          <h3 className="font-bold text-gray-700 text-base mb-1">
                            {shipper.companyName}
                          </h3>
                          <p className="text-xs text-gray-500 font-medium">
                            {shipper.shipperId}
                          </p>
                        </div>

                        {/* Stats */}
                        <div className="flex w-full lg:w-auto justify-between lg:justify-start gap-4 lg:gap-8">
                          <div className="text-center">
                            <div className="flex items-center justify-center gap-1.5 mb-1">
                              <Package className="h-3.5 w-3.5 text-blue-600" />
                              <p className="text-xs font-semibold text-blue-600 uppercase tracking-wide">
                                Loads
                              </p>
                            </div>
                            <p className="text-xl font-bold text-gray-700">
                              {shipper.activeLoadsCount}
                            </p>
                          </div>
                          <div className="text-center">
                            <div className="flex items-center justify-center gap-1.5 mb-1">
                              <Star className="h-3.5 w-3.5 text-amber-600" />
                              <p className="text-xs font-semibold text-amber-600 uppercase tracking-wide">
                                Rating
                              </p>
                            </div>
                            <p className="text-xl font-bold text-gray-700">
                              {shipper.rating}
                            </p>
                          </div>
                        </div>

                        {/* Contact */}
                        <div className="flex items-center gap-2 text-sm text-gray-600 min-w-[220px] bg-gray-50 px-4 py-2.5 rounded-lg">
                          <Mail className="h-4 w-4 text-gray-400 flex-shrink-0" />
                          <span className="truncate">{shipper.email}</span>
                        </div>

                        {/* Action Buttons */}
                        <div className="flex w-full lg:w-auto gap-2 mt-4 lg:mt-0">
                          <Button
                            variant="outline"
                            size="sm"
                            className="border-gray-200 text-gray-700 hover:bg-gray-50 hover:border-gray-300"
                            onClick={() => handleViewProfile(shipper)}
                          >
                            <Eye className="mr-1.5 h-4 w-4" />
                            View
                          </Button>
                          <Button
                            size="sm"
                            className="bg-blue-600 hover:bg-blue-700 text-white"
                            onClick={() => handleViewShipments(shipper)}
                          >
                            <Package className="mr-1.5 h-4 w-4" />
                            Shipments
                          </Button>
                          <Button
                            size="sm"
                            className="bg-emerald-600 hover:bg-emerald-700 text-white"
                          >
                            <Phone className="mr-1.5 h-4 w-4" />
                            Call
                          </Button>
                        </div>
                      </div>
                    </CardContent>
                  </Card>
                )}
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}

      {viewMode === "profile" && (
        <motion.div
          key="profile"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.3 }}
          className="space-y-6"
        >
          {/* Back Button */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
          >
            <Button variant="outline" onClick={handleBackToGrid}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Shippers
            </Button>
          </motion.div>

          {/* Profile Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.3 }}
          >
            <Card>
              <CardContent className="p-6">
                <div className="flex items-start gap-6 mb-6">
                  <motion.div
                    layoutId={`profile-icon-${selectedShipper.id}`}
                    whileHover={{ scale: 1.05, rotate: 5 }}
                    transition={{ type: "spring", stiffness: 300 }}
                    className="h-24 w-24 rounded-full bg-gradient-to-br from-blue-500 to-cyan-400 flex items-center justify-center flex-shrink-0 cursor-pointer shadow-lg hover:shadow-xl transition-shadow"
                  >
                    <User className="h-12 w-12 text-white" />
                  </motion.div>
                  <div className="flex-1">
                    <h1 className="text-2xl font-bold text-gray-700">
                      {selectedShipper.companyName}
                    </h1>
                    <p className="text-sm text-gray-500 mt-1">
                      {selectedShipper.shipperId}
                    </p>
                    <p className="text-gray-600 mt-1">
                      {selectedShipper.contactPerson}
                    </p>
                    <div className="flex items-center gap-2 mt-2">
                      <Mail className="h-4 w-4 text-gray-400" />
                      <a
                        href={`mailto:${selectedShipper.email}`}
                        className="text-sm text-indigo-600 hover:text-indigo-700 font-medium"
                      >
                        {selectedShipper.email}
                      </a>
                    </div>
                    <div className="flex items-center gap-2 mt-1">
                      <Phone className="h-4 w-4 text-gray-400" />
                      <a
                        href={`tel:${selectedShipper.phone}`}
                        className="text-sm text-gray-600 hover:text-gray-700 font-medium"
                      >
                        {selectedShipper.phone}
                      </a>
                    </div>
                  </div>
                </div>

                {/* Quick Stats */}
                <div className="grid gap-4 sm:grid-cols-4 mb-6">
                  <div className="bg-gradient-to-br from-green-50 to-emerald-50 border border-green-200 px-4 py-3 rounded-lg">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                      Total Business
                    </p>
                    <p className="text-lg font-bold text-green-700 mt-1">
                      {formatCurrency(selectedShipper.totalBusinessVolume)}
                    </p>
                  </div>
                  <div className="bg-gradient-to-br from-blue-50 to-cyan-50 border border-blue-200 px-4 py-3 rounded-lg">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                      Avg Load Value
                    </p>
                    <p className="text-lg font-bold text-blue-700 mt-1">
                      {formatCurrency(selectedShipper.averageLoadValue)}
                    </p>
                  </div>
                  <div className="bg-white border border-gray-200 px-4 py-3 rounded-lg">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                      Reliability
                    </p>
                    <div className="flex items-center gap-2 mt-1">
                      <div className="flex-1 h-2 bg-gray-200 rounded-full overflow-hidden">
                        <motion.div
                          initial={{ width: 0 }}
                          animate={{
                            width: `${selectedShipper.reliabilityScore}%`,
                          }}
                          transition={{ duration: 1, delay: 0.5 }}
                          className="h-full bg-gradient-to-r from-green-500 to-emerald-500 rounded-full"
                        />
                      </div>
                      <span className="text-sm font-bold text-green-600">
                        {selectedShipper.reliabilityScore}%
                      </span>
                    </div>
                  </div>
                  <div className="bg-gradient-to-br from-orange-50 to-amber-50 border border-orange-200 px-4 py-3 rounded-lg">
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                      Active Loads
                    </p>
                    <p className="text-lg font-bold text-orange-700 mt-1">
                      {selectedShipper.activeLoadsCount}
                    </p>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex gap-3">
                  <Button
                    variant="outline"
                    className="hover:bg-indigo-50 hover:border-indigo-300 hover:text-indigo-700 transition-all"
                  >
                    <Mail className="mr-2 h-4 w-4" />
                    Send Email
                  </Button>
                  <Button
                    variant="outline"
                    className="hover:bg-indigo-50 hover:border-indigo-300 hover:text-indigo-700 transition-all"
                  >
                    <Phone className="mr-2 h-4 w-4" />
                    Call
                  </Button>
                  <Button
                    onClick={() => handleViewShipments(selectedShipper)}
                    className="bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-700 hover:to-blue-700"
                  >
                    <Package className="mr-2 h-4 w-4" />
                    View Shipments
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* KYC Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.5 }}
          >
            <Card>
              <CardHeader className="bg-gradient-to-r from-blue-50 to-cyan-50 border-b">
                <CardTitle className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-lg bg-blue-600 flex items-center justify-center">
                    <svg
                      className="h-5 w-5 text-white"
                      fill="none"
                      viewBox="0 0 24 24"
                      stroke="currentColor"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                      />
                    </svg>
                  </div>
                  KYC Details
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="space-y-8">
                  {/* Company Registration */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.6 }}
                    className="relative"
                  >
                    <div className="flex items-center gap-2 mb-4">
                      <div className="h-6 w-1 bg-gradient-to-b from-blue-600 to-cyan-400 rounded-full" />
                      <h3 className="text-base font-semibold text-gray-700">
                        Company Registration
                      </h3>
                    </div>
                    <div className="grid gap-6 sm:grid-cols-2 pl-4">
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                          Registration Type
                        </label>
                        <div className="bg-white border border-gray-200 px-4 py-3 rounded-lg hover:border-blue-300 hover:shadow-sm transition-all">
                          <p className="text-sm font-medium text-gray-700">
                            Private Company
                          </p>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                          GST Number
                        </label>
                        <div className="bg-white border border-gray-200 px-4 py-3 rounded-lg hover:border-blue-300 hover:shadow-sm transition-all">
                          <p className="text-sm font-mono font-semibold text-blue-600">
                            27AABCU9603R1ZM
                          </p>
                        </div>
                      </div>
                      <div className="space-y-1 sm:col-span-2">
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                          Company Name (From GST)
                        </label>
                        <div className="bg-white border border-gray-200 px-4 py-3 rounded-lg hover:border-blue-300 hover:shadow-sm transition-all">
                          <p className="text-sm font-medium text-gray-700">
                            {selectedShipper.companyName}
                          </p>
                        </div>
                      </div>
                      <div className="space-y-1 sm:col-span-2 relative">
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                          GST Document
                        </label>
                        <div
                          className="relative"
                          onMouseEnter={() => setHoveredDoc("gst")}
                          onMouseLeave={() => setHoveredDoc(null)}
                        >
                          <div className="bg-gradient-to-r from-blue-50 to-cyan-50 border-2 border-dashed border-blue-300 px-4 py-3 rounded-lg hover:border-blue-500 hover:shadow-md transition-all cursor-pointer">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <div className="h-10 w-10 rounded-lg bg-blue-600 flex items-center justify-center">
                                  <svg
                                    className="h-5 w-5 text-white"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                  >
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth={2}
                                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                                    />
                                  </svg>
                                </div>
                                <div>
                                  <p className="text-sm font-semibold text-gray-700">
                                    GST_Certificate.pdf
                                  </p>
                                  <p className="text-xs text-gray-500">
                                    Hover to preview
                                  </p>
                                </div>
                              </div>
                              <Eye className="h-5 w-5 text-blue-600" />
                            </div>
                          </div>
                          {hoveredDoc === "gst" && (
                            <motion.div
                              initial={{ opacity: 0, scale: 0.95, y: 10 }}
                              animate={{ opacity: 1, scale: 1, y: 0 }}
                              exit={{ opacity: 0, scale: 0.95, y: 10 }}
                              transition={{ duration: 0.2 }}
                              className="absolute z-50 mt-2 w-96 bg-white border-2 border-blue-300 rounded-lg shadow-2xl p-4"
                            >
                              <div className="h-56 bg-gradient-to-br from-gray-100 to-gray-200 rounded flex items-center justify-center">
                                <div className="text-center">
                                  <svg
                                    className="h-14 w-14 text-gray-400 mx-auto mb-3"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                  >
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth={2}
                                      d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                                    />
                                  </svg>
                                  <p className="text-base font-semibold text-gray-700">
                                    GST Certificate
                                  </p>
                                  <p className="text-sm text-gray-500 mt-1">
                                    Document Preview
                                  </p>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  {/* Personal Details */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.7 }}
                    className="relative border-t pt-6"
                  >
                    <div className="flex items-center gap-2 mb-4">
                      <div className="h-6 w-1 bg-gradient-to-b from-violet-600 to-purple-400 rounded-full" />
                      <h3 className="text-base font-semibold text-gray-700">
                        Personal Details
                      </h3>
                    </div>
                    <div className="grid gap-6 sm:grid-cols-2 pl-4">
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                          Name (As Per PAN)
                        </label>
                        <div className="bg-white border border-gray-200 px-4 py-3 rounded-lg hover:border-violet-300 hover:shadow-sm transition-all">
                          <p className="text-sm font-medium text-gray-700">
                            {selectedShipper.contactPerson}
                          </p>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                          Date of Birth
                        </label>
                        <div className="bg-white border border-gray-200 px-4 py-3 rounded-lg hover:border-violet-300 hover:shadow-sm transition-all">
                          <p className="text-sm font-medium text-gray-700">
                            15 Jan 1985
                          </p>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                          PAN Number
                        </label>
                        <div className="bg-white border border-gray-200 px-4 py-3 rounded-lg hover:border-violet-300 hover:shadow-sm transition-all">
                          <p className="text-sm font-mono font-semibold text-violet-600">
                            ABCDE1234F
                          </p>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                          Aadhaar Number
                        </label>
                        <div className="bg-white border border-gray-200 px-4 py-3 rounded-lg hover:border-violet-300 hover:shadow-sm transition-all">
                          <p className="text-sm font-mono font-semibold text-violet-600">
                            XXXX XXXX 5678
                          </p>
                        </div>
                      </div>
                      <div className="space-y-1 relative">
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                          PAN Document
                        </label>
                        <div
                          className="relative"
                          onMouseEnter={() => setHoveredDoc("pan")}
                          onMouseLeave={() => setHoveredDoc(null)}
                        >
                          <div className="bg-gradient-to-r from-violet-50 to-purple-50 border-2 border-dashed border-violet-300 px-4 py-3 rounded-lg hover:border-violet-500 hover:shadow-md transition-all cursor-pointer">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <div className="h-10 w-10 rounded-lg bg-violet-600 flex items-center justify-center">
                                  <svg
                                    className="h-5 w-5 text-white"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                  >
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth={2}
                                      d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2"
                                    />
                                  </svg>
                                </div>
                                <div>
                                  <p className="text-sm font-semibold text-gray-700">
                                    PAN_Card.pdf
                                  </p>
                                  <p className="text-xs text-gray-500">
                                    Hover to preview
                                  </p>
                                </div>
                              </div>
                              <Eye className="h-5 w-5 text-violet-600" />
                            </div>
                          </div>
                          {hoveredDoc === "pan" && (
                            <motion.div
                              initial={{ opacity: 0, scale: 0.95, y: 10 }}
                              animate={{ opacity: 1, scale: 1, y: 0 }}
                              exit={{ opacity: 0, scale: 0.95, y: 10 }}
                              transition={{ duration: 0.2 }}
                              className="absolute z-50 mt-2 w-96 bg-white border-2 border-violet-300 rounded-lg shadow-2xl p-4"
                            >
                              <div className="h-56 bg-gradient-to-br from-violet-100 to-purple-200 rounded flex items-center justify-center">
                                <div className="text-center">
                                  <svg
                                    className="h-14 w-14 text-violet-600 mx-auto mb-3"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                  >
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth={2}
                                      d="M10 6H5a2 2 0 00-2 2v9a2 2 0 002 2h14a2 2 0 002-2V8a2 2 0 00-2-2h-5m-4 0V5a2 2 0 114 0v1m-4 0a2 2 0 104 0m-5 8a2 2 0 100-4 2 2 0 000 4zm0 0c1.306 0 2.417.835 2.83 2M9 14a3.001 3.001 0 00-2.83 2M15 11h3m-3 4h2"
                                    />
                                  </svg>
                                  <p className="text-base font-semibold text-gray-700">
                                    PAN Card
                                  </p>
                                  <p className="text-sm text-gray-500 mt-1">
                                    Document Preview
                                  </p>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </div>
                      </div>
                      <div className="space-y-1 relative">
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                          Aadhaar Document
                        </label>
                        <div
                          className="relative"
                          onMouseEnter={() => setHoveredDoc("aadhaar")}
                          onMouseLeave={() => setHoveredDoc(null)}
                        >
                          <div className="bg-gradient-to-r from-violet-50 to-purple-50 border-2 border-dashed border-violet-300 px-4 py-3 rounded-lg hover:border-violet-500 hover:shadow-md transition-all cursor-pointer">
                            <div className="flex items-center justify-between">
                              <div className="flex items-center gap-3">
                                <div className="h-10 w-10 rounded-lg bg-purple-600 flex items-center justify-center">
                                  <svg
                                    className="h-5 w-5 text-white"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                  >
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth={2}
                                      d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                                    />
                                  </svg>
                                </div>
                                <div>
                                  <p className="text-sm font-semibold text-gray-700">
                                    Aadhaar_Card.pdf
                                  </p>
                                  <p className="text-xs text-gray-500">
                                    Hover to preview
                                  </p>
                                </div>
                              </div>
                              <Eye className="h-5 w-5 text-purple-600" />
                            </div>
                          </div>
                          {hoveredDoc === "aadhaar" && (
                            <motion.div
                              initial={{ opacity: 0, scale: 0.95, y: 10 }}
                              animate={{ opacity: 1, scale: 1, y: 0 }}
                              exit={{ opacity: 0, scale: 0.95, y: 10 }}
                              transition={{ duration: 0.2 }}
                              className="absolute z-50 mt-2 w-96 bg-white border-2 border-purple-300 rounded-lg shadow-2xl p-4"
                            >
                              <div className="h-56 bg-gradient-to-br from-purple-100 to-pink-200 rounded flex items-center justify-center">
                                <div className="text-center">
                                  <svg
                                    className="h-14 w-14 text-purple-600 mx-auto mb-3"
                                    fill="none"
                                    viewBox="0 0 24 24"
                                    stroke="currentColor"
                                  >
                                    <path
                                      strokeLinecap="round"
                                      strokeLinejoin="round"
                                      strokeWidth={2}
                                      d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z"
                                    />
                                  </svg>
                                  <p className="text-base font-semibold text-gray-700">
                                    Aadhaar Card
                                  </p>
                                  <p className="text-sm text-gray-500 mt-1">
                                    Document Preview
                                  </p>
                                </div>
                              </div>
                            </motion.div>
                          )}
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  {/* Address Details */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.8 }}
                    className="relative border-t pt-6"
                  >
                    <div className="flex items-center gap-2 mb-4">
                      <div className="h-6 w-1 bg-gradient-to-b from-orange-600 to-rose-400 rounded-full" />
                      <h3 className="text-base font-semibold text-gray-700">
                        Address Details
                      </h3>
                    </div>
                    <div className="grid gap-6 sm:grid-cols-2 pl-4">
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                          State
                        </label>
                        <div className="bg-white border border-gray-200 px-4 py-3 rounded-lg hover:border-orange-300 hover:shadow-sm transition-all">
                          <p className="text-sm font-medium text-gray-700">
                            {selectedShipper.address.state}
                          </p>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                          City
                        </label>
                        <div className="bg-white border border-gray-200 px-4 py-3 rounded-lg hover:border-orange-300 hover:shadow-sm transition-all">
                          <p className="text-sm font-medium text-gray-700">
                            {selectedShipper.address.city}
                          </p>
                        </div>
                      </div>
                      <div className="sm:col-span-2 space-y-1">
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                          Address
                        </label>
                        <div className="bg-white border border-gray-200 px-4 py-3 rounded-lg hover:border-orange-300 hover:shadow-sm transition-all">
                          <p className="text-sm font-medium text-gray-700">
                            {selectedShipper.address.address}
                          </p>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                          PIN Code
                        </label>
                        <div className="bg-white border border-gray-200 px-4 py-3 rounded-lg hover:border-orange-300 hover:shadow-sm transition-all">
                          <p className="text-sm font-mono font-semibold text-orange-600">
                            {selectedShipper.address.zipCode}
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  {/* Business Details */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.9 }}
                    className="relative border-t pt-6"
                  >
                    <div className="flex items-center gap-2 mb-4">
                      <div className="h-6 w-1 bg-gradient-to-b from-emerald-600 to-teal-400 rounded-full" />
                      <h3 className="text-base font-semibold text-gray-700">
                        Business Details
                      </h3>
                    </div>
                    <div className="grid gap-6 sm:grid-cols-2 pl-4">
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                          Years in Business
                        </label>
                        <div className="bg-white border border-gray-200 px-4 py-3 rounded-lg hover:border-emerald-300 hover:shadow-sm transition-all">
                          <p className="text-sm font-medium text-gray-700">
                            10-20 years
                          </p>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                          Monthly Expected Load
                        </label>
                        <div className="bg-white border border-gray-200 px-4 py-3 rounded-lg hover:border-emerald-300 hover:shadow-sm transition-all">
                          <p className="text-sm font-semibold text-emerald-600">
                            501-600 T
                          </p>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                          Primary Contact (POC)
                        </label>
                        <div className="bg-white border border-gray-200 px-4 py-3 rounded-lg hover:border-emerald-300 hover:shadow-sm transition-all">
                          <p className="text-sm font-medium text-gray-700">
                            {selectedShipper.contactPerson}
                          </p>
                          <p className="text-xs text-gray-600 mt-1 flex items-center gap-1">
                            <Phone className="h-3 w-3" />
                            {selectedShipper.phone}
                          </p>
                        </div>
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                          Second Contact
                        </label>
                        <div className="bg-white border border-gray-200 px-4 py-3 rounded-lg hover:border-emerald-300 hover:shadow-sm transition-all">
                          <p className="text-sm font-medium text-gray-700">
                            Rahul Sharma
                          </p>
                          <p className="text-xs text-gray-600 mt-1 flex items-center gap-1">
                            <Phone className="h-3 w-3" />
                            +91-98765-43299
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>

                  {/* Credit Terms */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 0.95 }}
                    className="relative border-t pt-6"
                  >
                    <div className="flex items-center gap-2 mb-4">
                      <div className="h-6 w-1 bg-gradient-to-b from-purple-600 to-pink-400 rounded-full" />
                      <h3 className="text-base font-semibold text-gray-700">
                        Credit Terms
                      </h3>
                    </div>
                    <div className="grid gap-6 sm:grid-cols-2 pl-4">
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                          Payment Terms
                        </label>
                        <select className="w-full bg-white border border-gray-200 px-4 py-3 rounded-lg hover:border-purple-300 hover:shadow-sm transition-all text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500">
                          <option value="instant">Instant</option>
                          <option value="7">7 Days</option>
                          <option value="10">10 Days</option>
                          <option value="15" selected>
                            15 Days
                          </option>
                          <option value="30">30 Days</option>
                        </select>
                      </div>
                      <div className="space-y-1">
                        <label className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                          Advance Payment
                        </label>
                        <select className="w-full bg-white border border-gray-200 px-4 py-3 rounded-lg hover:border-purple-300 hover:shadow-sm transition-all text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-purple-500/20 focus:border-purple-500">
                          <option value="90">90%</option>
                          <option value="80" selected>
                            80%
                          </option>
                          <option value="70">70%</option>
                        </select>
                      </div>
                    </div>
                  </motion.div>

                  {/* Status & Notes */}
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ duration: 0.3, delay: 1.0 }}
                    className="relative border-t pt-6"
                  >
                    <div className="flex items-center gap-2 mb-4">
                      <div className="h-6 w-1 bg-gradient-to-b from-indigo-600 to-blue-400 rounded-full" />
                      <h3 className="text-base font-semibold text-gray-700">
                        Status & Notes
                      </h3>
                    </div>
                    <div className="grid gap-4 pl-4">
                      <div>
                        <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                          Account Status
                        </label>
                        <div className="mt-1.5 flex items-center gap-3">
                          <span className="inline-flex items-center px-4 py-2 rounded-lg bg-gradient-to-r from-amber-500 to-orange-500 text-white text-sm font-semibold shadow-sm">
                            <svg
                              className="h-4 w-4 mr-2"
                              fill="currentColor"
                              viewBox="0 0 20 20"
                            >
                              <path
                                fillRule="evenodd"
                                d="M10 18a8 8 0 100-16 8 8 0 000 16zm1-12a1 1 0 10-2 0v4a1 1 0 00.293.707l2.828 2.829a1 1 0 101.415-1.415L11 9.586V6z"
                                clipRule="evenodd"
                              />
                            </svg>
                            Pending Approval
                          </span>
                          <div className="flex gap-2">
                            <Button
                              size="sm"
                              className="bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700"
                            >
                              <Check className="mr-1 h-4 w-4" />
                              Approve
                            </Button>
                            <Button
                              size="sm"
                              variant="outline"
                              className="border-red-200 text-red-600 hover:bg-red-50"
                            >
                              <X className="mr-1 h-4 w-4" />
                              Reject
                            </Button>
                          </div>
                        </div>
                      </div>
                      <div>
                        <label className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                          Credit Notes
                        </label>
                        <div className="mt-1.5 bg-gradient-to-br from-blue-50 to-indigo-50 border border-blue-100 p-4 rounded-lg">
                          <p className="text-sm text-gray-700 leading-relaxed">
                            Reliable partner with consistent payment history.
                            Approved for extended credit terms.
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      )}

      {viewMode === "shipments" && (
        <motion.div
          key="shipments"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 100 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="space-y-6"
        >
          {/* Back Button */}
          <Button variant="outline" onClick={handleBackToGrid}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Shippers
          </Button>

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: 0.1 }}
          >
            <Card>
              <CardContent className="p-6">
                <div className="flex items-center justify-between">
                  <div>
                    <h1 className="text-2xl font-bold text-gray-700">
                      {selectedShipper.companyName}
                    </h1>
                    <p className="text-gray-600 mt-1">All Shipments</p>
                  </div>
                  <Button
                    variant="outline"
                    onClick={() => handleViewProfile(selectedShipper)}
                  >
                    <User className="mr-2 h-4 w-4" />
                    View Profile
                  </Button>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Loads List */}
          <div className="grid gap-5">
            {shipperLoads.length > 0 ? (
              shipperLoads.map((load, index) => {
                const loadBidsCount = mockTruckerBids.filter(
                  (bid) => bid.loadId === load.id
                ).length;
                return (
                  <motion.div
                    key={load.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                  >
                    <Card className="overflow-hidden border border-gray-200 hover:border-indigo-200 hover:shadow-lg transition-all duration-200">
                      <CardContent className="p-6">
                        {/* Header */}
                        <div className="flex items-start justify-between mb-5">
                          <div className="flex items-center gap-3">
                            <div className="h-12 w-12 rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 flex items-center justify-center shadow-md">
                              <Package className="h-6 w-6 text-white" />
                            </div>
                            <div>
                              <h3 className="text-lg font-bold text-gray-700">
                                {load.loadNumber}
                              </h3>
                              <Badge variant={load.status} className="mt-1">
                                {load.status}
                              </Badge>
                            </div>
                          </div>
                          <div className="text-right">
                            <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                              Price
                            </p>
                            <p className="text-2xl font-bold bg-gradient-to-r from-green-600 to-emerald-600 bg-clip-text text-transparent mt-1">
                              {formatCurrency(load.revenue)}
                            </p>
                          </div>
                        </div>

                        {/* Route */}
                        <div className="flex items-center gap-3 p-4 bg-gradient-to-r from-blue-50 to-indigo-50 rounded-lg mb-5 border border-blue-100">
                          <div className="h-8 w-8 rounded-lg bg-blue-500 flex items-center justify-center flex-shrink-0">
                            <MapPin className="h-4 w-4 text-white" />
                          </div>
                          <div className="flex items-center gap-2 text-sm flex-1">
                            <span className="font-semibold text-gray-700">
                              {load.origin.city}, {load.origin.state}
                            </span>
                            <svg
                              className="h-5 w-5 text-blue-500"
                              fill="none"
                              viewBox="0 0 24 24"
                              stroke="currentColor"
                            >
                              <path
                                strokeLinecap="round"
                                strokeLinejoin="round"
                                strokeWidth={2}
                                d="M13 7l5 5m0 0l-5 5m5-5H6"
                              />
                            </svg>
                            <span className="font-semibold text-gray-700">
                              {load.destination.city}, {load.destination.state}
                            </span>
                          </div>
                        </div>

                        {/* Details Grid */}
                        <div className="grid grid-cols-4 gap-3 mb-5">
                          <div className="bg-violet-50 border border-violet-100 p-3 rounded-lg">
                            <div className="flex items-center gap-2 mb-1">
                              <div className="h-5 w-5 rounded bg-violet-500 flex items-center justify-center">
                                <svg
                                  className="h-3 w-3 text-white"
                                  fill="none"
                                  viewBox="0 0 24 24"
                                  stroke="currentColor"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                                  />
                                </svg>
                              </div>
                              <p className="text-xs font-medium text-gray-500">
                                Material
                              </p>
                            </div>
                            <p className="text-sm font-bold text-gray-700">
                              {load.cargo.type}
                            </p>
                          </div>
                          <div className="bg-orange-50 border border-orange-100 p-3 rounded-lg">
                            <div className="flex items-center gap-2 mb-1">
                              <div className="h-5 w-5 rounded bg-orange-500 flex items-center justify-center">
                                <svg
                                  className="h-3 w-3 text-white"
                                  fill="none"
                                  viewBox="0 0 24 24"
                                  stroke="currentColor"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"
                                  />
                                </svg>
                              </div>
                              <p className="text-xs font-medium text-gray-500">
                                Weight
                              </p>
                            </div>
                            <p className="text-sm font-bold text-gray-700">
                              {(load.cargo.weight / 2204.62).toFixed(2)} T
                            </p>
                          </div>
                          <div className="bg-green-50 border border-green-100 p-3 rounded-lg">
                            <div className="flex items-center gap-2 mb-1">
                              <div className="h-5 w-5 rounded bg-green-500 flex items-center justify-center">
                                <svg
                                  className="h-3 w-3 text-white"
                                  fill="none"
                                  viewBox="0 0 24 24"
                                  stroke="currentColor"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                                  />
                                </svg>
                              </div>
                              <p className="text-xs font-medium text-gray-500">
                                Pickup Date
                              </p>
                            </div>
                            <p className="text-sm font-bold text-gray-700">
                              {formatDate(load.pickupDate)}
                            </p>
                          </div>
                          <div className="bg-rose-50 border border-rose-100 p-3 rounded-lg">
                            <div className="flex items-center gap-2 mb-1">
                              <div className="h-5 w-5 rounded bg-rose-500 flex items-center justify-center">
                                <svg
                                  className="h-3 w-3 text-white"
                                  fill="none"
                                  viewBox="0 0 24 24"
                                  stroke="currentColor"
                                >
                                  <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                                  />
                                </svg>
                              </div>
                              <p className="text-xs font-medium text-gray-500">
                                Pickup Time
                              </p>
                            </div>
                            <p className="text-sm font-bold text-gray-700">
                              10:00 AM
                            </p>
                          </div>
                        </div>

                        {/* Bids Badge */}
                        {loadBidsCount > 0 && (
                          <div className="mb-4">
                            <span className="inline-flex items-center gap-2 px-3 py-2 bg-gradient-to-r from-amber-50 to-orange-50 border border-amber-200 text-amber-700 text-xs font-semibold rounded-lg">
                              <div className="h-5 w-5 rounded bg-amber-500 flex items-center justify-center">
                                <TrendingUp className="h-3 w-3 text-white" />
                              </div>
                              {loadBidsCount}{" "}
                              {loadBidsCount === 1 ? "Bid" : "Bids"} Received
                            </span>
                          </div>
                        )}

                        {/* Actions */}
                        <div className="flex gap-3">
                          <Button
                            size="sm"
                            variant="outline"
                            className="flex-1 hover:bg-indigo-50 hover:border-indigo-300 hover:text-indigo-700"
                            onClick={() => handleViewLoadDetail(load)}
                          >
                            <Eye className="mr-2 h-4 w-4" />
                            Load Details
                          </Button>
                          <Button
                            size="sm"
                            className="flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 hover:from-indigo-700 hover:to-purple-700"
                            onClick={() => handleViewBids(load)}
                          >
                            <TrendingUp className="mr-2 h-4 w-4" />
                            View Bids ({loadBidsCount})
                          </Button>
                          <Button
                            size="sm"
                            className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white"
                          >
                            <Phone className="mr-2 h-4 w-4" />
                            Call
                          </Button>
                        </div>
                      </CardContent>
                    </Card>
                  </motion.div>
                );
              })
            ) : (
              <Card>
                <CardContent className="p-12 text-center">
                  <Package className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">
                    No shipments found for this shipper
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </motion.div>
      )}

      {viewMode === "load-detail" && selectedLoad && (
        <motion.div
          key="load-detail"
          initial={{ opacity: 0, x: 100 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: 100 }}
          transition={{ duration: 0.3, ease: "easeOut" }}
          className="space-y-6"
        >
          {/* Back Button */}
          <Button variant="outline" onClick={handleBackToShipments}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Shipments
          </Button>

          {/* Load Details Header */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            <Card className="overflow-hidden border-2 border-indigo-100">
              <div className="bg-gradient-to-r from-indigo-600 to-purple-600 p-6">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <div className="h-16 w-16 rounded-xl bg-white/20 backdrop-blur-sm flex items-center justify-center">
                      <Package className="h-8 w-8 text-white" />
                    </div>
                    <div>
                      <h1 className="text-2xl font-bold text-white">
                        {selectedLoad.loadNumber}
                      </h1>
                      <p className="text-indigo-100 mt-1">
                        {selectedShipper.companyName}
                      </p>
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-emerald-500 text-white text-sm font-semibold mb-2">
                      <svg
                        className="h-4 w-4"
                        fill="currentColor"
                        viewBox="0 0 20 20"
                      >
                        <path
                          fillRule="evenodd"
                          d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                          clipRule="evenodd"
                        />
                      </svg>
                      Active
                    </div>
                    <p className="text-3xl font-bold text-white">
                      {formatCurrency(selectedLoad.revenue)}
                    </p>
                    <p className="text-xs text-indigo-100 uppercase tracking-wide mt-1">
                      Price
                    </p>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* Route Information */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.2 }}
          >
            <Card>
              <CardHeader className="bg-gradient-to-r from-blue-50 to-cyan-50 border-b">
                <CardTitle className="flex items-center gap-2">
                  <div className="h-8 w-8 rounded-lg bg-blue-600 flex items-center justify-center">
                    <MapPin className="h-5 w-5 text-white" />
                  </div>
                  Route Information
                </CardTitle>
              </CardHeader>
              <CardContent className="p-6">
                <div className="grid gap-6 md:grid-cols-2">
                  <div className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200 p-5 rounded-xl">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="h-8 w-8 rounded-lg bg-green-600 flex items-center justify-center">
                        <svg
                          className="h-4 w-4 text-white"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z"
                          />
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M15 11a3 3 0 11-6 0 3 3 0 016 0z"
                          />
                        </svg>
                      </div>
                      <h3 className="text-lg font-bold text-gray-700">
                        Pickup
                      </h3>
                    </div>
                    <p className="text-base font-semibold text-gray-700">
                      {selectedLoad.origin.address}
                    </p>
                    <p className="text-sm text-gray-600 mt-1">
                      {selectedLoad.origin.city}, {selectedLoad.origin.state}{" "}
                      {selectedLoad.origin.zipCode}
                    </p>
                  </div>
                  <div className="bg-gradient-to-br from-rose-50 to-pink-50 border-2 border-rose-200 p-5 rounded-xl">
                    <div className="flex items-center gap-2 mb-3">
                      <div className="h-8 w-8 rounded-lg bg-rose-600 flex items-center justify-center">
                        <svg
                          className="h-4 w-4 text-white"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 20l-5.447-2.724A1 1 0 013 16.382V5.618a1 1 0 011.447-.894L9 7m0 13l6-3m-6 3V7m6 10l4.553 2.276A1 1 0 0021 18.382V7.618a1 1 0 00-.553-.894L15 4m0 13V4m0 0L9 7"
                          />
                        </svg>
                      </div>
                      <h3 className="text-lg font-bold text-gray-700">Drop</h3>
                    </div>
                    <p className="text-base font-semibold text-gray-700">
                      {selectedLoad.destination.address}
                    </p>
                    <p className="text-sm text-gray-600 mt-1">
                      {selectedLoad.destination.city},{" "}
                      {selectedLoad.destination.state}{" "}
                      {selectedLoad.destination.zipCode}
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Vehicle Requirements */}
          {selectedLoad.vehicleRequirements && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.3 }}
            >
              <div className="grid gap-4 md:grid-cols-3">
                <Card className="bg-gradient-to-br from-blue-50 to-indigo-50 border-2 border-blue-200">
                  <CardContent className="p-5">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="h-10 w-10 rounded-lg bg-blue-600 flex items-center justify-center">
                        <svg
                          className="h-5 w-5 text-white"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M9 12h6m-6 4h6m2 5H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"
                          />
                        </svg>
                      </div>
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                        Body Type
                      </p>
                    </div>
                    <p className="text-xl font-bold text-gray-700 capitalize">
                      {selectedLoad.vehicleRequirements.bodyType.replace(
                        "-",
                        " "
                      )}
                    </p>
                  </CardContent>
                </Card>

                <Card className="bg-gradient-to-br from-fuchsia-50 to-pink-50 border-2 border-fuchsia-200">
                  <CardContent className="p-5">
                    <div className="flex items-center gap-3 mb-2">
                      <div className="h-10 w-10 rounded-lg bg-fuchsia-600 flex items-center justify-center">
                        <svg
                          className="h-5 w-5 text-white"
                          fill="none"
                          viewBox="0 0 24 24"
                          stroke="currentColor"
                        >
                          <path
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            strokeWidth={2}
                            d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
                          />
                        </svg>
                      </div>
                      <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                        Vehicle Size
                      </p>
                    </div>
                    <p className="text-xl font-bold text-gray-700">
                      {selectedLoad.vehicleRequirements.size}
                    </p>
                  </CardContent>
                </Card>

                {selectedLoad.vehicleRequirements.capacity && (
                  <Card className="bg-gradient-to-br from-amber-50 to-orange-50 border-2 border-amber-200">
                    <CardContent className="p-5">
                      <div className="flex items-center gap-3 mb-2">
                        <div className="h-10 w-10 rounded-lg bg-amber-600 flex items-center justify-center">
                          <svg
                            className="h-5 w-5 text-white"
                            fill="none"
                            viewBox="0 0 24 24"
                            stroke="currentColor"
                          >
                            <path
                              strokeLinecap="round"
                              strokeLinejoin="round"
                              strokeWidth={2}
                              d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"
                            />
                          </svg>
                        </div>
                        <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                          Capacity
                        </p>
                      </div>
                      <p className="text-xl font-bold text-gray-700">
                        {selectedLoad.vehicleRequirements.capacity}
                      </p>
                    </CardContent>
                  </Card>
                )}
              </div>
            </motion.div>
          )}

          {/* Load Details Grid */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.3, delay: 0.35 }}
          >
            <div className="grid gap-4 md:grid-cols-2 lg:grid-cols-4">
              <Card className="bg-gradient-to-br from-violet-50 to-purple-50 border-2 border-violet-200">
                <CardContent className="p-5">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="h-10 w-10 rounded-lg bg-violet-600 flex items-center justify-center">
                      <svg
                        className="h-5 w-5 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M20 7l-8-4-8 4m16 0l-8 4m8-4v10l-8 4m0-10L4 7m8 4v10M4 7v10l8 4"
                        />
                      </svg>
                    </div>
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                      Material Category
                    </p>
                  </div>
                  <p className="text-base font-bold text-gray-700">
                    {selectedLoad.cargo.category}
                  </p>
                  <p className="text-sm text-gray-600 mt-1">
                    {selectedLoad.cargo.type}
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-orange-50 to-amber-50 border-2 border-orange-200">
                <CardContent className="p-5">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="h-10 w-10 rounded-lg bg-orange-600 flex items-center justify-center">
                      <svg
                        className="h-5 w-5 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M3 6l3 1m0 0l-3 9a5.002 5.002 0 006.001 0M6 7l3 9M6 7l6-2m6 2l3-1m-3 1l-3 9a5.002 5.002 0 006.001 0M18 7l3 9m-3-9l-6-2m0-2v2m0 16V5m0 16H9m3 0h3"
                        />
                      </svg>
                    </div>
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                      Weight
                    </p>
                  </div>
                  <p className="text-xl font-bold text-gray-700">
                    {(selectedLoad.cargo.weight / 2204.62).toFixed(2)} T
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-green-50 to-emerald-50 border-2 border-green-200">
                <CardContent className="p-5">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="h-10 w-10 rounded-lg bg-green-600 flex items-center justify-center">
                      <svg
                        className="h-5 w-5 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z"
                        />
                      </svg>
                    </div>
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                      Pickup Date
                    </p>
                  </div>
                  <p className="text-xl font-bold text-gray-700">
                    {formatDate(selectedLoad.pickupDate)}
                  </p>
                </CardContent>
              </Card>

              <Card className="bg-gradient-to-br from-blue-50 to-cyan-50 border-2 border-blue-200">
                <CardContent className="p-5">
                  <div className="flex items-center gap-3 mb-2">
                    <div className="h-10 w-10 rounded-lg bg-blue-600 flex items-center justify-center">
                      <svg
                        className="h-5 w-5 text-white"
                        fill="none"
                        viewBox="0 0 24 24"
                        stroke="currentColor"
                      >
                        <path
                          strokeLinecap="round"
                          strokeLinejoin="round"
                          strokeWidth={2}
                          d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z"
                        />
                      </svg>
                    </div>
                    <p className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                      Pickup Time
                    </p>
                  </div>
                  <p className="text-xl font-bold text-gray-700">
                    {selectedLoad.pickupTime || "TBD"}
                  </p>
                </CardContent>
              </Card>
            </div>
          </motion.div>
        </motion.div>
      )}

      {/* Trucker Bids View - Only shown when viewing bids */}
      {viewMode === "bids" && selectedLoad && (
        <motion.div
          key="bids"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.3 }}
          className="space-y-6"
        >
          <div className="flex items-center justify-between mb-6">
            <Button variant="outline" onClick={handleBackToShipments}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Shipments
            </Button>
            <div className="text-sm text-gray-600">
              {loadBids.length} {loadBids.length === 1 ? "bid" : "bids"}{" "}
              received
            </div>
          </div>

          {/* Load Requirements Summary */}
          <Card className="mb-6">
            <CardContent className="p-6">
              <div className="flex items-center justify-between mb-4">
                <div>
                  <h2 className="text-xl font-bold text-gray-700">
                    {selectedLoad.loadNumber}
                  </h2>
                  <p className="text-sm text-gray-600 mt-0.5">
                    Bids for this load
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                    Load Value
                  </p>
                  <p className="text-2xl font-bold text-gray-700">
                    {formatCurrency(selectedLoad.revenue)}
                  </p>
                </div>
              </div>

              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
                <div className="p-3 rounded-lg bg-indigo-50 border border-indigo-100">
                  <p className="text-xs font-semibold text-indigo-600 uppercase tracking-wide mb-1">
                    Material
                  </p>
                  <p className="text-sm font-bold text-gray-700">
                    {selectedLoad.cargo.category}
                  </p>
                  <p className="text-xs text-gray-600">
                    {selectedLoad.cargo.type}
                  </p>
                </div>

                {selectedLoad.vehicleRequirements && (
                  <>
                    <div className="p-3 rounded-lg bg-blue-50 border border-blue-100">
                      <p className="text-xs font-semibold text-blue-600 uppercase tracking-wide mb-1">
                        Required Body Type
                      </p>
                      <p className="text-sm font-bold text-gray-700 capitalize">
                        {selectedLoad.vehicleRequirements.bodyType.replace(
                          "-",
                          " "
                        )}
                      </p>
                    </div>

                    <div className="p-3 rounded-lg bg-purple-50 border border-purple-100">
                      <p className="text-xs font-semibold text-purple-600 uppercase tracking-wide mb-1">
                        Vehicle Size
                      </p>
                      <p className="text-sm font-bold text-gray-700">
                        {selectedLoad.vehicleRequirements.size}
                      </p>
                    </div>

                    {selectedLoad.vehicleRequirements.capacity && (
                      <div className="p-3 rounded-lg bg-amber-50 border border-amber-100">
                        <p className="text-xs font-semibold text-amber-600 uppercase tracking-wide mb-1">
                          Capacity
                        </p>
                        <p className="text-sm font-bold text-gray-700">
                          {selectedLoad.vehicleRequirements.capacity}
                        </p>
                      </div>
                    )}
                  </>
                )}
              </div>
            </CardContent>
          </Card>

          {/* Bids List */}
          <div className="space-y-4">
            {loadBids.length > 0 ? (
              <>
                {loadBids.map((bid, index) => {
                  const isBestBid = index === 0 && bid.status === "pending";
                  return (
                    <motion.div
                      key={bid.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.3, delay: index * 0.05 }}
                    >
                      <Card className="relative overflow-hidden">
                        {isBestBid && (
                          <div className="absolute top-0 right-0 w-32 h-32 overflow-hidden z-10">
                            {/* Diagonal ribbon */}
                            <div className="absolute top-6 -right-8 w-40 bg-gradient-to-r from-orange-500 to-orange-600 text-white text-center font-bold text-sm py-2 transform rotate-45 shadow-lg">
                              BEST BID
                            </div>
                          </div>
                        )}
                        <CardContent className="p-4">
                          {/* Header */}
                          <div className="flex items-start justify-between mb-3">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <h3 className="text-base font-bold text-gray-700">
                                  {bid.truckerName}
                                </h3>
                                <Badge
                                  variant={getStatusBadge(bid.status) as any}
                                >
                                  {bid.status}
                                </Badge>
                              </div>
                              <p className="text-sm text-gray-600">
                                {bid.truckerCompany}
                              </p>
                            </div>
                            <div className="text-right">
                              <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                                Bid Amount
                              </p>
                              <p className="text-xl font-bold text-gray-700">
                                {formatCurrency(counterOffers[bid.id] || bid.bidAmount)}
                              </p>
                              {counterOffers[bid.id] && (
                                <span className="text-[10px] text-indigo-600 font-medium bg-indigo-50 px-1.5 py-0.5 rounded">
                                  Counter Offer
                                </span>
                              )}
                            </div>
                          </div>

                          {/* Divider */}
                          <div className="border-t mb-3" />

                          {/* Details Grid */}
                          <div className="grid gap-2 sm:grid-cols-2 lg:grid-cols-4 mb-2">
                            <div className="p-2 rounded bg-gray-50 border border-gray-200">
                              <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                                Truck Type
                              </p>
                              <p className="text-sm font-semibold text-gray-700 capitalize">
                                {bid.truckType.replace("-", " ")}
                              </p>
                            </div>

                            <div className="p-2 rounded bg-gray-50 border border-gray-200">
                              <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                                Truck Number
                              </p>
                              <p className="text-sm font-semibold text-gray-700">
                                {bid.truckNumber}
                              </p>
                            </div>

                            <div className="p-2 rounded bg-gray-50 border border-gray-200">
                              <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                                Driver
                              </p>
                              <p className="text-sm font-semibold text-gray-700">
                                {bid.driverName}
                              </p>
                            </div>

                            <div className="p-2 rounded bg-gray-50 border border-gray-200">
                              <p className="text-xs font-medium text-gray-500 uppercase tracking-wide">
                                GST Number
                              </p>
                              <p className="text-sm font-semibold text-gray-700">
                                {bid.gstNumber || "N/A"}
                              </p>
                            </div>
                          </div>

                          {/* Contact */}
                          <div className="flex items-center gap-2 text-sm text-gray-600 mb-2">
                            <Phone className="h-3.5 w-3.5" />
                            <span>{bid.driverPhone}</span>
                          </div>

                          {/* Notes */}
                          {bid.notes && (
                            <div className="p-2 rounded bg-blue-50 border border-blue-100 mb-2">
                              <p className="text-xs font-semibold text-blue-700 uppercase tracking-wide mb-0.5">
                                Notes
                              </p>
                              <p className="text-sm text-gray-700">
                                {bid.notes}
                              </p>
                            </div>
                          )}

                          {/* Footer */}
                          <div className="flex items-center justify-between pt-2 border-t">
                            <div className="flex items-center gap-3 text-xs text-gray-500">
                              <span>
                                Submitted: {formatDateTime(bid.submittedAt)}
                              </span>
                              <span>
                                Valid until: {formatDateTime(bid.validUntil)}
                              </span>
                            </div>

                            <div className="flex gap-2">
                              <Button
                                size="sm"
                                className="flex-1 bg-green-600 hover:bg-green-700"
                              >
                                <Check className="mr-1 h-3 w-3" />
                                Accept
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                className="flex-1 border-red-200 text-red-600 hover:bg-red-50"
                              >
                                <X className="mr-1 h-3 w-3" />
                                Reject
                              </Button>
                              <Button
                                size="sm"
                                variant="outline"
                                onClick={() => {
                                  setCounterDialogOpen(bid.id);
                                  setCounterAmount((counterOffers[bid.id] || bid.bidAmount).toString());
                                }}
                                className="flex-1 border-indigo-200 text-indigo-600 hover:bg-indigo-50"
                              >
                                <DollarSign className="mr-1 h-3 w-3" />
                                Counter
                              </Button>
                              <Button
                                size="sm"
                                className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white"
                              >
                                <Phone className="mr-1 h-3 w-3" />
                                Call
                              </Button>
                            </div>

                            {/* Counter Offer Dialog */}
                            {counterDialogOpen === bid.id && (
                              <motion.div
                                initial={{ opacity: 0, height: 0 }}
                                animate={{ opacity: 1, height: "auto" }}
                                className="mt-3 p-3 bg-indigo-50 rounded-lg border border-indigo-200"
                              >
                                <p className="text-xs font-semibold text-indigo-900 mb-2">Counter Offer</p>
                                <div className="flex gap-2">
                                  <div className="flex-1">
                                    <input
                                      type="number"
                                      value={counterAmount}
                                      onChange={(e) => setCounterAmount(e.target.value)}
                                      placeholder="Amount"
                                      className="w-full h-8 px-3 text-sm border border-indigo-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
                                    />
                                  </div>
                                  <Button
                                    size="sm"
                                    onClick={() => {
                                      const newAmount = parseInt(counterAmount);
                                      if (!isNaN(newAmount)) {
                                        setCounterOffers({
                                          ...counterOffers,
                                          [bid.id]: newAmount
                                        });
                                      }
                                      setCounterDialogOpen(null);
                                      setCounterAmount("");
                                    }}
                                    className="bg-indigo-600 hover:bg-indigo-700 text-white h-8 text-xs"
                                  >
                                    Submit
                                  </Button>
                                  <Button
                                    size="sm"
                                    variant="outline"
                                    onClick={() => {
                                      setCounterDialogOpen(null);
                                      setCounterAmount("");
                                    }}
                                    className="border-gray-300 h-8 text-xs"
                                  >
                                    Cancel
                                  </Button>
                                </div>
                              </motion.div>
                            )}
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  );
                })}
              </>
            ) : (
              <Card>
                <CardContent className="p-12 text-center">
                  <TrendingUp className="h-12 w-12 text-gray-400 mx-auto mb-4" />
                  <p className="text-gray-500">
                    No bids received for this load yet
                  </p>
                </CardContent>
              </Card>
            )}
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
