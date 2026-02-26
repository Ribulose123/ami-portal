import { useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '../auth-context';
import { LogOut, Upload, Music, MapPin, Award } from 'lucide-react';
import { Button } from '../components/ui/button';

export function ArtistDashboard() {
  const navigate = useNavigate();
  const { user, logout, isAuthenticated } = useAuth();

  useEffect(() => {
    if (!isAuthenticated || user?.role !== 'artist') {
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
        <div className="bg-gradient-to-br from-accent/10 via-white to-primary/10 rounded-3xl p-8 mb-8 border border-gray-200">
          <div className="flex items-start justify-between">
            <div>
              <h2 className="text-3xl font-bold mb-2" style={{ fontFamily: 'Raleway, sans-serif' }}>
                Welcome, {user.fullName}!
              </h2>
              <div className="flex items-center gap-4 text-muted-foreground">
                <div className="flex items-center gap-1">
                  <MapPin className="w-4 h-4" />
                  {user.country}
                </div>
                <div className="flex items-center gap-1">
                  <Music className="w-4 h-4" />
                  Artist
                </div>
              </div>
            </div>
            <Button
              onClick={() => navigate('/artist/upload')}
              className="rounded-xl bg-primary hover:bg-primary/90 text-white"
            >
              <Upload className="w-4 h-4 mr-2" />
              Upload Video
            </Button>
          </div>
        </div>

        {/* Stats Cards */}
        <div className="grid md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 border border-gray-200">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center">
                <Music className="w-5 h-5 text-primary" />
              </div>
              <div className="text-2xl font-bold" style={{ fontFamily: 'Raleway, sans-serif' }}>
                0
              </div>
            </div>
            <div className="text-sm text-muted-foreground">Submissions</div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-gray-200">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
                <Award className="w-5 h-5 text-green-600" />
              </div>
              <div className="text-2xl font-bold" style={{ fontFamily: 'Raleway, sans-serif' }}>
                0
              </div>
            </div>
            <div className="text-sm text-muted-foreground">Approved</div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-gray-200">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center">
                <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="text-2xl font-bold" style={{ fontFamily: 'Raleway, sans-serif' }}>
                0
              </div>
            </div>
            <div className="text-sm text-muted-foreground">Under Review</div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-gray-200">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center">
                <svg className="w-5 h-5 text-purple-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                </svg>
              </div>
              <div className="text-2xl font-bold" style={{ fontFamily: 'Raleway, sans-serif' }}>
                0
              </div>
            </div>
            <div className="text-sm text-muted-foreground">Total Votes</div>
          </div>
        </div>

        {/* Get Started Section */}
        <div className="bg-white rounded-3xl p-8 border border-gray-200">
          <h3 className="text-xl font-bold mb-6" style={{ fontFamily: 'Raleway, sans-serif' }}>
            Get Started with Your Submission
          </h3>
          
          <div className="space-y-6">
            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 font-semibold text-primary text-sm">
                1
              </div>
              <div>
                <div className="font-semibold mb-1">Upload your music video</div>
                <div className="text-sm text-muted-foreground">
                  Click the "Upload Video" button to submit your music video or provide a YouTube link.
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 font-semibold text-primary text-sm">
                2
              </div>
              <div>
                <div className="font-semibold mb-1">Fill in the details</div>
                <div className="text-sm text-muted-foreground">
                  Provide information about your song, category, and release date.
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 font-semibold text-primary text-sm">
                3
              </div>
              <div>
                <div className="font-semibold mb-1">Wait for approval</div>
                <div className="text-sm text-muted-foreground">
                  Our admin team will review your submission within 48 hours.
                </div>
              </div>
            </div>

            <div className="flex gap-4">
              <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center flex-shrink-0 font-semibold text-primary text-sm">
                4
              </div>
              <div>
                <div className="font-semibold mb-1">Start competing</div>
                <div className="text-sm text-muted-foreground">
                  Once approved, fans can vote for you when voting opens!
                </div>
              </div>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-gray-200">
            <Button
              onClick={() => navigate('/artist/upload')}
              className="rounded-xl bg-primary hover:bg-primary/90 text-white"
              size="lg"
            >
              <Upload className="w-4 h-4 mr-2" />
              Upload Your First Video
            </Button>
          </div>
        </div>
      </main>
    </div>
  );
}
