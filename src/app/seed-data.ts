// Seed demo accounts for testing
export function seedDemoAccounts() {
  const existingUsers = localStorage.getItem('ami_users');
  
  if (!existingUsers) {
    const demoUsers = [
      {
        id: 'admin-001',
        email: 'admin@ami.com',
        password: 'admin123',
        fullName: 'Admin User',
        role: 'admin',
        country: 'Nigeria',
        createdAt: new Date().toISOString(),
      },
      {
        id: 'artist-001',
        email: 'artist@ami.com',
        password: 'artist123',
        fullName: 'Kwame Mensah',
        role: 'artist',
        country: 'Ghana',
        stageName: 'K-Wave',
        region: 'West Africa',
        createdAt: new Date().toISOString(),
      },
      {
        id: 'voter-001',
        email: 'voter@ami.com',
        password: 'voter123',
        fullName: 'Amara Okafor',
        role: 'voter',
        country: 'Nigeria',
        createdAt: new Date().toISOString(),
      },
    ];

    localStorage.setItem('ami_users', JSON.stringify(demoUsers));
  }
}

// Call this when the app loads
seedDemoAccounts();
