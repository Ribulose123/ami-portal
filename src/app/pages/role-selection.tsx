import { useNavigate } from 'react-router';
import { User, Music } from 'lucide-react';

export function RoleSelection() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-red-50 flex items-center justify-center p-4">
      <div className="w-full max-w-4xl">
        {/* Logo & Header */}
        <div className="text-center mb-12">
          <button onClick={() => navigate('/')} className="block mx-auto mb-4">
            <img 
              src="/image/AMI_2026_Logo.png" 
              alt="AMI Awards" 
              className="h-20 mx-auto object-contain cursor-pointer"
            />
          </button>
          <p className="text-lg text-muted-foreground">Vote. Nominate. Celebrate African Excellence.</p>
        </div>

        {/* Role Cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Voter Card */}
          <button
            onClick={() => navigate('/signup?role=voter')}
            className="group relative bg-white rounded-3xl p-8 border border-gray-200 hover:border-primary/50 hover:shadow-xl transition-all duration-300 text-left"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative">
              <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <User className="w-7 h-7 text-primary" />
              </div>
              <h2 className="text-2xl font-bold mb-3" style={{ fontFamily: 'Raleway, sans-serif' }}>
                Register as Voter
              </h2>
              <p className="text-muted-foreground mb-6">
                Support your favorite African artists by voting in various categories. Your vote matters!
              </p>
              <div className="inline-flex items-center text-primary font-semibold">
                Get Started
                <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </button>

          {/* Artist Card */}
          <button
            onClick={() => navigate('/signup?role=artist')}
            className="group relative bg-white rounded-3xl p-8 border border-gray-200 hover:border-accent/50 hover:shadow-xl transition-all duration-300 text-left"
          >
            <div className="absolute inset-0 bg-gradient-to-br from-accent/5 to-transparent rounded-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
            <div className="relative">
              <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center mb-6 group-hover:scale-110 transition-transform">
                <Music className="w-7 h-7 text-accent" />
              </div>
              <h2 className="text-2xl font-bold mb-3" style={{ fontFamily: 'Raleway, sans-serif' }}>
                Register as Artist
              </h2>
              <p className="text-muted-foreground mb-6">
                Submit your music videos and compete for recognition across Pan-Africa. Showcase your talent!
              </p>
              <div className="inline-flex items-center text-accent font-semibold">
                Get Started
                <svg className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                </svg>
              </div>
            </div>
          </button>
        </div>

        {/* Footer Link */}
        <div className="text-center mt-8">
          <p className="text-muted-foreground">
            Already have an account?{' '}
            <button
              onClick={() => navigate('/login')}
              className="text-primary font-semibold hover:underline"
            >
              Sign In
            </button>
          </p>
        </div>
      </div>
    </div>
  );
}
