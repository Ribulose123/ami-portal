import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '../auth-context';
import { LogOut, Clock } from 'lucide-react';
import { Button } from '../components/ui/button';

export function VoterDashboard() {
  const navigate = useNavigate();
  const { user, logout, isAuthenticated } = useAuth();

  useEffect(() => {
    if (!isAuthenticated || user?.role !== 'voter') {
      navigate('/login');
    }
  }, [isAuthenticated, user, navigate]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) return null;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button onClick={() => navigate('/')}>
              <img 
                src="/image/AMI_2026_Logo.png" 
                alt="AMI Awards" 
                className="h-10 object-contain cursor-pointer"
              />
            </button>
            <Button
              variant="ghost"
              onClick={handleLogout}
              className="rounded-xl"
            >
              <LogOut className="w-4 h-4 mr-2" />
              Logout
            </Button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome Section */}
        <div className="bg-gradient-to-br from-primary/10 via-white to-accent/10 rounded-3xl p-8 mb-8 border border-gray-200">
          <h2 className="text-3xl font-bold mb-2" style={{ fontFamily: 'Raleway, sans-serif' }}>
            Welcome back, {user.fullName}!
          </h2>
          <p className="text-muted-foreground">
            {user.country} · Voter
          </p>
        </div>

        {/* Voting Status Banner */}
        <div className="bg-white rounded-3xl p-8 border border-gray-200 shadow-sm">
          <div className="flex items-start gap-6">
            <div className="w-14 h-14 rounded-2xl bg-amber-100 flex items-center justify-center flex-shrink-0">
              <Clock className="w-7 h-7 text-amber-600" />
            </div>
            <div className="flex-1">
              <h3 className="text-xl font-bold mb-2" style={{ fontFamily: 'Raleway, sans-serif' }}>
                Voting Opens Soon
              </h3>
              <p className="text-muted-foreground mb-4">
                The voting period for this season has not yet started. You will be able to vote for your favorite artists once voting opens. We'll notify you when it's time!
              </p>
              <div className="inline-flex items-center gap-2 text-sm font-semibold text-primary bg-primary/10 px-4 py-2 rounded-xl">
                Status: Upcoming
              </div>
            </div>
          </div>
        </div>

        {/* Info Cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-6">
          <div className="bg-white rounded-2xl p-6 border border-gray-200">
            <div className="text-3xl font-bold mb-1" style={{ fontFamily: 'Raleway, sans-serif' }}>
              6
            </div>
            <div className="text-sm text-muted-foreground">Award Categories</div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-gray-200">
            <div className="text-3xl font-bold mb-1" style={{ fontFamily: 'Raleway, sans-serif' }}>
              54
            </div>
            <div className="text-sm text-muted-foreground">African Countries</div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-gray-200">
            <div className="text-3xl font-bold mb-1" style={{ fontFamily: 'Raleway, sans-serif' }}>
              5
            </div>
            <div className="text-sm text-muted-foreground">African Regions</div>
          </div>
        </div>

        {/* What's Next */}
        <div className="bg-white rounded-3xl p-8 border border-gray-200 mt-6">
          <h3 className="text-xl font-bold mb-4" style={{ fontFamily: 'Raleway, sans-serif' }}>
            What happens next?
          </h3>
          <div className="space-y-4">
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 font-semibold text-primary text-sm">
                1
              </div>
              <div>
                <div className="font-semibold mb-1">Artists submit their videos</div>
                <div className="text-sm text-muted-foreground">
                  Artists across Africa are currently submitting their music videos for nomination.
                </div>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 font-semibold text-primary text-sm">
                2
              </div>
              <div>
                <div className="font-semibold mb-1">Admin reviews submissions</div>
                <div className="text-sm text-muted-foreground">
                  Our team reviews all submissions to ensure quality and eligibility.
                </div>
              </div>
            </div>
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 font-semibold text-primary text-sm">
                3
              </div>
              <div>
                <div className="font-semibold mb-1">Voting opens</div>
                <div className="text-sm text-muted-foreground">
                  Once submissions are approved, voting will open and you can support your favorites!
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
    </div>
  );
}
