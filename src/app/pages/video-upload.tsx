import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '../auth-context';
import { ChevronLeft, Upload, Link as LinkIcon, Check } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Input } from '../components/ui/input';
import { Label } from '../components/ui/label';
import { Textarea } from '../components/ui/textarea';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '../components/ui/select';
import { CATEGORIES, VideoSubmission } from '../types';

export function VideoUpload() {
  const navigate = useNavigate();
  const { user, isAuthenticated } = useAuth();
  const [uploadType, setUploadType] = useState<'upload' | 'youtube'>('youtube');
  const [submitted, setSubmitted] = useState(false);
  const [loading, setLoading] = useState(false);

  const [formData, setFormData] = useState({
    songTitle: '',
    category: '',
    levelOfEntry: '',
    releaseDate: '',
    description: '',
    videoUrl: '',
  });

  useEffect(() => {
    if (!isAuthenticated || user?.role !== 'artist') {
      navigate('/login');
    }
  }, [isAuthenticated, user, navigate]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    // Create submission
    const submission: VideoSubmission = {
      id: Math.random().toString(36).substr(2, 9),
      artistId: user?.id || '',
      artistName: user?.fullName || '',
      songTitle: formData.songTitle,
      videoUrl: formData.videoUrl,
      videoType: uploadType,
      category: formData.category,
      levelOfEntry: formData.levelOfEntry as 'National' | 'Regional' | 'Continental',
      releaseDate: formData.releaseDate,
      description: formData.description,
      status: 'under_review',
      submittedAt: new Date().toISOString(),
    };

    // Store in localStorage
    const submissions = JSON.parse(localStorage.getItem('ami_submissions') || '[]');
    submissions.push(submission);
    localStorage.setItem('ami_submissions', JSON.stringify(submissions));

    setTimeout(() => {
      setLoading(false);
      setSubmitted(true);
    }, 1000);
  };

  if (!user) return null;

  if (submitted) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center p-4">
        <div className="w-full max-w-2xl">
          <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-200 text-center">
            <div className="w-16 h-16 rounded-full bg-green-100 flex items-center justify-center mx-auto mb-6">
              <Check className="w-8 h-8 text-green-600" />
            </div>
            <h2 className="text-3xl font-bold mb-3" style={{ fontFamily: 'Raleway, sans-serif' }}>
              Submission Successful!
            </h2>
            <p className="text-muted-foreground mb-8 max-w-md mx-auto">
              Your music video has been submitted for review. Our admin team will review it within 48 hours and you'll be notified of the decision.
            </p>
            <div className="flex gap-3 justify-center">
              <Button
                variant="outline"
                onClick={() => navigate('/artist/upload')}
                className="rounded-xl"
              >
                Submit Another
              </Button>
              <Button
                onClick={() => navigate('/artist/dashboard')}
                className="rounded-xl bg-primary hover:bg-primary/90 text-white"
              >
                Back to Dashboard
              </Button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <button onClick={() => navigate('/')}>
              <img 
                src="/image/AMI_2026_Logo.png" 
                alt="AMI Awards" 
                className="h-10 object-contain cursor-pointer"
              />
            </button>
            <button
              onClick={() => navigate('/artist/dashboard')}
              className="flex items-center text-muted-foreground hover:text-foreground"
            >
              <ChevronLeft className="w-5 h-5 mr-1" />
              Back to Dashboard
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold mb-2" style={{ fontFamily: 'Raleway, sans-serif' }}>
            Submit Your Music Video
          </h1>
          <p className="text-muted-foreground">
            Fill in the details below to submit your video for nomination consideration.
          </p>
        </div>

        <div className="bg-white rounded-3xl p-8 shadow-sm border border-gray-200">
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Upload Type Selection */}
            <div className="space-y-3">
              <Label>Video Source</Label>
              <div className="grid grid-cols-2 gap-3">
                <button
                  type="button"
                  onClick={() => setUploadType('youtube')}
                  className={`p-4 rounded-2xl border-2 transition-all ${
                    uploadType === 'youtube'
                      ? 'border-primary bg-primary/5'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <LinkIcon className="w-6 h-6 mx-auto mb-2 text-primary" />
                  <div className="font-semibold">YouTube Link</div>
                  <div className="text-xs text-muted-foreground mt-1">Paste a YouTube URL</div>
                </button>
                <button
                  type="button"
                  onClick={() => setUploadType('upload')}
                  className={`p-4 rounded-2xl border-2 transition-all ${
                    uploadType === 'upload'
                      ? 'border-primary bg-primary/5'
                      : 'border-gray-200 hover:border-gray-300'
                  }`}
                >
                  <Upload className="w-6 h-6 mx-auto mb-2 text-primary" />
                  <div className="font-semibold">Upload File</div>
                  <div className="text-xs text-muted-foreground mt-1">Upload from device</div>
                </button>
              </div>
            </div>

            {/* Video URL/Upload */}
            {uploadType === 'youtube' ? (
              <div className="space-y-2">
                <Label htmlFor="videoUrl">YouTube URL</Label>
                <Input
                  id="videoUrl"
                  type="url"
                  placeholder="https://www.youtube.com/watch?v=..."
                  value={formData.videoUrl}
                  onChange={(e) => setFormData({ ...formData, videoUrl: e.target.value })}
                  required
                  className="h-11 rounded-xl"
                />
              </div>
            ) : (
              <div className="space-y-2">
                <Label>Upload Video File</Label>
                <div className="border-2 border-dashed border-gray-300 rounded-2xl p-8 text-center hover:border-primary transition-colors cursor-pointer">
                  <Upload className="w-10 h-10 mx-auto mb-3 text-muted-foreground" />
                  <div className="font-semibold mb-1">Click to upload or drag and drop</div>
                  <div className="text-sm text-muted-foreground">MP4, MOV, AVI (max 500MB)</div>
                </div>
              </div>
            )}

            {/* Song Title */}
            <div className="space-y-2">
              <Label htmlFor="songTitle">Song Title</Label>
              <Input
                id="songTitle"
                placeholder="Enter your song title"
                value={formData.songTitle}
                onChange={(e) => setFormData({ ...formData, songTitle: e.target.value })}
                required
                className="h-11 rounded-xl"
              />
            </div>

            {/* Level of Entry */}
            <div className="space-y-2">
              <Label htmlFor="levelOfEntry">Level of entry</Label>
              <Select value={formData.levelOfEntry} onValueChange={(value) => setFormData({ ...formData, levelOfEntry: value })}>
                <SelectTrigger className="h-11 rounded-xl">
                  <SelectValue placeholder="Select level of entry" />
                </SelectTrigger>
                <SelectContent>
                  <SelectItem value="National">National</SelectItem>
                  <SelectItem value="Regional">Regional</SelectItem>
                  <SelectItem value="Continental">Continental</SelectItem>
                </SelectContent>
              </Select>
            </div>

            {/* Category */}
            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Select value={formData.category} onValueChange={(value) => setFormData({ ...formData, category: value })}>
                <SelectTrigger className="h-11 rounded-xl">
                  <SelectValue placeholder="Select a category" />
                </SelectTrigger>
                <SelectContent>
                  {CATEGORIES.map((cat) => (
                    <SelectItem key={cat.id} value={cat.id}>
                      {cat.name}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
            </div>

            {/* Release Date */}
            <div className="space-y-2">
              <Label htmlFor="releaseDate">Release Date</Label>
              <Input
                id="releaseDate"
                type="date"
                value={formData.releaseDate}
                onChange={(e) => setFormData({ ...formData, releaseDate: e.target.value })}
                required
                className="h-11 rounded-xl"
              />
            </div>

            {/* Description */}
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea
                id="description"
                placeholder="Tell us about your song and video..."
                value={formData.description}
                onChange={(e) => setFormData({ ...formData, description: e.target.value })}
                required
                className="rounded-xl min-h-32"
              />
            </div>

            {/* Submit Button */}
            <div className="pt-4">
              <Button
                type="submit"
                disabled={loading}
                className="w-full h-12 rounded-xl bg-primary hover:bg-primary/90 text-white"
              >
                {loading ? 'Submitting...' : 'Submit for Review'}
              </Button>
            </div>
          </form>
        </div>

        {/* Info Box */}
        <div className="mt-6 bg-blue-50 border border-blue-200 rounded-2xl p-6">
          <h4 className="font-semibold mb-2">Submission Guidelines</h4>
          <ul className="space-y-1 text-sm text-muted-foreground">
            <li>• Video must be released within the current award season</li>
            <li>• Ensure all content rights are cleared for public display</li>
            <li>• Videos will be reviewed within 48 hours</li>
            <li>• You'll receive an email notification once reviewed</li>
          </ul>
        </div>
      </main>
    </div>
  );
}
