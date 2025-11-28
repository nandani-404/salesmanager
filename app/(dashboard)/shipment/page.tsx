"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { mockLoads } from "@/lib/mock-data";
import {
  Package,
  MapPin,
  Calendar,
  Eye,
  Users,
  TrendingUp,
  Truck,
  ArrowRight,
  Grid3x3,
  List,
  Filter,
  Search,
  Sparkles,
  Clock,
  FileText,
  CheckCircle,
  UserCheck,
  AlertCircle,
  Navigation,
  Fuel,
  AlertTriangle,
  Phone
} from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";
import { useRouter } from "next/navigation";

export default function ShipmentPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("list");
  const [filterStatus, setFilterStatus] = useState<"all" | "pending" | "confirmed" | "in-transit" | "delivered">("all");
  const [showFilters, setShowFilters] = useState(false);
  const [flippedCards, setFlippedCards] = useState<{ [key: string]: boolean }>({});

  // Filter loads
  const filteredLoads = mockLoads.filter((load) => {
    const matchesSearch =
      load.loadNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      load.shipperName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      load.origin.city.toLowerCase().includes(searchQuery.toLowerCase()) ||
      load.destination.city.toLowerCase().includes(searchQuery.toLowerCase());

    const matchesFilter = filterStatus === "all" || load.status === filterStatus;

    return matchesSearch && matchesFilter;
  });

  // Calculate stats
  const stats = {
    total: mockLoads.length,
    pending: mockLoads.filter((l) => l.status === "pending").length,
    confirmed: mockLoads.filter((l) => l.status === "confirmed").length,
    inTransit: mockLoads.filter((l) => l.status === "in-transit").length,
  };

  // Generate random bids count for each load
  const getBidsCount = (loadId: string) => {
    return Math.floor(Math.random() * 8) + 2; // Random between 2-10 bids
  };

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold text-gray-900">Shipments</h1>
        <p className="text-gray-600 mt-2">View loads posted by shippers and manage bids</p>
      </motion.div>

      {/* Stats Cards with Flip */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Total Loads Card */}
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
            <Card className="absolute w-full h-full backface-hidden bg-gradient-to-br from-blue-500 to-blue-600 text-white border-0 shadow-lg hover:shadow-2xl hover:scale-[1.03] transition-all">
              <div className="p-5">
                <div className="flex items-center justify-between mb-2">
                  <Package className="h-8 w-8 opacity-80" />
                  <span className="text-xs font-semibold bg-white/20 px-2 py-1 rounded-full">Total</span>
                </div>
                <p className="text-3xl font-bold mb-1">{stats.total}</p>
                <p className="text-sm opacity-90">Total Loads</p>
              </div>
            </Card>
            {/* Back */}
            <Card className="absolute w-full h-full backface-hidden rotate-y-180 bg-white border-0 shadow-lg">
              <div className="p-4 h-full flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs">
                    <Sparkles className="h-3 w-3 text-violet-500" />
                    <span className="text-gray-600">New this week: 6</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <Calendar className="h-3 w-3 text-blue-500" />
                    <span className="text-gray-600">Scheduled today: 2</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <CheckCircle className="h-3 w-3 text-emerald-500" />
                    <span className="text-gray-600">Completed: 27</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <TrendingUp className="h-3 w-3 text-green-500" />
                    <span className="text-gray-600">Growth: +14%</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </motion.div>

        {/* Pending Loads Card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15 }}
          className="h-[140px] perspective-1000"
          onMouseEnter={() => setFlippedCards({ ...flippedCards, pending: true })}
          onMouseLeave={() => setFlippedCards({ ...flippedCards, pending: false })}
        >
          <div className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${flippedCards.pending ? 'rotate-y-180' : ''
            }`}>
            {/* Front */}
            <Card className="absolute w-full h-full backface-hidden bg-gradient-to-br from-yellow-500 to-yellow-600 text-white border-0 shadow-lg hover:shadow-2xl hover:scale-[1.03] transition-all">
              <div className="p-5">
                <div className="flex items-center justify-between mb-2">
                  <TrendingUp className="h-8 w-8 opacity-80" />
                  <span className="text-xs font-semibold bg-white/20 px-2 py-1 rounded-full">Pending</span>
                </div>
                <p className="text-3xl font-bold mb-1">{stats.pending}</p>
                <p className="text-sm opacity-90">Pending Loads</p>
              </div>
            </Card>
            {/* Back */}
            <Card className="absolute w-full h-full backface-hidden rotate-y-180 bg-white border-0 shadow-lg">
              <div className="p-4 h-full flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs">
                    <Clock className="h-3 w-3 text-orange-500" />
                    <span className="text-gray-600">Avg approval: 4 hrs</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <Users className="h-3 w-3 text-blue-500" />
                    <span className="text-gray-600">Awaiting bids: 3</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <UserCheck className="h-3 w-3 text-violet-500" />
                    <span className="text-gray-600">Follow-up needed: 1</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <FileText className="h-3 w-3 text-red-500" />
                    <span className="text-gray-600">Incomplete: 1</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </motion.div>

        {/* Confirmed Loads Card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="h-[140px] perspective-1000"
          onMouseEnter={() => setFlippedCards({ ...flippedCards, confirmed: true })}
          onMouseLeave={() => setFlippedCards({ ...flippedCards, confirmed: false })}
        >
          <div className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${flippedCards.confirmed ? 'rotate-y-180' : ''
            }`}>
            {/* Front */}
            <Card className="absolute w-full h-full backface-hidden bg-gradient-to-br from-emerald-500 to-emerald-600 text-white border-0 shadow-lg hover:shadow-2xl hover:scale-[1.03] transition-all">
              <div className="p-5">
                <div className="flex items-center justify-between mb-2">
                  <Truck className="h-8 w-8 opacity-80" />
                  <span className="text-xs font-semibold bg-white/20 px-2 py-1 rounded-full">Confirmed</span>
                </div>
                <p className="text-3xl font-bold mb-1">{stats.confirmed}</p>
                <p className="text-sm opacity-90">Confirmed Loads</p>
              </div>
            </Card>
            {/* Back */}
            <Card className="absolute w-full h-full backface-hidden rotate-y-180 bg-white border-0 shadow-lg">
              <div className="p-4 h-full flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs">
                    <Truck className="h-3 w-3 text-emerald-500" />
                    <span className="text-gray-600">Ready for pickup: 2</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <Clock className="h-3 w-3 text-blue-500" />
                    <span className="text-gray-600">Avg confirm: 7 mins</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <CheckCircle className="h-3 w-3 text-green-500" />
                    <span className="text-gray-600">Accept rate: 72%</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <Package className="h-3 w-3 text-violet-500" />
                    <span className="text-gray-600">Top trucker: 11</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </motion.div>

        {/* In Transit Card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="h-[140px] perspective-1000"
          onMouseEnter={() => setFlippedCards({ ...flippedCards, transit: true })}
          onMouseLeave={() => setFlippedCards({ ...flippedCards, transit: false })}
        >
          <div className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${flippedCards.transit ? 'rotate-y-180' : ''
            }`}>
            {/* Front */}
            <Card className="absolute w-full h-full backface-hidden bg-gradient-to-br from-purple-500 to-purple-600 text-white border-0 shadow-lg hover:shadow-2xl hover:scale-[1.03] transition-all">
              <div className="p-5">
                <div className="flex items-center justify-between mb-2">
                  <ArrowRight className="h-8 w-8 opacity-80" />
                  <span className="text-xs font-semibold bg-white/20 px-2 py-1 rounded-full">Transit</span>
                </div>
                <p className="text-3xl font-bold mb-1">{stats.inTransit}</p>
                <p className="text-sm opacity-90">In Transit</p>
              </div>
            </Card>
            {/* Back */}
            <Card className="absolute w-full h-full backface-hidden rotate-y-180 bg-white border-0 shadow-lg">
              <div className="p-4 h-full flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs">
                    <Navigation className="h-3 w-3 text-purple-500" />
                    <span className="text-gray-600">Live tracked: 1</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <Clock className="h-3 w-3 text-blue-500" />
                    <span className="text-gray-600">Avg transit: 13 hrs</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <Fuel className="h-3 w-3 text-green-500" />
                    <span className="text-gray-600">Fuel alerts: 0</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <AlertTriangle className="h-3 w-3 text-orange-500" />
                    <span className="text-gray-600">Delayed: 1</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </motion.div>
      </div>

      {/* Search Bar with View Toggle and Filter */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="flex flex-col sm:flex-row gap-4"
      >
        {/* Search Bar */}
        <div className="flex-1 relative">
          <Search className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search by load number, shipper, or location..."
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            className="w-full h-12 pl-12 pr-4 rounded-xl border-2 border-gray-200 focus:border-blue-500 focus:outline-none transition-colors bg-white shadow-sm"
          />
        </div>

        {/* View Toggle */}
        <div className="flex items-center gap-2 bg-white rounded-xl border-2 border-gray-200 p-1 shadow-sm">
          <button
            onClick={() => setViewMode("grid")}
            className={`p-2.5 rounded-lg transition-all ${viewMode === "grid"
              ? "bg-blue-500 text-white shadow-md"
              : "text-gray-600 hover:bg-gray-100"
              }`}
          >
            <Grid3x3 className="h-5 w-5" />
          </button>
          <button
            onClick={() => setViewMode("list")}
            className={`p-2.5 rounded-lg transition-all ${viewMode === "list"
              ? "bg-blue-500 text-white shadow-md"
              : "text-gray-600 hover:bg-gray-100"
              }`}
          >
            <List className="h-5 w-5" />
          </button>
        </div>

        {/* Filter Button */}
        <div className="relative">
          <Button
            onClick={() => setShowFilters(!showFilters)}
            className={`h-12 px-6 rounded-xl shadow-sm ${showFilters
              ? "bg-blue-500 hover:bg-blue-600 text-white"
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
                    ? "bg-blue-50 text-blue-700 font-semibold"
                    : "text-gray-700 hover:bg-gray-50"
                    }`}
                >
                  All Loads
                </button>
                <button
                  onClick={() => setFilterStatus("pending")}
                  className={`w-full text-left px-4 py-2.5 rounded-lg transition-all ${filterStatus === "pending"
                    ? "bg-yellow-50 text-yellow-700 font-semibold"
                    : "text-gray-700 hover:bg-gray-50"
                    }`}
                >
                  Pending
                </button>
                <button
                  onClick={() => setFilterStatus("confirmed")}
                  className={`w-full text-left px-4 py-2.5 rounded-lg transition-all ${filterStatus === "confirmed"
                    ? "bg-emerald-50 text-emerald-700 font-semibold"
                    : "text-gray-700 hover:bg-gray-50"
                    }`}
                >
                  Confirmed
                </button>
                <button
                  onClick={() => setFilterStatus("in-transit")}
                  className={`w-full text-left px-4 py-2.5 rounded-lg transition-all ${filterStatus === "in-transit"
                    ? "bg-blue-50 text-blue-700 font-semibold"
                    : "text-gray-700 hover:bg-gray-50"
                    }`}
                >
                  In Transit
                </button>
                <button
                  onClick={() => setFilterStatus("delivered")}
                  className={`w-full text-left px-4 py-2.5 rounded-lg transition-all ${filterStatus === "delivered"
                    ? "bg-green-50 text-green-700 font-semibold"
                    : "text-gray-700 hover:bg-gray-50"
                    }`}
                >
                  Delivered
                </button>
              </div>
            </motion.div>
          )}
        </div>
      </motion.div>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-600">
          Showing <span className="font-semibold text-gray-800">{filteredLoads.length}</span> of{" "}
          <span className="font-semibold text-gray-800">{stats.total}</span> loads
        </p>
      </div>

      {/* Loads Grid/List */}
      <div className={viewMode === "grid" ? "grid gap-5 md:grid-cols-2 lg:grid-cols-3" : "space-y-4"}>
        {filteredLoads.map((load, index) => (
          <motion.div
            key={load.id}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.05 }}
          >
            <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 border-0 bg-white">
              <div className={viewMode === "grid" ? "p-5" : "p-6"}>
                {viewMode === "grid" ? (
                  /* Grid View - Minimal Compact Design */
                  <>
                    <div className="flex items-center justify-between mb-3">
                      <div className="flex items-center gap-2">
                        <h3 className="text-base font-bold text-gray-900">TM{load.loadNumber}</h3>
                        <span
                          className={`px-2 py-0.5 rounded text-xs font-medium ${load.status === "pending"
                            ? "bg-amber-100 text-amber-700"
                            : load.status === "confirmed"
                              ? "bg-emerald-100 text-emerald-700"
                              : load.status === "in-transit"
                                ? "bg-blue-100 text-blue-700"
                                : "bg-green-100 text-green-700"
                            }`}
                        >
                          {load.status === "pending" ? "Pending" : load.status === "confirmed" ? "Confirmed" : load.status === "in-transit" ? "In Transit" : "Delivered"}
                        </span>
                      </div>
                    </div>

                    <p className="text-xs text-gray-500 mb-2 flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      Posted at: {load.pickupDate.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })} • {load.pickupTime || "10:00 AM"}
                    </p>

                    <p className="text-xs text-gray-600 mb-3 truncate">
                      {load.shipperName}
                    </p>

                    <div className="space-y-2 mb-3">
                      <div className="flex items-center gap-2 p-2 bg-blue-50 rounded">
                        <MapPin className="h-3 w-3 text-blue-600 flex-shrink-0" />
                        <p className="text-xs text-gray-900 truncate">{load.origin.city}, {load.origin.state}</p>
                      </div>
                      <div className="flex items-center gap-2 p-2 bg-green-50 rounded">
                        <MapPin className="h-3 w-3 text-green-600 flex-shrink-0" />
                        <p className="text-xs text-gray-900 truncate">{load.destination.city}, {load.destination.state}</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mb-3 p-2 bg-gray-50 rounded">
                      <div>
                        <p className="text-xs text-gray-600">Pickup Time</p>
                        <p className="text-sm font-semibold text-gray-900">{load.pickupTime || "10:00 AM"}</p>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-gray-600">Price</p>
                        <p className="text-lg font-bold text-blue-600 mb-1">₹{(load.revenue / 1000).toFixed(0)}k</p>
                        <div className="inline-flex items-center gap-1 px-2 py-0.5 rounded-lg bg-gradient-to-r from-amber-400 to-orange-400 text-white shadow-sm">
                          <Users className="h-3 w-3" />
                          <span className="text-xs font-bold">{getBidsCount(load.id)}</span>
                        </div>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-2">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => router.push(`/shipment/${load.id}`)}
                        className="text-xs h-8"
                      >
                        <Eye className="mr-1 h-3 w-3" />
                        Details
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => router.push(`/shipment/${load.id}/bids`)}
                        className="bg-blue-600 hover:bg-blue-700 text-xs h-8"
                      >
                        <Users className="mr-1 h-3 w-3" />
                        Bids
                      </Button>
                      <Button
                        size="sm"
                        className="text-xs h-8 bg-emerald-600 hover:bg-emerald-700 text-white"
                      >
                        <Phone className="mr-1 h-3 w-3" />
                        Call
                      </Button>
                    </div>
                  </>
                ) : (
                  /* List View - Minimal Compact Design */
                  <>
                    <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-3">
                      <div className="flex items-center gap-3">
                        <h3 className="text-lg font-bold text-gray-900">TM{load.loadNumber}</h3>
                        <span
                          className={`px-2.5 py-1 rounded text-xs font-medium ${load.status === "pending"
                            ? "bg-amber-100 text-amber-700"
                            : load.status === "confirmed"
                              ? "bg-emerald-100 text-emerald-700"
                              : load.status === "in-transit"
                                ? "bg-blue-100 text-blue-700"
                                : "bg-green-100 text-green-700"
                            }`}
                        >
                          {load.status === "pending" ? "Pending" : load.status === "confirmed" ? "Confirmed" : load.status === "in-transit" ? "In Transit" : "Delivered"}
                        </span>
                      </div>
                      <div className="text-right">
                        <p className="text-xs text-gray-500">Price</p>
                        <p className="text-2xl font-bold text-blue-600 mb-1">₹{load.revenue.toLocaleString()}</p>
                        <div className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg bg-gradient-to-r from-amber-400 to-orange-400 text-white shadow-sm">
                          <Users className="h-4 w-4" />
                          <span className="text-sm font-bold">{getBidsCount(load.id)} Bids</span>
                        </div>
                      </div>
                    </div>

                    <p className="text-xs text-gray-500 mb-2 flex items-center gap-1">
                      <Clock className="h-3 w-3" />
                      Posted at: {load.pickupDate.toLocaleDateString("en-US", { month: "short", day: "numeric", year: "numeric" })} • {load.pickupTime || "10:00 AM"}
                    </p>

                    <p className="text-sm text-gray-600 mb-3">
                      Posted by: <span className="font-semibold text-gray-900">{load.shipperName}</span>
                    </p>

                    <div className="grid md:grid-cols-2 gap-3 mb-3">
                      <div className="flex gap-3 p-3 bg-blue-50 rounded-lg">
                        <div className="flex-shrink-0">
                          <div className="h-10 w-10 rounded-lg bg-blue-600 flex items-center justify-center">
                            <MapPin className="h-5 w-5 text-white" />
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs text-blue-600 font-medium mb-0.5">Pickup Location</p>
                          <p className="font-semibold text-gray-900 truncate text-sm">
                            {load.origin.city}, {load.origin.state}
                          </p>
                          <p className="text-xs text-gray-600 truncate">{load.origin.address}</p>
                        </div>
                      </div>

                      <div className="flex gap-3 p-3 bg-green-50 rounded-lg">
                        <div className="flex-shrink-0">
                          <div className="h-10 w-10 rounded-lg bg-green-600 flex items-center justify-center">
                            <MapPin className="h-5 w-5 text-white" />
                          </div>
                        </div>
                        <div className="flex-1 min-w-0">
                          <p className="text-xs text-green-600 font-medium mb-0.5">Delivery Location</p>
                          <p className="font-semibold text-gray-900 truncate text-sm">
                            {load.destination.city}, {load.destination.state}
                          </p>
                          <p className="text-xs text-gray-600 truncate">{load.destination.address}</p>
                        </div>
                      </div>
                    </div>

                    <div className="grid md:grid-cols-4 gap-3 mb-3 p-3 bg-gray-50 rounded-lg">
                      <div>
                        <p className="text-xs text-gray-600 mb-0.5">Cargo Type</p>
                        <p className="font-semibold text-gray-900 text-sm">{load.cargo.type}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-600 mb-0.5">Weight</p>
                        <p className="font-semibold text-gray-900 text-sm">
                          {(load.cargo.weight / 1000).toFixed(1)} T
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-600 mb-0.5">Pickup Time</p>
                        <p className="font-semibold text-gray-900 text-sm">
                          {load.pickupTime || "10:00 AM"}
                        </p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-600 mb-0.5">Pickup Date</p>
                        <p className="font-semibold text-gray-900 text-sm">
                          {load.pickupDate.toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                        </p>
                      </div>
                    </div>

                    <div className="flex flex-col sm:flex-row gap-3">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => router.push(`/shipment/${load.id}`)}
                        className="flex-1"
                      >
                        <Eye className="mr-2 h-4 w-4" />
                        View Details
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => router.push(`/shipment/${load.id}/bids`)}
                        className="flex-1 bg-blue-600 hover:bg-blue-700"
                      >
                        <Users className="mr-2 h-4 w-4" />
                        View Bids
                      </Button>
                      <Button
                        size="sm"
                        className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white"
                      >
                        <Phone className="mr-2 h-4 w-4" />
                        Call
                      </Button>
                    </div>
                  </>
                )}
              </div>
            </Card>
          </motion.div>
        ))}
      </div>

      {/* No Results */}
      {filteredLoads.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
            <Package className="h-8 w-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-700 mb-2">No loads found</h3>
          <p className="text-gray-500">Try adjusting your search criteria</p>
        </motion.div>
      )}
    </div>
  );
}
