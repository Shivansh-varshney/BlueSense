import React, { useState } from 'react';
import { MapPin, AlertTriangle, Shield, Waves, Filter } from 'lucide-react';
import { OceanCard, OceanCardContent, OceanCardHeader, OceanCardTitle } from '@/components/ui/ocean-card';
import { OceanButton } from '@/components/ui/ocean-button';
import { Badge } from '@/components/ui/badge';

const sampleHazards = [
  {
    id: 1,
    type: 'Rip Current',
    severity: 'high',
    lat: 13.0827,
    lng: 80.2707,
    location: 'Marina Beach, Chennai',
    reportedBy: 'Local Lifeguard',
    timestamp: '2 hours ago',
    status: 'verified',
  },
  {
    id: 2,
    type: 'Jellyfish Swarm',
    severity: 'medium',
    lat: 13.0569,
    lng: 80.2496,
    location: 'Besant Nagar Beach',
    reportedBy: 'Beach Visitor',
    timestamp: '4 hours ago',
    status: 'pending',
  },
  {
    id: 3,
    type: 'High Waves',
    severity: 'medium',
    lat: 13.1118,
    lng: 80.2926,
    location: 'Ennore Beach',
    reportedBy: 'Fishing Community',
    timestamp: '6 hours ago',
    status: 'verified',
  },
  {
    id: 4,
    type: 'Oil Spill',
    severity: 'high',
    lat: 13.0376,
    lng: 80.2623,
    location: 'Thiruvanmiyur Beach',
    reportedBy: 'Environmental Monitor',
    timestamp: '8 hours ago',
    status: 'flagged',
  },
];

const MapComponent = () => {
  const [selectedHazard, setSelectedHazard] = useState(null);
  const [filter, setFilter] = useState('all');

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high':
        return 'bg-destructive';
      case 'medium':
        return 'bg-warning';
      case 'low':
        return 'bg-info';
      default:
        return 'bg-muted';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'verified':
        return 'status-verified';
      case 'pending':
        return 'status-pending';
      case 'flagged':
        return 'status-flagged';
      default:
        return 'bg-muted';
    }
  };

  const getHazardIcon = (type: string) => {
    switch (type.toLowerCase()) {
      case 'rip current':
        return AlertTriangle;
      case 'high waves':
        return Waves;
      case 'jellyfish swarm':
        return Shield;
      default:
        return MapPin;
    }
  };

  const filteredHazards =
    filter === 'all'
      ? sampleHazards
      : sampleHazards.filter((h) => h.severity === filter);

  return (
    <div className="w-full h-full flex flex-col lg:flex-row">
      <div className="flex-1 relative bg-gradient-to-br from-accent/20 to-muted/30 rounded-xl border border-border overflow-hidden">
        <div className="absolute top-4 left-4 right-4 z-10 flex justify-between items-center">
          <div className="flex space-x-2">
            <OceanButton
              variant={filter === 'all' ? 'ocean' : 'surface'}
              size="sm"
              onClick={() => setFilter('all')}
            >
              All Hazards
            </OceanButton>
            <OceanButton
              variant={filter === 'high' ? 'danger' : 'surface'}
              size="sm"
              onClick={() => setFilter('high')}
            >
              High Risk
            </OceanButton>
            <OceanButton
              variant={filter === 'medium' ? 'warning' : 'surface'}
              size="sm"
              onClick={() => setFilter('medium')}
            >
              Medium Risk
            </OceanButton>
          </div>
          <OceanButton variant="surface" size="sm">
            <Filter className="h-4 w-4 mr-2" />
            Filters
          </OceanButton>
        </div>

        <div className="w-full h-full relative bg-gradient-to-br from-primary/5 to-secondary/10">
          <div className="absolute inset-0 bg-gradient-to-r from-accent/30 via-transparent to-primary/20 opacity-50"></div>

          {filteredHazards.map((hazard, index) => {
            const Icon = getHazardIcon(hazard.type);
            return (
              <div
                key={hazard.id}
                className={`absolute cursor-pointer transform -translate-x-1/2 -translate-y-1/2 transition-all hover:scale-110`}
                style={{
                  left: `${20 + index * 15}%`,
                  top: `${40 + index * 10}%`,
                }}
                onClick={() =>
                  setSelectedHazard(
                    selectedHazard === hazard.id
                      ? null
                      : hazard.id
                  )
                }
              >
                <div
                  className={`w-8 h-8 rounded-full flex items-center justify-center ${getSeverityColor(
                    hazard.severity
                  )} text-white shadow-lg animate-pulse`}
                >
                  <Icon className="h-4 w-4" />
                </div>

                <div className="absolute inset-0 rounded-full border-2 border-current opacity-30 animate-ripple"></div>

                {selectedHazard === hazard.id && (
                  <div className="absolute top-10 left-1/2 transform -translate-x-1/2 w-64 z-20">
                    <OceanCard variant="elevated">
                      <OceanCardHeader className="pb-2">
                        <OceanCardTitle className="text-sm">
                          {hazard.type}
                        </OceanCardTitle>
                      </OceanCardHeader>
                      <OceanCardContent className="space-y-2">
                        <p className="text-xs text-muted-foreground">
                          {hazard.location}
                        </p>
                        <div className="flex items-center justify-between">
                          <Badge className={getStatusColor(hazard.status)}>
                            {hazard.status}
                          </Badge>
                          <span className="text-xs text-muted-foreground">
                            {hazard.timestamp}
                          </span>
                        </div>
                        <p className="text-xs">
                          Reported by: {hazard.reportedBy}
                        </p>
                      </OceanCardContent>
                    </OceanCard>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        <div className="absolute bottom-4 left-4 bg-card/90 backdrop-blur-sm rounded-lg p-3 border border-border shadow-float">
          <h4 className="font-medium text-sm mb-2">Hazard Severity</h4>
          <div className="space-y-1">
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-destructive"></div>
              <span className="text-xs">High Risk</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-warning"></div>
              <span className="text-xs">Medium Risk</span>
            </div>
            <div className="flex items-center space-x-2">
              <div className="w-3 h-3 rounded-full bg-info"></div>
              <span className="text-xs">Low Risk</span>
            </div>
          </div>
        </div>
      </div>

      <div className="lg:w-80 p-4 space-y-4 max-h-96 lg:max-h-full overflow-y-auto">
        <h3 className="font-semibold text-lg">
          Active Hazards ({filteredHazards.length})
        </h3>

        {filteredHazards.map((hazard) => {
          const Icon = getHazardIcon(hazard.type);
          return (
            <OceanCard
              key={hazard.id}
              className="cursor-pointer transition-all hover:shadow-wave"
              onClick={() =>
                setSelectedHazard(
                  selectedHazard === hazard.id ? null : hazard.id
                )
              }
            >
              <OceanCardContent className="p-4">
                <div className="flex items-start space-x-3">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${getSeverityColor(
                      hazard.severity
                    )} text-white flex-shrink-0`}
                  >
                    <Icon className="h-5 w-5" />
                  </div>
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center justify-between mb-1">
                      <h4 className="font-medium text-sm truncate">
                        {hazard.type}
                      </h4>
                      <Badge
                        className={`${getStatusColor(
                          hazard.status
                        )} text-xs`}
                      >
                        {hazard.status}
                      </Badge>
                    </div>
                    <p className="text-xs text-muted-foreground truncate">
                      {hazard.location}
                    </p>
                    <div className="flex items-center justify-between mt-2">
                      <span className="text-xs text-muted-foreground">
                        {hazard.reportedBy}
                      </span>
                      <span className="text-xs text-muted-foreground">
                        {hazard.timestamp}
                      </span>
                    </div>
                  </div>
                </div>
              </OceanCardContent>
            </OceanCard>
          );
        })}
      </div>
    </div>
  );
};

export default MapComponent;