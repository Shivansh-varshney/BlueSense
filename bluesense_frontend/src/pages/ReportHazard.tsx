import React, { useState } from 'react';
import { Camera, MapPin, Upload, AlertTriangle, Clock, CheckCircle } from 'lucide-react';
import { OceanButton } from '@/components/ui/ocean-button';
import { OceanCard, OceanCardContent, OceanCardHeader, OceanCardTitle } from '@/components/ui/ocean-card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Textarea } from '@/components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { useToast } from '@/hooks/use-toast';

const ReportHazard = () => {
  const [step, setStep] = useState(1);
  const [formData, setFormData] = useState({
    hazardType: '',
    severity: '',
    location: '',
    description: '',
    media: null,
    coordinates: null
  });
  const { toast } = useToast();

  const hazardTypes = [
    'Rip Current',
    'High Waves',
    'Jellyfish Swarm',
    'Oil Spill',
    'Debris/Pollution',
    'Shark Sighting',
    'Dangerous Wildlife',
    'Coastal Erosion',
    'Red Tide',
    'Strong Winds',
    'Other'
  ];

  const severityLevels = [
    { value: 'low', label: 'Low Risk', color: 'info' },
    { value: 'medium', label: 'Medium Risk', color: 'warning' },
    { value: 'high', label: 'High Risk', color: 'danger' }
  ];

  const handleNext = () => {
    if (step < 4) {
      setStep(step + 1);
    }
  };

  const handlePrevious = () => {
    if (step > 1) {
      setStep(step - 1);
    }
  };

  const handleSubmit = () => {
    toast({
      title: "Hazard Report Submitted",
      description: "Thank you for helping keep our oceans safe. Your report is being verified.",
    });
    setStep(4);
  };

  const getCurrentLocation = () => {
    if (navigator.geolocation) {
      navigator.geolocation.getCurrentPosition(
        (position) => {
          setFormData({
            ...formData,
            coordinates: {
              lat: position.coords.latitude,
              lng: position.coords.longitude
            }
          });
          toast({
            title: "Location captured",
            description: "GPS coordinates have been recorded with your report.",
          });
        },
        (error) => {
          toast({
            title: "Location access denied",
            description: "Please manually enter your location or enable GPS access.",
            variant: "destructive",
          });
        }
      );
    }
  };

  const renderStepContent = () => {
    switch (step) {
      case 1:
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="hazardType" className="text-base font-medium">
                What type of hazard are you reporting?
              </Label>
              <Select onValueChange={(value) => setFormData({ ...formData, hazardType: value })}>
                <SelectTrigger className="mt-2">
                  <SelectValue placeholder="Select hazard type" />
                </SelectTrigger>
                <SelectContent>
                  {hazardTypes.map((type) => (
                    <SelectItem key={type} value={type}>
                      {type}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            <div>
              <Label className="text-base font-medium mb-3 block">
                How severe is this hazard?
              </Label>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
                {severityLevels.map((level) => (
                  <OceanCard
                    key={level.value}
                    className={`cursor-pointer transition-all border-2 ${formData.severity === level.value
                        ? `border-${level.color} bg-${level.color}/10`
                        : 'border-border hover:border-accent'
                      }`}
                    onClick={() => setFormData({ ...formData, severity: level.value })}
                  >
                    <OceanCardContent className="p-4 text-center">
                      <AlertTriangle className={`h-8 w-8 mx-auto mb-2 text-${level.color}`} />
                      <div className="font-medium">{level.label}</div>
                    </OceanCardContent>
                  </OceanCard>
                ))}
              </div>
            </div>
          </div>
        );

      case 2:
        return (
          <div className="space-y-6">
            <div>
              <Label htmlFor="location" className="text-base font-medium">
                Where is this hazard located?
              </Label>
              <div className="flex space-x-2 mt-2">
                <Input
                  id="location"
                  placeholder="Enter location or beach name"
                  value={formData.location}
                  onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                  className="flex-1"
                />
                <OceanButton
                  type="button"
                  variant="info"
                  onClick={getCurrentLocation}
                >
                  <MapPin className="h-4 w-4 mr-2" />
                  Use GPS
                </OceanButton>
              </div>
              {formData.coordinates && (
                <p className="text-sm text-success mt-2">
                  GPS coordinates captured: {formData.coordinates.lat.toFixed(4)}, {formData.coordinates.lng.toFixed(4)}
                </p>
              )}
            </div>

            <div>
              <Label htmlFor="description" className="text-base font-medium">
                Describe the hazard in detail
              </Label>
              <Textarea
                id="description"
                placeholder="Please provide details about what you observed, when it occurred, and any immediate dangers..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                className="mt-2 min-h-[120px]"
              />
            </div>
          </div>
        );

      case 3:
        return (
          <div className="space-y-6">
            <div>
              <Label className="text-base font-medium mb-3 block">
                Add photos or videos (optional but recommended)
              </Label>
              <div className="border-2 border-dashed border-border rounded-lg p-8 text-center">
                <Upload className="h-12 w-12 mx-auto text-muted-foreground mb-4" />
                <p className="text-muted-foreground mb-4">
                  Drop files here or click to upload
                </p>
                <OceanButton variant="surface">
                  <Camera className="h-4 w-4 mr-2" />
                  Choose Files
                </OceanButton>
              </div>
              <p className="text-sm text-muted-foreground mt-2">
                Accepted formats: JPG, PNG, MP4, MOV (Max 10MB each)
              </p>
            </div>

            <OceanCard className="bg-accent/20 border-info/30">
              <OceanCardContent className="p-4">
                <div className="flex items-start space-x-3">
                  <AlertTriangle className="h-5 w-5 text-info flex-shrink-0 mt-0.5" />
                  <div>
                    <h4 className="font-medium text-sm">Safety First</h4>
                    <p className="text-sm text-muted-foreground">
                      Only capture media if it's safe to do so. Your safety is more important than documentation.
                    </p>
                  </div>
                </div>
              </OceanCardContent>
            </OceanCard>
          </div>
        );

      case 4:
        return (
          <div className="text-center space-y-6">
            <div className="w-20 h-20 mx-auto bg-success rounded-full flex items-center justify-center">
              <CheckCircle className="h-10 w-10 text-success-foreground" />
            </div>
            <div>
              <h3 className="text-xl font-semibold mb-2">Report Submitted Successfully!</h3>
              <p className="text-muted-foreground">
                Thank you for helping keep our ocean communities safe. Your report ID is #OG-{Date.now().toString().slice(-6)}.
              </p>
            </div>

            <OceanCard className="bg-accent/20">
              <OceanCardContent className="p-4">
                <h4 className="font-medium mb-2">What happens next?</h4>
                <div className="text-sm text-muted-foreground space-y-1 text-left">
                  <div className="flex items-center space-x-2">
                    <Clock className="h-4 w-4" />
                    <span>Your report will be reviewed by volunteer moderators</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <AlertTriangle className="h-4 w-4" />
                    <span>If verified, it will appear on the public hazard map</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <CheckCircle className="h-4 w-4" />
                    <span>You'll receive updates on the status via notifications</span>
                  </div>
                </div>
              </OceanCardContent>
            </OceanCard>

            <div className="space-y-2">
              <OceanButton
                variant="ocean"
                className="w-full"
                onClick={() => {
                  setStep(1);
                  setFormData({
                    hazardType: '',
                    severity: '',
                    location: '',
                    description: '',
                    media: null,
                    coordinates: null
                  });
                }}
              >
                Report Another Hazard
              </OceanButton>
              <OceanButton variant="surface" className="w-full">
                View on Map
              </OceanButton>
            </div>
          </div>
        );

      default:
        return null;
    }
  };

  if (step === 4) {
    return (
      <div className="min-h-screen pt-20 px-4">
        <div className="max-w-2xl mx-auto">
          <OceanCard variant="elevated">
            <OceanCardContent className="p-8">
              {renderStepContent()}
            </OceanCardContent>
          </OceanCard>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen pt-20 px-4 bg-gradient-surface">
      <div className="max-w-2xl mx-auto">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-center mb-6">Report Ocean Hazard</h1>

          <div className="flex items-center justify-center space-x-4 mb-6">
            {[1, 2, 3].map((stepNumber) => (
              <div key={stepNumber} className="flex items-center">
                <div className={`w-10 h-10 rounded-full flex items-center justify-center font-medium ${step >= stepNumber
                    ? 'bg-primary text-primary-foreground'
                    : 'bg-muted text-muted-foreground'
                  }`}>
                  {stepNumber}
                </div>
                {stepNumber < 3 && (
                  <div className={`w-12 h-1 mx-2 ${step > stepNumber ? 'bg-primary' : 'bg-muted'
                    }`} />
                )}
              </div>
            ))}
          </div>

          <div className="text-center text-muted-foreground">
            Step {step} of 3: {
              step === 1 ? 'Hazard Details' :
                step === 2 ? 'Location & Description' :
                  'Media Upload'
            }
          </div>
        </div>

        <OceanCard variant="elevated">
          <OceanCardHeader>
            <OceanCardTitle>
              {step === 1 && 'Tell us about the hazard'}
              {step === 2 && 'Where and what happened?'}
              {step === 3 && 'Add supporting evidence'}
            </OceanCardTitle>
          </OceanCardHeader>

          <OceanCardContent className="space-y-6">
            {renderStepContent()}

            <div className="flex justify-between pt-6">
              <OceanButton
                variant="surface"
                onClick={handlePrevious}
                disabled={step === 1}
              >
                Previous
              </OceanButton>

              <OceanButton
                onClick={step === 3 ? handleSubmit : handleNext}
                disabled={
                  (step === 1 && (!formData.hazardType || !formData.severity)) ||
                  (step === 2 && (!formData.location || !formData.description))
                }
              >
                {step === 3 ? 'Submit Report' : 'Next'}
              </OceanButton>
            </div>
          </OceanCardContent>
        </OceanCard>
      </div>
    </div>
  );
};

export default ReportHazard;