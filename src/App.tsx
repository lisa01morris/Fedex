/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useRef } from 'react';
import { Shipment } from './types';
import { fetchAllShipments, upsertShipment, deleteShipmentRow } from './lib/shipmentService';
import { Navbar, PublicViewType } from './components/Navbar';
import { Footer } from './components/Footer';
import { HomeView } from './components/HomeView';
import { TrackingView } from './components/TrackingView';
import { ServicesView } from './components/ServicesView';
import { LocationsView } from './components/LocationsView';
import { SupportView } from './components/SupportView';
import { AdminLoginView } from './components/AdminLoginView';
import { AdminDashboard } from './components/AdminDashboard';

const AUTH_KEY = 'fedeexx_admin_auth_v3';

type AppViewType = 'home' | 'tracking' | 'services' | 'locations' | 'support' | 'admin_login' | 'admin_dashboard';

export default function App() {
  const [activeView, setActiveView] = useState<AppViewType>('home');
  const [selectedTrackingNumber, setSelectedTrackingNumber] = useState<string>('');
  const [darkMode, setDarkMode] = useState<boolean>(true);
  const [focusSearchTrigger, setFocusSearchTrigger] = useState<boolean>(false);
  const [isAuthenticated, setIsAuthenticated] = useState<boolean>(() => {
    try {
      return localStorage.getItem(AUTH_KEY) === 'true';
    } catch {
      return false;
    }
  });

  const [shipments, setShipments] = useState<Shipment[]>([]);
  const [loadingShipments, setLoadingShipments] = useState<boolean>(true);

  // URL route monitoring: /services, /locations, /support, /admin, ?tracking=, etc.
  useEffect(() => {
    const checkRoute = () => {
      const path = window.location.pathname.toLowerCase();
      const hash = window.location.hash.toLowerCase();
      const params = new URLSearchParams(window.location.search);
      const trackingParam = params.get('tracking')?.trim();

      if (path === '/admin' || hash === '#admin' || path.startsWith('/admin')) {
        if (isAuthenticated) {
          setActiveView('admin_dashboard');
        } else {
          setActiveView('admin_login');
        }
      } else if (path === '/services' || hash === '#services') {
        setActiveView('services');
      } else if (path === '/locations' || hash === '#locations') {
        setActiveView('locations');
      } else if (path === '/support' || hash === '#support') {
        setActiveView('support');
      } else if (trackingParam) {
        setSelectedTrackingNumber(trackingParam);
        setActiveView('tracking');
      } else if (path === '/' || hash === '' || hash === '#home' || hash === '#tracking') {
        if (activeView !== 'tracking' && activeView !== 'admin_login' && activeView !== 'admin_dashboard') {
          setActiveView('home');
        }
      }
    };

    checkRoute();
    window.addEventListener('popstate', checkRoute);
    window.addEventListener('hashchange', checkRoute);
    return () => {
      window.removeEventListener('popstate', checkRoute);
      window.removeEventListener('hashchange', checkRoute);
    };
  }, [isAuthenticated]);

  // Load shipments from Supabase / service on mount
  useEffect(() => {
    async function load() {
      setLoadingShipments(true);
      try {
        const data = await fetchAllShipments();
        setShipments(data);
      } catch (err) {
        console.error('Failed to load shipments:', err);
      } finally {
        setLoadingShipments(false);
      }
    }
    load();
  }, []);

  useEffect(() => {
    try {
      localStorage.setItem(AUTH_KEY, isAuthenticated ? 'true' : 'false');
    } catch {
      // Ignore storage errors in restricted/private webviews
    }
  }, [isAuthenticated]);

  const handleNavigate = (view: PublicViewType) => {
    if (view === 'admin') {
      if (isAuthenticated) {
        setActiveView('admin_dashboard');
        window.history.pushState({}, '', '/admin');
      } else {
        setActiveView('admin_login');
        window.history.pushState({}, '', '/admin');
      }
    } else if (view === 'home') {
      setActiveView('home');
      window.history.pushState({}, '', '/');
    } else if (view === 'services') {
      setActiveView('services');
      window.history.pushState({}, '', '/services');
    } else if (view === 'locations') {
      setActiveView('locations');
      window.history.pushState({}, '', '/locations');
    } else if (view === 'support') {
      setActiveView('support');
      window.history.pushState({}, '', '/support');
    }
  };

  const handleScrollToSearch = () => {
    setActiveView('home');
    window.history.pushState({}, '', '/');
    setFocusSearchTrigger(prev => !prev);
    setTimeout(() => {
      const searchEl = document.getElementById('tracking-search-bar');
      if (searchEl) {
        searchEl.scrollIntoView({ behavior: 'smooth', block: 'center' });
      } else {
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }, 100);
  };

  const handleSelectTracking = (trackingNumber: string) => {
    setSelectedTrackingNumber(trackingNumber);
    setActiveView('tracking');
    window.history.pushState({}, '', `/?tracking=${encodeURIComponent(trackingNumber)}`);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleAddShipment = async (newShipment: Shipment) => {
    try {
      await upsertShipment(newShipment);
      setShipments((prev) => [newShipment, ...prev]);
    } catch (err: any) {
      alert("Failed to save shipment: " + (err.message || err));
      throw err;
    }
  };

  const handleUpdateShipment = async (updated: Shipment) => {
    try {
      await upsertShipment(updated);
      setShipments((prev) => prev.map((s) => (s.id === updated.id || s.tracking_number === updated.tracking_number ? updated : s)));
    } catch (err: any) {
      alert("Failed to update shipment: " + (err.message || err));
      throw err;
    }
  };

  const handleDeleteShipment = async (id: string, trackingNumber: string) => {
    await deleteShipmentRow(trackingNumber);
    setShipments((prev) => prev.filter((s) => s.id !== id && s.tracking_number !== trackingNumber));
  };

  const currentShipment = shipments.find(
    (s) => s.tracking_number.toUpperCase() === selectedTrackingNumber.toUpperCase()
  );

  const getPublicNavbarView = (): PublicViewType => {
    if (activeView === 'admin_login' || activeView === 'admin_dashboard') return 'admin';
    if (activeView === 'services') return 'services';
    if (activeView === 'locations') return 'locations';
    if (activeView === 'support') return 'support';
    if (activeView === 'tracking') return 'tracking';
    return 'home';
  };

  return (
    <div className={`min-h-screen flex flex-col font-sans transition-colors duration-300 w-full max-w-full overflow-x-hidden ${
      darkMode ? 'dark bg-slate-950 text-slate-100' : 'bg-slate-50 text-slate-900'
    }`}>
      {/* Navbar - strictly public without admin buttons */}
      <Navbar
        activeView={getPublicNavbarView()}
        setActiveView={handleNavigate}
        onScrollToSearch={handleScrollToSearch}
        selectedTrackingNumber={selectedTrackingNumber}
        darkMode={darkMode}
        setDarkMode={setDarkMode}
      />

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-full overflow-x-hidden">
        {activeView === 'home' && (
          <HomeView
            onSelectTracking={handleSelectTracking}
            onNavigateServices={() => handleNavigate('services')}
            onNavigateLocations={() => handleNavigate('locations')}
            darkMode={darkMode}
            focusSearch={focusSearchTrigger}
          />
        )}

        {activeView === 'tracking' && (
          <TrackingView
            shipment={currentShipment}
            trackingNumber={selectedTrackingNumber}
            onBackToHome={() => handleNavigate('home')}
            onSelectTracking={handleSelectTracking}
            darkMode={darkMode}
          />
        )}

        {activeView === 'services' && (
          <ServicesView
            onNavigateTracking={handleScrollToSearch}
            darkMode={darkMode}
          />
        )}

        {activeView === 'locations' && (
          <LocationsView
            onNavigateTracking={handleScrollToSearch}
            darkMode={darkMode}
          />
        )}

        {activeView === 'support' && (
          <SupportView
            onNavigateTracking={handleScrollToSearch}
            darkMode={darkMode}
          />
        )}

        {activeView === 'admin_login' && (
          <AdminLoginView
            onLoginSuccess={() => {
              setIsAuthenticated(true);
              setActiveView('admin_dashboard');
              window.history.pushState({}, '', '/admin');
            }}
            onBackToHome={() => handleNavigate('home')}
            darkMode={darkMode}
          />
        )}

        {activeView === 'admin_dashboard' && (
          <AdminDashboard
            shipments={shipments}
            onAddShipment={handleAddShipment}
            onUpdateShipment={handleUpdateShipment}
            onDeleteShipment={handleDeleteShipment}
            onLogout={() => {
              setIsAuthenticated(false);
              setActiveView('home');
              window.history.pushState({}, '', '/');
            }}
            onViewTracking={handleSelectTracking}
            darkMode={darkMode}
            adminEmail="fedeex14@outlook.com"
          />
        )}
      </main>

      {/* Footer - strictly public without admin references */}
      <Footer onNavigate={handleNavigate} />
    </div>
  );
}
