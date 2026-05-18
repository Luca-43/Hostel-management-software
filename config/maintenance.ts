/**
 * maintenance.ts — Configuration for maintenance mode
 * 
 * Set MAINTENANCE_MODE to true to enable maintenance page for all users
 * Set to false to disable and use the application normally
 */

export const MAINTENANCE_MODE = true;

export const maintenanceConfig = {
  enabled: MAINTENANCE_MODE,
  message: 'Our hostel management system is currently under maintenance.',
  estimatedTime: 'We appreciate your patience!',
};
