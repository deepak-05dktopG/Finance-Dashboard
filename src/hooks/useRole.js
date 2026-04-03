/**
 * Custom hook for managing user roles (viewer/admin)
 * Handles role switching and persistence
 */

import { useState, useEffect, useCallback } from 'react';
import { saveRole, loadRole } from '../utils/storageUtils';

export function useRole() {
  const [role, setRoleState] = useState('viewer');

  // Load role from localStorage on mount
  useEffect(() => {
    const savedRole = loadRole();
    setRoleState(savedRole);
  }, []);

  /**
   * Switch between 'viewer' and 'admin' roles
   */
  const setRole = useCallback((newRole) => {
    if (['viewer', 'admin'].includes(newRole)) {
      setRoleState(newRole);
      saveRole(newRole);
    }
  }, []);

  /**
   * Toggle between viewer and admin
   */
  const toggleRole = useCallback(() => {
    const newRole = role === 'viewer' ? 'admin' : 'viewer';
    setRole(newRole);
  }, [role, setRole]);

  /**
   * Check if current role is admin
   */
  const isAdmin = role === 'admin';

  /**
   * Check if current role is viewer
   */
  const isViewer = role === 'viewer';

  return {
    role,
    setRole,
    toggleRole,
    isAdmin,
    isViewer
  };
}
