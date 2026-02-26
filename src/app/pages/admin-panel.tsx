import { useEffect, useState } from 'react';
import { useNavigate } from 'react-router';
import { useAuth } from '../auth-context';
import { LogOut, Check, X, Eye, DollarSign, Users, Video, TrendingUp } from 'lucide-react';
import { Button } from '../components/ui/button';
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from '../components/ui/table';
import { Badge } from '../components/ui/badge';
import { VideoSubmission } from '../types';

export function AdminPanel() {
  const navigate = useNavigate();
  const { user, logout, isAuthenticated } = useAuth();
  const [submissions, setSubmissions] = useState<VideoSubmission[]>([]);
  const [selectedSubmission, setSelectedSubmission] = useState<VideoSubmission | null>(null);

  useEffect(() => {
    if (!isAuthenticated || user?.role !== 'admin') {
      navigate('/login');
    }

    // Load submissions
    const stored = JSON.parse(localStorage.getItem('ami_submissions') || '[]');
    setSubmissions(stored);
  }, [isAuthenticated, user, navigate]);

  const handleApprove = (id: string) => {
    const updated = submissions.map((s) =>
      s.id === id ? { ...s, status: 'approved' as const, reviewedAt: new Date().toISOString() } : s
    );
    setSubmissions(updated);
    localStorage.setItem('ami_submissions', JSON.stringify(updated));
    setSelectedSubmission(null);
  };

  const handleReject = (id: string) => {
    const updated = submissions.map((s) =>
      s.id === id ? { ...s, status: 'rejected' as const, reviewedAt: new Date().toISOString() } : s
    );
    setSubmissions(updated);
    localStorage.setItem('ami_submissions', JSON.stringify(updated));
    setSelectedSubmission(null);
  };

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  if (!user) return null;

  const pendingCount = submissions.filter((s) => s.status === 'under_review').length;
  const approvedCount = submissions.filter((s) => s.status === 'approved').length;
  const rejectedCount = submissions.filter((s) => s.status === 'rejected').length;

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-4">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <button onClick={() => navigate('/')}>
                <img 
                  src="/image/AMI_2026_Logo.png" 
                  alt="AMI Awards" 
                  className="h-10 object-contain cursor-pointer"
                />
              </button>
              <div>
                
                <p className="text-sm text-muted-foreground">Content Management Dashboard</p>
              </div>
            </div>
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
        {/* Stats Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-2xl p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-blue-100 flex items-center justify-center">
                <DollarSign className="w-5 h-5 text-blue-600" />
              </div>
            </div>
            <div className="text-2xl font-bold mb-1" style={{ fontFamily: 'Raleway, sans-serif' }}>
              $0
            </div>
            <div className="text-sm text-muted-foreground">Total Revenue</div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-purple-100 flex items-center justify-center">
                <Users className="w-5 h-5 text-purple-600" />
              </div>
            </div>
            <div className="text-2xl font-bold mb-1" style={{ fontFamily: 'Raleway, sans-serif' }}>
              0
            </div>
            <div className="text-sm text-muted-foreground">Total Votes Cast</div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center">
                <Video className="w-5 h-5 text-amber-600" />
              </div>
            </div>
            <div className="text-2xl font-bold mb-1" style={{ fontFamily: 'Raleway, sans-serif' }}>
              {submissions.length}
            </div>
            <div className="text-sm text-muted-foreground">Total Submissions</div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-gray-200">
            <div className="flex items-center justify-between mb-3">
              <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center">
                <TrendingUp className="w-5 h-5 text-red-600" />
              </div>
            </div>
            <div className="text-2xl font-bold mb-1" style={{ fontFamily: 'Raleway, sans-serif' }}>
              {pendingCount}
            </div>
            <div className="text-sm text-muted-foreground">Pending Review</div>
          </div>
        </div>

        {/* Submissions Table */}
        <div className="bg-white rounded-3xl border border-gray-200 overflow-hidden">
          <div className="p-6 border-b border-gray-200">
            <h2 className="text-xl font-bold" style={{ fontFamily: 'Raleway, sans-serif' }}>
              Video Submissions
            </h2>
            <p className="text-sm text-muted-foreground mt-1">
              Review and manage artist video submissions
            </p>
          </div>

          {submissions.length === 0 ? (
            <div className="p-12 text-center">
              <Video className="w-12 h-12 mx-auto mb-4 text-muted-foreground" />
              <h3 className="font-semibold mb-1">No submissions yet</h3>
              <p className="text-sm text-muted-foreground">
                Video submissions from artists will appear here for review.
              </p>
            </div>
          ) : (
            <div className="overflow-x-auto">
              <Table>
                <TableHeader>
                  <TableRow>
                    <TableHead>Artist</TableHead>
                    <TableHead>Song Title</TableHead>
                    <TableHead>Category</TableHead>
                    <TableHead>Level of Entry</TableHead>
                    <TableHead>Status</TableHead>
                    <TableHead>Submitted</TableHead>
                    <TableHead className="text-right">Actions</TableHead>
                  </TableRow>
                </TableHeader>
                <TableBody>
                  {submissions.map((submission) => (
                    <TableRow key={submission.id}>
                      <TableCell className="font-medium">{submission.artistName}</TableCell>
                      <TableCell>{submission.songTitle}</TableCell>
                      <TableCell className="capitalize">
                        {submission.category.replace(/-/g, ' ')}
                      </TableCell>
                      <TableCell>
                        {submission.levelOfEntry}
                      </TableCell>
                      <TableCell>
                        {submission.status === 'under_review' && (
                          <Badge variant="secondary" className="bg-amber-100 text-amber-700 hover:bg-amber-100">
                            Under Review
                          </Badge>
                        )}
                        {submission.status === 'approved' && (
                          <Badge variant="secondary" className="bg-green-100 text-green-700 hover:bg-green-100">
                            Approved
                          </Badge>
                        )}
                        {submission.status === 'rejected' && (
                          <Badge variant="secondary" className="bg-red-100 text-red-700 hover:bg-red-100">
                            Rejected
                          </Badge>
                        )}
                      </TableCell>
                      <TableCell>
                        {new Date(submission.submittedAt).toLocaleDateString()}
                      </TableCell>
                      <TableCell className="text-right">
                        <div className="flex items-center justify-end gap-2">
                          <Button
                            variant="ghost"
                            size="sm"
                            onClick={() => setSelectedSubmission(submission)}
                            className="rounded-lg"
                          >
                            <Eye className="w-4 h-4" />
                          </Button>
                          {submission.status === 'under_review' && (
                            <>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleApprove(submission.id)}
                                className="rounded-lg text-green-600 hover:text-green-700 hover:bg-green-50"
                              >
                                <Check className="w-4 h-4" />
                              </Button>
                              <Button
                                variant="ghost"
                                size="sm"
                                onClick={() => handleReject(submission.id)}
                                className="rounded-lg text-red-600 hover:text-red-700 hover:bg-red-50"
                              >
                                <X className="w-4 h-4" />
                              </Button>
                            </>
                          )}
                        </div>
                      </TableCell>
                    </TableRow>
                  ))}
                </TableBody>
              </Table>
            </div>
          )}
        </div>

        {/* Summary Cards */}
        <div className="grid md:grid-cols-3 gap-6 mt-6">
          <div className="bg-white rounded-2xl p-6 border border-gray-200">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-amber-100 flex items-center justify-center">
                <svg className="w-5 h-5 text-amber-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 8v4l3 3m6-3a9 9 0 11-18 0 9 9 0 0118 0z" />
                </svg>
              </div>
              <div className="text-2xl font-bold" style={{ fontFamily: 'Raleway, sans-serif' }}>
                {pendingCount}
              </div>
            </div>
            <div className="text-sm text-muted-foreground">Pending Review</div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-gray-200">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-green-100 flex items-center justify-center">
                <Check className="w-5 h-5 text-green-600" />
              </div>
              <div className="text-2xl font-bold" style={{ fontFamily: 'Raleway, sans-serif' }}>
                {approvedCount}
              </div>
            </div>
            <div className="text-sm text-muted-foreground">Approved</div>
          </div>

          <div className="bg-white rounded-2xl p-6 border border-gray-200">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 rounded-xl bg-red-100 flex items-center justify-center">
                <X className="w-5 h-5 text-red-600" />
              </div>
              <div className="text-2xl font-bold" style={{ fontFamily: 'Raleway, sans-serif' }}>
                {rejectedCount}
              </div>
            </div>
            <div className="text-sm text-muted-foreground">Rejected</div>
          </div>
        </div>
      </main>

      {/* Detail Modal */}
      {selectedSubmission && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center p-4 z-50">
          <div className="bg-white rounded-3xl max-w-2xl w-full max-h-[90vh] overflow-y-auto">
            <div className="p-6 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="text-xl font-bold" style={{ fontFamily: 'Raleway, sans-serif' }}>
                  Submission Details
                </h3>
                <Button
                  variant="ghost"
                  size="sm"
                  onClick={() => setSelectedSubmission(null)}
                  className="rounded-lg"
                >
                  <X className="w-5 h-5" />
                </Button>
              </div>
            </div>

            <div className="p-6 space-y-4">
              <div>
                <div className="text-sm font-semibold text-muted-foreground mb-1">Artist Name</div>
                <div className="text-lg">{selectedSubmission.artistName}</div>
              </div>

              <div>
                <div className="text-sm font-semibold text-muted-foreground mb-1">Song Title</div>
                <div className="text-lg">{selectedSubmission.songTitle}</div>
              </div>

              <div>
                <div className="text-sm font-semibold text-muted-foreground mb-1">Category</div>
                <div className="capitalize">{selectedSubmission.category.replace(/-/g, ' ')}</div>
              </div>

              <div>
                <div className="text-sm font-semibold text-muted-foreground mb-1">Level of Entry</div>
                <div>{selectedSubmission.levelOfEntry}</div>
              </div>

              <div>
                <div className="text-sm font-semibold text-muted-foreground mb-1">Release Date</div>
                <div>{new Date(selectedSubmission.releaseDate).toLocaleDateString()}</div>
              </div>

              <div>
                <div className="text-sm font-semibold text-muted-foreground mb-1">Description</div>
                <div className="text-muted-foreground">{selectedSubmission.description}</div>
              </div>

              <div>
                <div className="text-sm font-semibold text-muted-foreground mb-1">Video URL</div>
                <a
                  href={selectedSubmission.videoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-primary hover:underline break-all"
                >
                  {selectedSubmission.videoUrl}
                </a>
              </div>

              <div>
                <div className="text-sm font-semibold text-muted-foreground mb-1">Status</div>
                <div className="capitalize">{selectedSubmission.status.replace(/_/g, ' ')}</div>
              </div>

              {selectedSubmission.status === 'under_review' && (
                <div className="flex gap-3 pt-4">
                  <Button
                    onClick={() => handleReject(selectedSubmission.id)}
                    variant="outline"
                    className="flex-1 rounded-xl"
                  >
                    <X className="w-4 h-4 mr-2" />
                    Reject
                  </Button>
                  <Button
                    onClick={() => handleApprove(selectedSubmission.id)}
                    className="flex-1 rounded-xl bg-primary hover:bg-primary/90 text-white"
                  >
                    <Check className="w-4 h-4 mr-2" />
                    Approve
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
