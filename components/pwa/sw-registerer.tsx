"use client";

import { useEffect } from "react";

export function SWRegisterer() {
    useEffect(() => {
        // Check if service workers are supported
        if ("serviceWorker" in navigator) {
            // Register the service worker
            navigator.serviceWorker
                .register("/sw.js")
                .then((registration) => {
                    console.log("Service Worker registered successfully:", registration.scope);

                    // Check for updates periodically
                    registration.addEventListener("updatefound", () => {
                        const newWorker = registration.installing;
                        if (newWorker) {
                            newWorker.addEventListener("statechange", () => {
                                if (newWorker.state === "installed" && navigator.serviceWorker.controller) {
                                    // New service worker is available, prompt user to refresh
                                    console.log("New service worker available. Refresh to update.");
                                }
                            });
                        }
                    });
                })
                .catch((error) => {
                    console.error("Service Worker registration failed:", error);
                });
        } else {
            console.log("Service Workers are not supported in this browser.");
        }
    }, []);

    // This component doesn't render anything
    return null;
}
