// Mock user directory. In a real app this would live behind an API.
// Each profile carries the data the screens render, so login "brings the
// right info" depending on the role.
export const USERS = [
  {
    email: 'admin@alexandria.com',
    password: 'admin123',
    role: 'admin',
    name: 'Elias Stirling',
    title: 'Global Admin',
    id: 'AD-EXEC-001',
    department: 'Curation & Fleet Strategy',
    clearance: 'Level 5 (Unrestricted)',
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuCW2j7gmALfk9Kmw5zpTIXAR24FQRP1GgQ_DMa-EnMfDPOjMwGXHOzprmYrMLGF5G6rixhLSqN1gOvEjzkVAqDJwn6Cca0MBUFyoeytkfnkat-QvQ3OVLxmxolklTzbck-mz98uGAGovNkqEpmIFOExg4KzZ66X8v1BAaXFX-xYFjEv43Efg2Rrb3nh5k9uCvodacF2hZ2T53DpbpdUdKsiS_qJGyH92nQUXZ1wi9NahTBwmnbPgocp9w',
  },
  {
    email: 'julian@alexandria.com',
    password: 'curator123',
    role: 'curator',
    name: 'Julian Vance',
    title: 'Curator Tier',
    phone: '+1 (555) 019-8234',
    memberSince: 2021,
    avatar:
      'https://lh3.googleusercontent.com/aida-public/AB6AXuBEm3LU9xYR5qpMw1203QXxv2yIqyi4DtacLgMbcIeBiD4kGbnbS_dTE-AipqlRnqkdBqby6soLB7_kt3jRK6X5NpREB4m9iCAcpf_RxuCMqOaJMgHDsLWZCs7AtQgqWElJqjyOmmTnNXgdVPzHleONPhh0-XSSzoQZZHrp5xxJMZn_wOI9PSI_UpPa5a2NCjvd_IIlGM7EX6OFJ3WpNb4svM9RUvMRvRJjq9Mj82-vEpHCCYxYg-Op9A',
  },
]

// Where each role lands right after signing in.
export function roleHome(role) {
  return role === 'admin' ? '/admin/control' : '/tienda'
}

export function findUser(email, password) {
  const e = String(email || '').trim().toLowerCase()
  return USERS.find((u) => u.email === e && u.password === password) || null
}
