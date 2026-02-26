import { useState } from 'react';
import { useNavigate } from 'react-router';
import { ChevronLeft, Check } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';

export function ForgotPassword() {
  const navigate = useNavigate();
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Simulate API call
    setTimeout(() => {
      setSubmitted(true);
      setLoading(false);
    }, 1000);
  };

  if (submitted) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-red-50 flex items-center justify-center p-4">
        <div className="w-full max-w-md">
          <div className="text-center mb-8">
            <button onClick={() => navigate('/')} className="block mx-auto mb-4">
              <img 
                src="/image/AMI_2026_Logo.png" 
                alt="AMI Awards" 
                className="h-16 mx-auto object-contain cursor-pointer"
              />
            </button>
          </div>

          <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-200 text-center">
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
              <Check className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-2xl font-bold mb-3" style={{ fontFamily: 'Raleway, sans-serif' }}>
              Check Your Email
            </h2>
            <p className="text-muted-foreground mb-6">
              We've sent password reset instructions to <strong>{email}</strong>
            </p>
            <Button
              onClick={() => navigate('/login')}
              className="w-full h-11 rounded-xl bg-primary hover:bg-primary/90 text-white"
            >
              Back to Sign In
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 via-white to-red-50 flex items-center justify-center p-4">
      <div className="w-full max-w-md">
        <div className="text-center mb-8">
          <button onClick={() => navigate('/')} className="block mx-auto mb-4">
            <img 
              src="/image/AMI_2026_Logo.png" 
              alt="AMI Awards" 
              className="h-16 mx-auto object-contain cursor-pointer"
            />
          </button>
          <p className="text-muted-foreground">Reset your password</p>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-200">
          <button
            onClick={() => navigate('/login')}
            className="flex items-center text-sm text-muted-foreground hover:text-foreground mb-6"
          >
            <ChevronLeft className="w-4 h-4 mr-1" />
            Back to sign in
          </button>

          <h2 className="text-xl font-bold mb-2" style={{ fontFamily: 'Raleway, sans-serif' }}>
            Forgot Password?
          </h2>
          <p className="text-sm text-muted-foreground mb-6">
            Enter your email address and we'll send you instructions to reset your password.
          </p>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="space-y-2">
              <Label htmlFor="email">Email</Label>
              <Input
                id="email"
                type="email"
                placeholder="you@example.com"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                className="h-11 rounded-xl"
              />
            </div>

            <Button
              type="submit"
              disabled={loading}
              className="w-full h-11 rounded-xl bg-primary hover:bg-primary/90 text-white"
            >
              {loading ? 'Sending...' : 'Send Reset Instructions'}
            </Button>
          </form>
        </div>
      </div>
    </div>
  );
}
