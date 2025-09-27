import React, { useState } from 'react';
import { BarChart3, Users, AlertTriangle, CheckCircle, Clock, Flag, TrendingUp, MapPin } from 'lucide-react';
import { OceanCard, OceanCardContent, OceanCardHeader, OceanCardTitle } from '@/components/ui/ocean-card';
import { OceanButton } from '@/components/ui/ocean-button';
import { Link } from 'react-router-dom';
import { Badge } from '@/components/ui/badge';
import { Progress } from '@/components/ui/progress';
import { useNavigate } from 'react-router-dom';
import { useAuth } from '@/hooks/useAuth';

const DashboardMain = ({ setIsAuthenticated }) => {
  const { user, logout } = useAuth()
  const [userRole, setUserRole] = useState(user.role);
  const navigate = useNavigate()

  const citizenStats = [
    { label: 'My Reports', value: '12', icon: AlertTriangle, trend: '+2 this week' },
    { label: 'Verified Reports', value: '8', icon: CheckCircle, trend: '67% verification rate' },
    { label: 'Safety Score', value: '94', icon: TrendingUp, trend: 'Excellent contributor' },
    { label: 'Local Alerts', value: '3', icon: MapPin, trend: 'Active in your area' }
  ];

  const volunteerStats = [
    { label: 'Reports to Review', value: '47', icon: Clock, trend: '+12 new today' },
    { label: 'Verified Today', value: '23', icon: CheckCircle, trend: '89% accuracy rate' },
    { label: 'Flagged Reports', value: '5', icon: Flag, trend: 'Needs attention' },
    { label: 'Active Moderators', value: '156', icon: Users, trend: 'Online now' }
  ];

  const officialStats = [
    { label: 'Total Active Hazards', value: '284', icon: AlertTriangle, trend: '+15% from last month' },
    { label: 'High Priority', value: '23', icon: Flag, trend: 'Immediate attention' },
    { label: 'Community Reports', value: '1,247', icon: Users, trend: '+324 this week' },
    { label: 'Coverage Area', value: '47km', icon: MapPin, trend: 'Coastal monitoring' }
  ];

  const recentReports = [
    {
      id: 1,
      type: 'Rip Current',
      location: 'Marina Beach, Chennai',
      severity: 'high',
      status: 'verified',
      timestamp: '2 hours ago',
      reporter: 'Local Lifeguard'
    },
    {
      id: 2,
      type: 'Jellyfish Swarm',
      location: 'Besant Nagar Beach',
      severity: 'medium',
      status: 'pending',
      timestamp: '4 hours ago',
      reporter: 'Beach Visitor'
    },
    {
      id: 3,
      type: 'High Waves',
      location: 'Ennore Beach',
      severity: 'medium',
      status: 'verified',
      timestamp: '6 hours ago',
      reporter: 'Fishing Community'
    },
    {
      id: 4,
      type: 'Oil Spill',
      location: 'Thiruvanmiyur Beach',
      severity: 'high',
      status: 'flagged',
      timestamp: '8 hours ago',
      reporter: 'Environmental Monitor'
    }
  ];

  const getStatsForRole = () => {
    switch (userRole) {
      case 'volunteer': return volunteerStats;
      case 'official': return officialStats;
      default: return citizenStats;
    }
  };

  const getRoleTitle = () => {
    switch (userRole) {
      case 'volunteer': return 'Volunteer Moderator Dashboard';
      case 'official': return 'Official Analyst Dashboard';
      default: return 'Citizen Reporter Dashboard';
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'destructive';
      case 'medium': return 'warning';
      case 'low': return 'info';
      default: return 'secondary';
    }
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'verified': return 'success';
      case 'pending': return 'warning';
      case 'flagged': return 'destructive';
      default: return 'secondary';
    }
  };

  const handleLogout = () => {
    logout(); // clear auth, etc.
    setIsAuthenticated(false)
    navigate("/"); // redirect
  };


  return (
    <div className="min-h-screen pt-20 px-4 bg-gradient-surface">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-center mb-8">
          <div>
            <h1 className="text-3xl font-bold mb-2">{getRoleTitle()}</h1>
            <p className="text-muted-foreground">
              Welcome back! Here's what's happening in your ocean community.
            </p>
          </div>
          <div className="p-6">
          </div>
          <div className="flex space-x-2 mt-4 md:mt-0">
            {userRole === 'citizen' &&
              <OceanButton
                variant={userRole === 'citizen' ? 'ocean' : 'surface'}
                size="sm"
                onClick={() => setUserRole('citizen')}
              >
                Citizen View
              </OceanButton>}
            {
              userRole === 'volunteer' &&
              <OceanButton
                variant={userRole === 'volunteer' ? 'success' : 'surface'}
                size="sm"
                onClick={() => setUserRole('volunteer')}
              >
                Volunteer View
              </OceanButton>
            }
            {
              userRole === 'official' &&
              <OceanButton
                variant={userRole === 'official' ? 'warning' : 'surface'}
                size="sm"
                onClick={() => setUserRole('official')}
              >
                Official View
              </OceanButton>
            }

            <OceanButton
              size="sm"
              onClick={handleLogout}
            >
              Logout
            </OceanButton>

          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          {getStatsForRole().map((stat, index) => {
            const Icon = stat.icon;
            return (
              <OceanCard key={index} variant="elevated">
                <OceanCardContent className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <div className="w-12 h-12 rounded-full bg-primary/10 flex items-center justify-center">
                      <Icon className="h-6 w-6 text-primary" />
                    </div>
                    <Badge variant="secondary" className="text-xs">
                      {stat.trend}
                    </Badge>
                  </div>
                  <div className="text-2xl font-bold mb-1">{stat.value}</div>
                  <div className="text-sm text-muted-foreground">{stat.label}</div>
                </OceanCardContent>
              </OceanCard>
            );
          })}
        </div>

        <div className="grid lg:grid-cols-3 gap-8">
          <div className="lg:col-span-2">
            <OceanCard>
              <OceanCardHeader>
                <OceanCardTitle className="flex items-center">
                  <AlertTriangle className="h-5 w-5 mr-2" />
                  Recent Reports
                </OceanCardTitle>
              </OceanCardHeader>
              <OceanCardContent className="space-y-4">
                {recentReports.map((report) => (
                  <div
                    key={report.id}
                    className="flex items-start space-x-4 p-4 rounded-lg border border-border hover:bg-accent/50 transition-colors"
                  >
                    <div className={`w-3 h-3 rounded-full mt-2 bg-${getSeverityColor(report.severity)}`}></div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between mb-1">
                        <h4 className="font-medium truncate">{report.type}</h4>
                        <Badge variant={getStatusColor(report.status) as any}>
                          {report.status}
                        </Badge>
                      </div>
                      <p className="text-sm text-muted-foreground truncate">{report.location}</p>
                      <div className="flex items-center justify-between mt-2 text-xs text-muted-foreground">
                        <span>By {report.reporter}</span>
                        <span>{report.timestamp}</span>
                      </div>
                    </div>
                  </div>
                ))}

                <div className="pt-4">
                  <OceanButton variant="surface" className="w-full">
                    View All Reports
                  </OceanButton>
                </div>
              </OceanCardContent>
            </OceanCard>
          </div>

          <div className="space-y-6">
            <OceanCard>
              <OceanCardHeader>
                <OceanCardTitle>Quick Actions</OceanCardTitle>
              </OceanCardHeader>
              <OceanCardContent className="space-y-3">
                <>
                  <OceanButton onClick={() => navigate("/report")} size="sm" className="w-full">
                    <AlertTriangle className="h-5 w-5 mr-2" />
                    Report new hazard
                  </OceanButton>
                  <OceanButton onClick={() => navigate("/map")} variant="surface" className="w-full">
                    <MapPin className="h-4 w-4 mr-2" />
                    View Safety Map
                  </OceanButton>
                </>

                {userRole === 'volunteer' && (
                  <>
                    <OceanButton variant="success" className="w-full">
                      <CheckCircle className="h-4 w-4 mr-2" />
                      Review Pending Reports
                    </OceanButton>
                    <OceanButton variant="surface" className="w-full">
                      <Flag className="h-4 w-4 mr-2" />
                      Check Flagged Items
                    </OceanButton>
                  </>
                )}

                {userRole === 'official' && (
                  <>
                    <OceanButton variant="warning" className="w-full">
                      <BarChart3 className="h-4 w-4 mr-2" />
                      View Analytics
                    </OceanButton>
                    <OceanButton variant="surface" className="w-full">
                      <TrendingUp className="h-4 w-4 mr-2" />
                      Export Data
                    </OceanButton>
                  </>
                )}
              </OceanCardContent>
            </OceanCard>

            <OceanCard>
              <OceanCardHeader>
                <OceanCardTitle>Community Health</OceanCardTitle>
              </OceanCardHeader>
              <OceanCardContent className="space-y-4">
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Report Accuracy</span>
                    <span>94%</span>
                  </div>
                  <Progress value={94} className="h-2" />
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Response Time</span>
                    <span>Good</span>
                  </div>
                  <Progress value={78} className="h-2" />
                </div>

                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span>Active Contributors</span>
                    <span>156</span>
                  </div>
                  <Progress value={85} className="h-2" />
                </div>
              </OceanCardContent>
            </OceanCard>
          </div>
        </div>
      </div>
    </div>
  );
};

export default DashboardMain;