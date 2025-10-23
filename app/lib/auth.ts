export type UserRole = 'guest' | 'user' | 'admin';

export interface User {
  id: string;
  name: string;
  role: UserRole;
}

// Mock current user - Change role to test different permissions
// Try: 'admin', 'user', or 'guest'
export const getCurrentUser = (): User => {
  return {
    id: '1',
    name: 'John Doe',
    role: 'admin', // Change this to 'user' or 'guest' to test
  };
};

// RBAC Guard functions
export const hasRole = (requiredRole: UserRole): boolean => {
  const user = getCurrentUser();
  
  const roleHierarchy: Record<UserRole, number> = {
    guest: 0,
    user: 1,
    admin: 2,
  };
  
  return roleHierarchy[user.role] >= roleHierarchy[requiredRole];
};

export const isAdmin = (): boolean => {
  return getCurrentUser().role === 'admin';
};

export const isUser = (): boolean => {
  const role = getCurrentUser().role;
  return role === 'user' || role === 'admin';
};