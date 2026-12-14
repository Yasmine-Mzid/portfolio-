/**
 * Vercel Web Analytics integration using @vercel/analytics package
 * This module initializes analytics tracking for the portfolio site
 */
import { inject } from 'https://cdn.jsdelivr.net/npm/@vercel/analytics@2.0.1/dist/index.mjs';

// Initialize Vercel Web Analytics
inject({
  mode: 'auto', // Automatically detect environment
  debug: false  // Set to true for development debugging
});
