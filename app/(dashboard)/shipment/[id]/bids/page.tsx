"use client";

import { use } from "react";
import { useRouter } from "next/navigation";
import { Card } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { mockLoads } from "@/lib/mock-data";
import { mockTruckerBids } from "@/lib/mock-trucker-bids";
import {
  ArrowLeft,
  User,
  Truck,
  Star,
  Phone,
  Calendar,
  DollarSign,
  CheckCircle,
  XCircle,
  Clock,
} from "lucide-react";
import { motion } from "framer-motion";
import { useState } from "react";

export default function ShipmentBidsPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = use(params);
  const router = useRouter();
  const [counterDialogOpen, setCounterDialogOpen] = useState<string | null>(null);
  const [counterAmount, setCounterAmount] = useState("");
  const [counterOffers, setCounterOffers] = useState<Record<string, number>>({});

  const load = mockLoads.find((l) => l.id === id);
  const bids = mockTruckerBids.filter((bid) => bid.loadId === id);

  if (!load) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <Card className="p-8 text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">Load Not Found</h2>
          <p className="text-gray-600 mb-4">The load you're looking for doesn't exist.</p>
          <Button onClick={() => router.push("/shipment")}>Back to Shipments</Button>
        </Card>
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
        <div className="flex items-center gap-3 mb-4">
          <Button
            variant="outline"
            size="sm"
            onClick={() => router.push(`/shipment/${id}`)}
            className="h-9 w-9 p-0 rounded-lg"
          >
            <ArrowLeft className="h-4 w-4" />
          </Button>
          <div>
            <h1 className="text-3xl font-bold text-gray-900">Trucker Bids</h1>
            <p className="text-sm text-gray-600 mt-1">
              Load: {load.loadNumber} • {bids.length} bid{bids.length !== 1 ? "s" : ""} received
            </p>
          </div>
        </div>

        {/* Load Summary */}
        <Card className="p-4 bg-gradient-to-br from-slate-50 to-gray-50 border-gray-200">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-6">
              <div>
                <p className="text-xs text-gray-500 uppercase mb-0.5">Route</p>
                <p className="font-semibold text-gray-900 text-sm">
                  {load.origin.city} → {load.destination.city}
                </p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase mb-0.5">Cargo</p>
                <p className="font-semibold text-gray-900 text-sm">{load.cargo.type}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500 uppercase mb-0.5">Weight</p>
                <p className="font-semibold text-gray-900 text-sm">{(load.cargo.weight / 1000).toFixed(1)} T</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-500 uppercase mb-0.5">Price</p>
              <p className="font-bold text-indigo-600 text-xl">₹{load.revenue.toLocaleString()}</p>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Bids List */}
      {bids.length > 0 ? (
        <div className="space-y-4">
          {bids.map((bid, index) => (
            <motion.div
              key={bid.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
            >
              <Card className="relative overflow-hidden hover:shadow-lg transition-all duration-300 border border-gray-200 bg-white">
                {/* Best Bid Ribbon */}
                {index === 0 && (
                  <div className="absolute top-0 right-0 z-10">
                    <div className="relative w-20 h-20 overflow-hidden">
                      <div className="absolute top-4 -right-6 w-28 bg-gradient-to-r from-orange-500 to-orange-600 text-white text-center py-1 rotate-45 shadow-md">
                        <span className="text-[9px] font-bold tracking-wider">BEST BID</span>
                      </div>
                    </div>
                  </div>
                )}

                <div className="p-4">
                  {/* Header */}
                  <div className="flex items-center justify-between mb-3">
                    <div className="flex items-center gap-3">
                      <div className="h-12 w-12 rounded-lg bg-gradient-to-br from-indigo-500 to-indigo-600 flex items-center justify-center text-white text-sm font-bold">
                        {bid.truckerCompany
                          .split(" ")
                          .map((n) => n[0])
                          .join("")
                          .slice(0, 2)}
                      </div>
                      <div>
                        <h3 className="text-base font-bold text-gray-900">{bid.truckerName}</h3>
                        <p className="text-sm text-gray-600">{bid.truckerCompany}</p>
                      </div>
                    </div>
                    <div className="text-right">
                      <p className="text-xs text-gray-500 uppercase mb-0.5">Bid Amount</p>
                      <p className="text-2xl font-bold text-indigo-600">
                        ₹{(counterOffers[bid.id] || bid.bidAmount).toLocaleString()}
                      </p>
                      <span
                        className={`inline-block mt-1 px-2 py-0.5 rounded text-[10px] font-semibold ${bid.status === "accepted" || bid.status === "counter-offered"
                            ? "bg-green-100 text-green-700"
                            : "bg-yellow-100 text-yellow-700"
                          }`}
                      >
                        {bid.status === "accepted" || bid.status === "counter-offered" ? "Active" : "Pending"}
                      </span>
                    </div>
                  </div>

                  {/* Details Row */}
                  <div className="flex gap-2 mb-3">
                    <div className="flex-1 p-2.5 bg-gray-50 rounded border border-gray-200">
                      <p className="text-[10px] text-gray-500 uppercase mb-0.5">Truck</p>
                      <p className="font-semibold text-gray-900 text-sm capitalize">{bid.truckType.replace("-", " ")}</p>
                      <p className="text-xs text-gray-600">{bid.truckNumber}</p>
                    </div>
                    <div className="flex-1 p-2.5 bg-gray-50 rounded border border-gray-200">
                      <p className="text-[10px] text-gray-500 uppercase mb-0.5">Driver</p>
                      <p className="font-semibold text-gray-900 text-sm">{bid.driverName}</p>
                      <p className="text-xs text-gray-600">{bid.driverPhone}</p>
                    </div>
                    <div className="flex-1 p-2.5 bg-blue-50 rounded border border-blue-200">
                      <p className="text-[10px] text-blue-600 uppercase mb-0.5">Pickup Date</p>
                      <p className="font-semibold text-gray-900 text-sm">
                        {bid.pickupDate.toLocaleDateString("en-US", { month: "short", day: "numeric" })}
                      </p>
                    </div>
                    <div className="flex-1 p-2.5 bg-green-50 rounded border border-green-200">
                      <p className="text-[10px] text-green-600 uppercase mb-0.5">Pickup Time</p>
                      <p className="font-semibold text-gray-900 text-sm">{load.pickupTime || "10:00 AM"}</p>
                    </div>
                  </div>

                  {/* Timeline */}
                  <div className="flex items-center justify-between text-[10px] text-gray-500 mb-3 pb-3 border-b border-gray-100">
                    <span>Submitted: {bid.submittedAt.toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span>
                    <span>•</span>
                    <span>Valid: {bid.validUntil.toLocaleDateString("en-US", { month: "short", day: "numeric" })}</span>
                  </div>

                  {bid.notes && (
                    <div className="p-2.5 bg-blue-50 rounded mb-3 border border-blue-200">
                      <p className="text-[10px] text-blue-600 font-semibold mb-1 uppercase">Notes</p>
                      <p className="text-sm text-gray-700">{bid.notes}</p>
                    </div>
                  )}

                  {/* Action Buttons - Always Clickable */}
                  <div className="flex gap-2">
                    <Button
                      size="sm"
                      className="flex-1 bg-green-600 hover:bg-green-700 text-white h-8 text-xs"
                    >
                      <CheckCircle className="mr-1.5 h-3.5 w-3.5" />
                      Accept
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      className="flex-1 border border-red-300 hover:bg-red-50 hover:text-red-700 h-8 text-xs"
                    >
                      <XCircle className="mr-1.5 h-3.5 w-3.5" />
                      Reject
                    </Button>
                    <Button
                      size="sm"
                      variant="outline"
                      onClick={() => {
                        setCounterDialogOpen(bid.id);
                        setCounterAmount((counterOffers[bid.id] || bid.bidAmount).toString());
                      }}
                      className="flex-1 border border-indigo-300 hover:bg-indigo-50 hover:text-indigo-700 h-8 text-xs"
                    >
                      <DollarSign className="mr-1.5 h-3.5 w-3.5" />
                      Counter
                    </Button>
                    <Button
                      size="sm"
                      className="flex-1 bg-emerald-600 hover:bg-emerald-700 text-white h-8 text-xs"
                    >
                      <Phone className="mr-1.5 h-3.5 w-3.5" />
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
                            placeholder="Enter counter amount"
                            className="w-full h-8 px-3 text-sm border border-indigo-300 rounded focus:outline-none focus:ring-2 focus:ring-indigo-500"
                          />
                        </div>
                        <Button
                          size="sm"
                          onClick={() => {
                            // Update the counter offer for this bid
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
              </Card>
            </motion.div>
          ))}
        </div>
      ) : (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="text-center py-16"
        >
          <Card className="p-12">
            <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-gray-100 mb-4">
              <User className="h-8 w-8 text-gray-400" />
            </div>
            <h3 className="text-lg font-semibold text-gray-700 mb-2">No Bids Yet</h3>
            <p className="text-gray-500">No truckers have submitted bids for this load yet.</p>
          </Card>
        </motion.div>
      )}
    </div>
  );
}
