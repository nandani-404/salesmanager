"use client";

import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { mockTruckerBids } from "@/lib/mock-trucker-bids";
import { Truck, Eye, Search, Filter, Grid3x3, List, Users, Package, TrendingUp, Sparkles, Star, Activity, Check, Clock, Wrench, Navigation, X as XIcon, BarChart, Phone } from "lucide-react";
import { motion } from "framer-motion";
import { useState, useMemo, useEffect } from "react";
import { useRouter } from "next/navigation";

export default function TruckersPage() {
  const router = useRouter();
  const [searchQuery, setSearchQuery] = useState("");
  const [viewMode, setViewMode] = useState<"grid" | "list">("grid");
  const [filterStatus, setFilterStatus] = useState<"all" | "active" | "inactive">("all");
  const [showFilters, setShowFilters] = useState(false);
  const [mounted, setMounted] = useState(false);
  const [flippedCards, setFlippedCards] = useState<{ [key: string]: boolean }>({});

  useEffect(() => {
    setMounted(true);
  }, []);

  // Get unique truckers from bids with aggregated data
  const allTruckers = Array.from(
    new Map(
      mockTruckerBids.map((bid, index) => [
        bid.truckerCompany,
        {
          id: bid.id,
          company: bid.truckerCompany,
          truckerId: `TMTK${String(index + 1).padStart(5, "0")}`,
          totalVehicles: Math.floor(Math.random() * 15) + 5,
          totalAppliedLoads: Math.floor(Math.random() * 50) + 10,
          rating: (Math.random() * (5 - 4) + 4).toFixed(1),
          status: Math.random() > 0.3 ? "active" : "inactive",
        },
      ])
    ).values()
  );

  // Filter and search truckers
  const filteredTruckers = useMemo(() => {
    return Array.from(allTruckers).filter((trucker) => {
      const matchesSearch =
        trucker.company.toLowerCase().includes(searchQuery.toLowerCase()) ||
        trucker.truckerId.toLowerCase().includes(searchQuery.toLowerCase());
      const matchesFilter =
        filterStatus === "all" || trucker.status === filterStatus;
      return matchesSearch && matchesFilter;
    });
  }, [searchQuery, filterStatus, allTruckers]);

  // Calculate stats
  const stats = useMemo(() => {
    const truckers = Array.from(allTruckers);
    return {
      total: truckers.length,
      active: truckers.filter((t) => t.status === "active").length,
      totalVehicles: truckers.reduce((sum, t) => sum + t.totalVehicles, 0),
      totalLoads: truckers.reduce((sum, t) => sum + t.totalAppliedLoads, 0),
    };
  }, [allTruckers]);

  const handleViewProfile = (truckerId: string) => {
    window.location.href = `/truckers/${truckerId}`;
  };

  const handleViewTrucks = (truckerId: string) => {
    window.location.href = `/truckers/${truckerId}/vehicles`;
  };

  if (!mounted) {
    return (
      <div className="space-y-6 pb-8">
        <div className="animate-pulse">
          <div className="h-8 bg-gray-200 rounded w-48 mb-2"></div>
          <div className="h-4 bg-gray-200 rounded w-64"></div>
        </div>
      </div>
    );
  }

  return (
    <div className="space-y-6 pb-8">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <h1 className="text-3xl font-bold text-gray-800">My Truckers</h1>
        <p className="text-sm text-gray-600 mt-1">
          Manage and view trucker profiles
        </p>
      </motion.div>

      {/* Stats Cards with Flip */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Total Truckers Card */}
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
                  <Users className="h-8 w-8 opacity-80" />
                  <span className="text-xs font-semibold bg-white/20 px-2 py-1 rounded-full">Total</span>
                </div>
                <p className="text-3xl font-bold mb-1">{stats.total}</p>
                <p className="text-sm opacity-90">Total Truckers</p>
              </div>
            </Card>
            {/* Back */}
            <Card className="absolute w-full h-full backface-hidden rotate-y-180 bg-white border-0 shadow-lg">
              <div className="p-4 h-full flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs">
                    <Sparkles className="h-3 w-3 text-violet-500" />
                    <span className="text-gray-600">3 new this week</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <TrendingUp className="h-3 w-3 text-emerald-500" />
                    <span className="text-gray-600">↑ 8% vs last month</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <Star className="h-3 w-3 text-amber-500" />
                    <span className="text-gray-600 truncate">Top: Sharma Logistics</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <Package className="h-3 w-3 text-blue-500" />
                    <span className="text-gray-600">Highest Loads: 51</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </motion.div>

        {/* Active Truckers Card */}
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
            <Card className="absolute w-full h-full backface-hidden bg-gradient-to-br from-emerald-500 to-emerald-600 text-white border-0 shadow-lg hover:shadow-2xl hover:scale-[1.03] transition-all">
              <div className="p-5">
                <div className="flex items-center justify-between mb-2">
                  <TrendingUp className="h-8 w-8 opacity-80" />
                  <span className="text-xs font-semibold bg-white/20 px-2 py-1 rounded-full">Active</span>
                </div>
                <p className="text-3xl font-bold mb-1">{stats.active}</p>
                <p className="text-sm opacity-90">Active Truckers</p>
              </div>
            </Card>
            {/* Back */}
            <Card className="absolute w-full h-full backface-hidden rotate-y-180 bg-white border-0 shadow-lg">
              <div className="p-4 h-full flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs">
                    <Navigation className="h-3 w-3 text-emerald-500" />
                    <span className="text-gray-600">On trip: 4 truckers</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <Package className="h-3 w-3 text-blue-500" />
                    <span className="text-gray-600">Assigned today: 12</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <Clock className="h-3 w-3 text-violet-500" />
                    <span className="text-gray-600">Avg accept: 3 mins</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <Star className="h-3 w-3 text-amber-500" />
                    <span className="text-gray-600">Avg rating: 4.5</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </motion.div>

        {/* Total Vehicles Card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="h-[140px] perspective-1000"
          onMouseEnter={() => setFlippedCards({ ...flippedCards, vehicles: true })}
          onMouseLeave={() => setFlippedCards({ ...flippedCards, vehicles: false })}
        >
          <div className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${flippedCards.vehicles ? 'rotate-y-180' : ''
            }`}>
            {/* Front */}
            <Card className="absolute w-full h-full backface-hidden bg-gradient-to-br from-purple-500 to-purple-600 text-white border-0 shadow-lg hover:shadow-2xl hover:scale-[1.03] transition-all">
              <div className="p-5">
                <div className="flex items-center justify-between mb-2">
                  <Truck className="h-8 w-8 opacity-80" />
                  <span className="text-xs font-semibold bg-white/20 px-2 py-1 rounded-full">Fleet</span>
                </div>
                <p className="text-3xl font-bold mb-1">{stats.totalVehicles}</p>
                <p className="text-sm opacity-90">Total Vehicles</p>
              </div>
            </Card>
            {/* Back */}
            <Card className="absolute w-full h-full backface-hidden rotate-y-180 bg-white border-0 shadow-lg">
              <div className="p-4 h-full flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs">
                    <Wrench className="h-3 w-3 text-orange-500" />
                    <span className="text-gray-600">Maintenance: 2</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <Activity className="h-3 w-3 text-emerald-500" />
                    <span className="text-gray-600">Active now: 18</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <Clock className="h-3 w-3 text-blue-500" />
                    <span className="text-gray-600">Avg: 6.2 hrs/day</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <Truck className="h-3 w-3 text-violet-500" />
                    <span className="text-gray-600 truncate">Top: 32ft Multi-Axle</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </motion.div>

        {/* Applied Loads Card */}
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.25 }}
          className="h-[140px] perspective-1000"
          onMouseEnter={() => setFlippedCards({ ...flippedCards, loads: true })}
          onMouseLeave={() => setFlippedCards({ ...flippedCards, loads: false })}
        >
          <div className={`relative w-full h-full transition-transform duration-500 transform-style-3d ${flippedCards.loads ? 'rotate-y-180' : ''
            }`}>
            {/* Front */}
            <Card className="absolute w-full h-full backface-hidden bg-gradient-to-br from-orange-500 to-orange-600 text-white border-0 shadow-lg hover:shadow-2xl hover:scale-[1.03] transition-all">
              <div className="p-5">
                <div className="flex items-center justify-between mb-2">
                  <Package className="h-8 w-8 opacity-80" />
                  <span className="text-xs font-semibold bg-white/20 px-2 py-1 rounded-full">Loads</span>
                </div>
                <p className="text-3xl font-bold mb-1">{stats.totalLoads}</p>
                <p className="text-sm opacity-90">Applied Loads</p>
              </div>
            </Card>
            {/* Back */}
            <Card className="absolute w-full h-full backface-hidden rotate-y-180 bg-white border-0 shadow-lg">
              <div className="p-4 h-full flex flex-col justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-2 text-xs">
                    <Check className="h-3 w-3 text-emerald-500" />
                    <span className="text-gray-600">Loads won: 47</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <Clock className="h-3 w-3 text-orange-500" />
                    <span className="text-gray-600">Pending: 9</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <XIcon className="h-3 w-3 text-red-500" />
                    <span className="text-gray-600">Cancel rate: 3.2%</span>
                  </div>
                  <div className="flex items-center gap-2 text-xs">
                    <BarChart className="h-3 w-3 text-violet-500" />
                    <span className="text-gray-600">Conversion: 26%</span>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </motion.div>
      </div>

      {/* Search and Filters */}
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
            placeholder="Search by company name or trucker ID..."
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
                  All Truckers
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
      </motion.div>

      {/* Results Count */}
      <div className="flex items-center justify-between">
        <p className="text-sm text-gray-600">
          Showing <span className="font-semibold text-gray-800">{filteredTruckers.length}</span> of{" "}
          <span className="font-semibold text-gray-800">{stats.total}</span> truckers
        </p>
      </div>

      {/* Truckers Grid/List */}
      {viewMode === "grid" ? (
        <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {filteredTruckers.map((trucker, index) => (
            <motion.div
              key={trucker.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className="overflow-hidden hover:shadow-2xl transition-all duration-300 border-0 bg-white">
                <div className="p-6">
                  {/* Header: Avatar, Name */}
                  <div className="flex items-start gap-4 mb-5">
                    <div
                      onClick={() => handleViewProfile(trucker.id)}
                      className="h-16 w-16 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white text-xl font-bold flex-shrink-0 cursor-pointer hover:shadow-lg transition-all"
                    >
                      {trucker.company
                        .split(" ")
                        .map((n) => n[0])
                        .join("")
                        .slice(0, 2)}
                    </div>
                    <div className="flex-1 min-w-0">
                      <h3 className="font-bold text-gray-800 text-base truncate">
                        {trucker.company.split(" ")[0]}{" "}
                        {trucker.company.split(" ")[1] || ""}
                      </h3>
                      <p className="text-sm text-gray-500 truncate mt-0.5">
                        {trucker.company}
                      </p>
                      <span
                        className={`inline-block mt-2 px-2.5 py-0.5 rounded-full text-xs font-semibold ${trucker.status === "active"
                          ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                          : "bg-gray-50 text-gray-600 border border-gray-200"
                          }`}
                      >
                        {trucker.status === "active" ? "Active" : "Inactive"}
                      </span>
                    </div>
                  </div>

                  {/* Stats */}
                  <div className="grid grid-cols-2 gap-3 mb-5">
                    <div className="p-3 rounded-lg bg-emerald-50 border border-emerald-200">
                      <p className="text-xs font-medium text-emerald-600 mb-1">
                        Completed Loads
                      </p>
                      <p className="text-2xl font-bold text-emerald-700">
                        {trucker.totalAppliedLoads}
                      </p>
                    </div>
                    <div className="p-3 rounded-lg bg-orange-50 border border-orange-200">
                      <p className="text-xs font-medium text-orange-600 mb-1 flex items-center gap-1">
                        <Truck className="h-3 w-3" />
                        Vehicles
                      </p>
                      <p className="text-2xl font-bold text-orange-700">
                        {trucker.totalVehicles}
                      </p>
                    </div>
                  </div>

                  {/* Vehicle Number Badge */}
                  <div className="bg-blue-50 border border-blue-200 rounded-lg px-4 py-2.5 mb-5 text-center">
                    <p className="text-sm font-bold text-blue-700">
                      {trucker.truckerId}
                    </p>
                  </div>

                  {/* Action Buttons */}
                  <div className="grid grid-cols-3 gap-2">
                    <Button
                      variant="outline"
                      size="sm"
                      onClick={() => handleViewProfile(trucker.id)}
                      className="w-full border-2 border-gray-300 hover:border-blue-500 hover:bg-blue-50 hover:text-blue-700 transition-all text-xs"
                    >
                      <Eye className="mr-1 h-3.5 w-3.5" />
                      Profile
                    </Button>
                    <Button
                      size="sm"
                      onClick={() => handleViewTrucks(trucker.id)}
                      className="w-full bg-blue-600 hover:bg-blue-700 text-white transition-all text-xs"
                    >
                      <Truck className="mr-1 h-3.5 w-3.5" />
                      Trucks
                    </Button>
                    <Button
                      size="sm"
                      className="w-full bg-emerald-600 hover:bg-emerald-700 text-white transition-all text-xs"
                    >
                      <Phone className="mr-1 h-3.5 w-3.5" />
                      Call
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="space-y-4">
          {filteredTruckers.map((trucker, index) => (
            <motion.div
              key={trucker.id}
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className="overflow-hidden hover:shadow-xl transition-all duration-300 border-0 bg-white">
                <div className="p-5">
                  <div className="flex flex-col lg:flex-row items-start lg:items-center gap-4 lg:gap-6">
                    {/* Left: Avatar & Info */}
                    <div className="flex items-center gap-4 flex-1 min-w-0">
                      <div
                        onClick={() => handleViewProfile(trucker.id)}
                        className="h-16 w-16 rounded-xl bg-gradient-to-br from-blue-500 to-blue-600 flex items-center justify-center text-white text-xl font-bold flex-shrink-0 cursor-pointer hover:shadow-lg transition-all"
                      >
                        {trucker.company
                          .split(" ")
                          .map((n) => n[0])
                          .join("")
                          .slice(0, 2)}
                      </div>
                      <div className="flex-1 min-w-0">
                        <h3 className="text-base font-bold text-gray-800 truncate">
                          {trucker.company.split(" ")[0]}{" "}
                          {trucker.company.split(" ")[1] || ""}
                        </h3>
                        <p className="text-sm text-gray-500 mt-0.5 truncate">
                          {trucker.company}
                        </p>
                        <div className="flex items-center gap-2 mt-1">
                          <span className="text-xs text-gray-600">
                            {trucker.truckerId}
                          </span>
                          <span
                            className={`px-2 py-0.5 rounded-full text-xs font-semibold ${trucker.status === "active"
                              ? "bg-emerald-50 text-emerald-700 border border-emerald-200"
                              : "bg-gray-50 text-gray-600 border border-gray-200"
                              }`}
                          >
                            {trucker.status === "active" ? "Active" : "Inactive"}
                          </span>
                        </div>
                      </div>
                    </div>

                    {/* Middle: Stats */}
                    <div className="flex w-full lg:w-auto justify-between lg:justify-start gap-4">
                      <div className="text-center p-4 rounded-lg bg-emerald-50 border border-emerald-200 min-w-[140px]">
                        <p className="text-xs text-emerald-600 mb-1">
                          Completed Loads
                        </p>
                        <p className="text-2xl font-bold text-emerald-700">
                          {trucker.totalAppliedLoads}
                        </p>
                      </div>
                      <div className="text-center p-4 rounded-lg bg-orange-50 border border-orange-200 min-w-[140px]">
                        <p className="text-xs text-orange-600 mb-1">Vehicles</p>
                        <p className="text-2xl font-bold text-orange-700">
                          {trucker.totalVehicles}
                        </p>
                      </div>
                    </div>

                    {/* Right: Buttons */}
                    <div className="flex w-full lg:w-auto items-center gap-3 mt-4 lg:mt-0">
                      <Button
                        variant="outline"
                        size="sm"
                        onClick={() => handleViewProfile(trucker.id)}
                        className="border-2 border-gray-300 hover:border-blue-500 hover:bg-blue-50 hover:text-blue-700"
                      >
                        <Eye className="mr-2 h-4 w-4" />
                        View Profile
                      </Button>
                      <Button
                        size="sm"
                        onClick={() => handleViewTrucks(trucker.id)}
                        className="bg-blue-600 hover:bg-blue-700 text-white"
                      >
                        <Truck className="mr-2 h-4 w-4" />
                        View Trucks
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      )}

      {/* No Results */}
      {filteredTruckers.length === 0 && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16"
        >
          <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
            <Users className="h-8 w-8 text-gray-400" />
          </div>
          <h3 className="text-lg font-semibold text-gray-700 mb-2">
            No truckers found
          </h3>
          <p className="text-gray-500">
            Try adjusting your search or filter criteria
          </p>
        </motion.div>
      )}
    </div>
  );
}
