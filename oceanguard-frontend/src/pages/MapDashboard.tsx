import React from 'react';
import MapComponent from '@/components/map/MapComponent';

const MapDashboard = () => {
  return (
    <div className="min-h-screen pt-20 px-4">
      <div className="max-w-7xl mx-auto">
        <div className="mb-6">
          <h1 className="text-3xl font-bold mb-2">Live Hazard Map</h1>
          <p className="text-muted-foreground">
            Real-time ocean hazard monitoring with community-verified reports
          </p>
        </div>

        <div className="h-[calc(100vh-12rem)]">
          <MapComponent />
        </div>
      </div>
    </div>
  );
};

export default MapDashboard;