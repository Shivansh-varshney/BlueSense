import React from 'react';
import { Link } from 'react-router-dom';
import { Shield, Users, AlertTriangle, BarChart3, MapPin, Waves, ArrowRight, CheckCircle } from 'lucide-react';
import { OceanButton } from '@/components/ui/ocean-button';
import { OceanCard, OceanCardContent, OceanCardHeader, OceanCardTitle, OceanCardDescription } from '@/components/ui/ocean-card';
import { useNavigate } from 'react-router-dom';

const Home = () => {
  const userRoles = [
    {
      title: 'Citizen Reporter',
      description: 'Report ocean hazards in your area and help keep your community safe',
      icon: Users,
      color: 'info',
      path: '/onboarding/citizen',
      features: ['Quick hazard reporting', 'Photo & video upload', 'Offline mode', 'Safety alerts']
    },
    {
      title: 'Volunteer Moderator',
      description: 'Verify and moderate citizen reports to ensure data quality',
      icon: Shield,
      color: 'success',
      path: '/onboarding/volunteer',
      features: ['Report verification', 'Data moderation', 'Community management', 'Priority alerts']
    },
    {
      title: 'Official Analyst',
      description: 'Access advanced analytics and manage emergency response',
      icon: BarChart3,
      color: 'warning',
      path: '/onboarding/official',
      features: ['Advanced analytics', 'INCOIS data overlay', 'Emergency coordination', 'Export capabilities']
    }
  ];

  const platformStats = [
    { label: 'Active Reports', value: '2,847', icon: AlertTriangle },
    { label: 'Verified Hazards', value: '1,203', icon: CheckCircle },
    { label: 'Community Members', value: '15,429', icon: Users },
    { label: 'Coastal Areas Covered', value: '47', icon: MapPin }
  ];

  const navigate = useNavigate();

  return (
    <div className="min-h-screen">
      <section className="relative pt-20 pb-16 px-4 bg-gradient-ocean overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-r from-primary/20 to-secondary/20"></div>
        <div className="absolute top-0 left-0 w-full h-full">
          <div className="wave-animation opacity-30 h-full"></div>
        </div>

        <div className="relative max-w-7xl mx-auto text-center">
          <div className="mb-8">
            <Waves className="h-16 w-16 mx-auto text-primary-foreground animate-float mb-6" />
            <h1 className="text-4xl md:text-6xl font-bold text-primary-foreground mb-6">
              Protecting Our
              <span className="block bg-gradient-to-r from-accent to-primary-foreground bg-clip-text text-transparent">
                Ocean Communities
              </span>
            </h1>
            <p className="text-xl text-primary-foreground/80 max-w-3xl mx-auto mb-8">
              Join the global movement for ocean safety. Report hazards, verify threats, and analyze patterns
              to keep coastal communities protected through the power of crowdsourced intelligence.
            </p>
          </div>

          <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
            <OceanButton onClick={() => navigate('/dashboard')} size="lg" className="text-lg px-8 py-4">
              <AlertTriangle className="h-5 w-5 mr-2" />
              Dashboard
            </OceanButton>
            <OceanButton onClick={() => navigate('/map')} variant="wave" size="lg" className="text-lg px-8 py-4">
              <MapPin className="h-5 w-5 mr-2" />
              View Live Map
            </OceanButton>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-4 max-w-4xl mx-auto">
            {platformStats.map((stat, index) => {
              const Icon = stat.icon;
              return (
                <OceanCard key={index} className="bg-primary-foreground/10 backdrop-blur-sm border-primary-foreground/20">
                  <OceanCardContent className="p-4 text-center">
                    <Icon className="h-6 w-6 mx-auto text-primary-foreground mb-2" />
                    <div className="text-2xl font-bold text-primary-foreground">{stat.value}</div>
                    <div className="text-sm text-primary-foreground/70">{stat.label}</div>
                  </OceanCardContent>
                </OceanCard>
              );
            })}
          </div>
        </div>
      </section>
      <section className="py-16 px-4">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Choose Your Role</h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Every role contributes to ocean safety. Select your involvement level and start making a difference today.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {userRoles.map((role, index) => {
              const Icon = role.icon;
              return (
                <OceanCard key={index} variant="elevated" className="group hover:scale-105 transition-all duration-300">
                  <OceanCardHeader className="text-center">
                    <div className={`w-16 h-16 mx-auto rounded-full flex items-center justify-center mb-4 bg-${role.color}`}>
                      <Icon className={`h-8 w-8 text-${role.color}-foreground`} />
                    </div>
                    <OceanCardTitle className="text-xl">{role.title}</OceanCardTitle>
                    <OceanCardDescription className="text-center">
                      {role.description}
                    </OceanCardDescription>
                  </OceanCardHeader>

                  <OceanCardContent className="space-y-4">
                    <ul className="space-y-2">
                      {role.features.map((feature, featureIndex) => (
                        <li key={featureIndex} className="flex items-center space-x-2">
                          <CheckCircle className="h-4 w-4 text-success flex-shrink-0" />
                          <span className="text-sm">{feature}</span>
                        </li>
                      ))}
                    </ul>

                    <Link to={role.path} className="block">
                      <OceanButton
                        variant={role.color as any}
                        className="w-full group-hover:shadow-depth transition-all"
                      >
                        Get Started
                        <ArrowRight className="h-4 w-4 ml-2 group-hover:translate-x-1 transition-transform" />
                      </OceanButton>
                    </Link>
                  </OceanCardContent>
                </OceanCard>
              );
            })}
          </div>
        </div>
      </section>
      <section className="py-16 px-4 bg-gradient-surface">
        <div className="max-w-7xl mx-auto">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold mb-4">Platform Features</h2>
            <p className="text-lg text-muted-foreground">
              Comprehensive tools for ocean safety monitoring and community protection
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              {
                icon: AlertTriangle,
                title: 'Real-time Reporting',
                description: 'Instant hazard alerts with GPS location and media upload capabilities'
              },
              {
                icon: MapPin,
                title: 'Interactive Mapping',
                description: 'Live hazard visualization with hotspot detection and trend analysis'
              },
              {
                icon: Shield,
                title: 'Verified Data',
                description: 'Community-moderated reports ensuring reliable and accurate information'
              },
              {
                icon: BarChart3,
                title: 'Advanced Analytics',
                description: 'Social media sentiment analysis and predictive hazard modeling'
              }
            ].map((feature, index) => {
              const Icon = feature.icon;
              return (
                <OceanCard key={index} className="text-center group hover:shadow-wave transition-all">
                  <OceanCardContent className="p-6">
                    <div className="w-12 h-12 mx-auto rounded-full bg-primary/10 flex items-center justify-center mb-4 group-hover:bg-primary/20 transition-all">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <h3 className="font-semibold mb-2">{feature.title}</h3>
                    <p className="text-sm text-muted-foreground">{feature.description}</p>
                  </OceanCardContent>
                </OceanCard>
              );
            })}
          </div>
        </div>
      </section>
      <section className="py-16 px-4 bg-gradient-ocean">
        <div className="max-w-4xl mx-auto text-center">
          <h2 className="text-3xl font-bold text-primary-foreground mb-4">
            Ready to Make a Difference?
          </h2>
          <p className="text-lg text-primary-foreground/80 mb-8">
            Join thousands of ocean guardians working together to protect our coastal communities.
            Your reports can save lives and preserve marine ecosystems.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/report">
              <OceanButton variant="wave" size="lg" className="text-lg px-8 py-4">
                Start Reporting
                <ArrowRight className="h-5 w-5 ml-2" />
              </OceanButton>
            </Link>
            <Link to="/map">
              <OceanButton variant="surface" size="lg" className="text-lg px-8 py-4">
                Explore Map
                <MapPin className="h-5 w-5 ml-2" />
              </OceanButton>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;