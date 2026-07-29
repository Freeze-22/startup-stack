"use client";

import { useState, useEffect } from "react";
interface HealthData {
  status: string;
  message: string;
}

export default function Home() {
  const [backendData, setBackendData] = useState<HealthData | null>(null);
  useEffect(() => {
    fetch("http://localhost:8000/api/health")
      .then((res) => res.json())
      .then((data) => setBackendData(data));
  }, []);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-24">
      <h1 className="text-4xl font-bold">Full Stack Dashboard</h1>
      
      {backendData ? (
        <div className="mt-8 text-xl">
          <p>Status: {backendData.status}</p>
          <p>Message: {backendData.message}</p>
        </div>
      ) : (
        <p className="mt-8 text-xl">Loading backend data...</p>
      )}
    </main>
  );
}