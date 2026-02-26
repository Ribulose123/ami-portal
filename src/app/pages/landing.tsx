import { useNavigate } from 'react-router';
import { User, Music, Award, LogIn } from 'lucide-react';
import { Button } from '../components/ui/button';

export function Landing() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-red-50">
      {/* Header */}
      <header className="container mx-auto px-4 py-6">
        <div className="flex items-center justify-between">
          <button onClick={() => navigate('/')}>
            <img 
              src="/image/AMI_2026_Logo.png" 
              alt="AMI Awards" 
              className="h-10 object-contain cursor-pointer"
            />
          </button>
          <div className="flex gap-4">
            <Button
              variant="ghost"
              onClick={() => navigate('/login')}
              className="flex items-center gap-2"
            >
              <LogIn className="w-4 h-4" />
              Sign In
            </Button>
            <Button
              onClick={() => navigate('/role-selection')}
              className="bg-primary hover:bg-primary/90"
            >
              Get Started
            </Button>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="container mx-auto px-4 py-20 text-center">
        <h2 className="text-6xl font-bold mb-6" style={{ fontFamily: 'Raleway, sans-serif', letterSpacing: '-0.02em' }}>
          Vote. Nominate. Celebrate
          <br />
          <span className="text-primary">African Excellence</span>
        </h2>
        <p className="text-xl text-muted-foreground mb-10 max-w-2xl mx-auto">
          Join the AMI Awards platform to support African artists, vote for your favorites, and showcase your talent across Pan-Africa.
        </p>
        <div className="flex gap-4 justify-center">
          <Button
            size="lg"
            onClick={() => navigate('/role-selection')}
            className="bg-primary hover:bg-primary/90 text-lg px-8 py-6"
          >
            Get Started
          </Button>
          <Button
            size="lg"
            variant="outline"
            onClick={() => navigate('/login')}
            className="text-lg px-8 py-6"
          >
            Sign In
          </Button>
        </div>
      </section>

      {/* Features Section */}
      <section className="container mx-auto px-4 py-20">
        <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
          {/* Voter Feature */}
          <div className="bg-white rounded-3xl p-8 border border-gray-200 hover:shadow-xl transition-shadow">
            <div className="w-14 h-14 rounded-2xl bg-primary/10 flex items-center justify-center mb-6">
              <User className="w-7 h-7 text-primary" />
            </div>
            <h3 className="text-2xl font-bold mb-3" style={{ fontFamily: 'Raleway, sans-serif' }}>
              Vote for Artists
            </h3>
            <p className="text-muted-foreground mb-6">
              Support your favorite African artists by voting in various categories. Your vote matters in celebrating excellence!
            </p>
            <Button
              variant="ghost"
              onClick={() => navigate('/role-selection')}
              className="text-primary"
            >
              Register as Voter →
            </Button>
          </div>

          {/* Artist Feature */}
          <div className="bg-white rounded-3xl p-8 border border-gray-200 hover:shadow-xl transition-shadow">
            <div className="w-14 h-14 rounded-2xl bg-accent/10 flex items-center justify-center mb-6">
              <Music className="w-7 h-7 text-accent" />
            </div>
            <h3 className="text-2xl font-bold mb-3" style={{ fontFamily: 'Raleway, sans-serif' }}>
              Showcase Talent
            </h3>
            <p className="text-muted-foreground mb-6">
              Submit your music videos and compete for recognition across Pan-Africa. Showcase your talent to the world!
            </p>
            <Button
              variant="ghost"
              onClick={() => navigate('/role-selection')}
              className="text-accent"
            >
              Register as Artist →
            </Button>
          </div>

          {/* Awards Feature */}
          <div className="bg-white rounded-3xl p-8 border border-gray-200 hover:shadow-xl transition-shadow">
            <div className="w-14 h-14 rounded-2xl bg-yellow-100 flex items-center justify-center mb-6">
              <Award className="w-7 h-7 text-yellow-600" />
            </div>
            <h3 className="text-2xl font-bold mb-3" style={{ fontFamily: 'Raleway, sans-serif' }}>
              Celebrate Excellence
            </h3>
            <p className="text-muted-foreground mb-6">
              Be part of the most prestigious African music awards. Recognize and celebrate the best in African music.
            </p>
            <Button
              variant="ghost"
              onClick={() => navigate('/role-selection')}
              className="text-yellow-600"
            >
              Learn More →
            </Button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="container mx-auto px-4 py-12 text-center border-t border-gray-200">
        <p className="text-muted-foreground">
          Already have an account?{' '}
          <button
            onClick={() => navigate('/login')}
            className="text-primary font-semibold hover:underline"
          >
            Sign In
          </button>
        </p>
      </footer>
    </div>
  );
}

