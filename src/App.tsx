import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { AlertCircle, ShieldCheck, Home, PlusCircle, Calculator } from 'lucide-react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { PropertyCard } from './components/PropertyCard';
import { PropertyDetailsPage } from './components/PropertyDetailsModal';
import { CheckoutWizard } from './components/CheckoutWizard';
import { SellerDashboard } from './components/SellerDashboard';
import { CryptoCalculator } from './components/CryptoCalculator';
import { mockProperties } from './data/properties';
import type { Property } from './data/properties';
import { useCryptoRates } from './data/cryptoRates';

function App() {
  const [theme, setTheme] = useState<'light' | 'dark'>('light');
  const [properties, setProperties] = useState<Property[]>(mockProperties);
  const [activeTab, setActiveTab] = useState<'explore' | 'list' | 'calculator'>('explore');
  
  // Filtering States
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState('');
  const [selectedPriceRange, setSelectedPriceRange] = useState('');
  const [showNavbarSearch, setShowNavbarSearch] = useState(false);

  // Wallet Connection States
  const [walletConnected, setWalletConnected] = useState(false);
  const [walletAddress, setWalletAddress] = useState('');
  const [walletType, setWalletType] = useState('');

  // Selected Property / Checkout modals
  const [selectedProperty, setSelectedProperty] = useState<Property | null>(null);
  const [checkoutProperty, setCheckoutProperty] = useState<Property | null>(null);

  // Notifications
  const [notification, setNotification] = useState<{ message: string; type: 'success' | 'info' } | null>(null);

  // Live Crypto rates ticking hook
  const rates = useCryptoRates();

  // Sync theme to root element
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  // Scroll listener for Navbar search bar display
  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 200) {
        setShowNavbarSearch(true);
      } else {
        setShowNavbarSearch(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // Reset window scroll position on view transitions
  useEffect(() => {
    window.scrollTo(0, 0);
  }, [selectedProperty, activeTab]);

  const toggleTheme = () => {
    setTheme((prev) => (prev === 'light' ? 'dark' : 'light'));
  };

  // Connect simulated wallet
  const handleConnectWallet = (type: string = 'MetaMask') => {
    let mockAddr = '';
    if (type === 'Phantom') {
      mockAddr = 'SOLx' + Array.from({ length: 16 }, () => Math.floor(Math.random() * 16).toString(16)).join('') + '...8f3z';
    } else {
      mockAddr = '0x' + Array.from({ length: 8 }, () => Math.floor(Math.random() * 16).toString(16)).join('') + '...' + Array.from({ length: 4 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
    }
    setWalletConnected(true);
    setWalletAddress(mockAddr);
    setWalletType(type);
    showNotification(`Connected simulated ${type} wallet!`, 'success');
  };

  const handleDisconnectWallet = () => {
    setWalletConnected(false);
    setWalletAddress('');
    setWalletType('');
    showNotification('Wallet disconnected.', 'info');
  };

  const showNotification = (message: string, type: 'success' | 'info') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 4000);
  };

  // Add custom listed property from Seller Dashboard
  const handleAddProperty = (newProperty: Property) => {
    setProperties((prev) => [newProperty, ...prev]);
    showNotification(`Successfully listed "${newProperty.title}"!`, 'success');
  };

  const handlePurchaseSuccess = (propertyId: string) => {
    showNotification(`Deed escrow created for ${propertyId}! Deed NFT minted.`, 'success');
    // Optionally mark property as sold or keep it in the list for demonstration.
  };

  // Filter listings logic
  const filteredProperties = properties.filter((prop) => {
    // City, State, Zip search
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      const matchCity = prop.city.toLowerCase().includes(q);
      const matchState = prop.state.toLowerCase().includes(q);
      const matchZip = prop.zip.includes(q);
      const matchTitle = prop.title.toLowerCase().includes(q);
      if (!matchCity && !matchState && !matchZip && !matchTitle) return false;
    }

    // Type filter
    if (selectedType && prop.type !== selectedType) {
      return false;
    }



    // Price range filter
    if (selectedPriceRange) {
      const [minStr, maxStr] = selectedPriceRange.split('-');
      const min = parseFloat(minStr);
      const max = maxStr ? parseFloat(maxStr) : Infinity;
      if (prop.priceUSD < min || prop.priceUSD > max) {
        return false;
      }
    }

    return true;
  });

  return (
    <div style={appWrapperStyle}>
      {/* Top Banner Alert */}
      <AnimatePresence>
        {notification && (
          <motion.div
            initial={{ opacity: 0, y: -50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -50 }}
            style={{
              ...notificationBannerStyle,
              backgroundColor: notification.type === 'success' ? '#22c55e' : 'var(--primary)',
            }}
          >
            <ShieldCheck size={18} />
            <span>{notification.message}</span>
          </motion.div>
        )}
      </AnimatePresence>

      <Navbar
        theme={theme}
        toggleTheme={toggleTheme}
        walletConnected={walletConnected}
        walletAddress={walletAddress}
        walletType={walletType}
        onConnectWallet={handleConnectWallet}
        onDisconnectWallet={handleDisconnectWallet}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        searchQuery={searchQuery}
        setSearchQuery={setSearchQuery}
        selectedType={selectedType}
        setSelectedType={setSelectedType}
        selectedPriceRange={selectedPriceRange}
        setSelectedPriceRange={setSelectedPriceRange}
        showNavbarSearch={showNavbarSearch}
        hasSelectedProperty={!!selectedProperty || !!checkoutProperty}
        onBackToListings={() => {
          if (checkoutProperty) {
            setSelectedProperty(checkoutProperty);
            setCheckoutProperty(null);
          } else {
            setSelectedProperty(null);
          }
        }}
        selectedProperty={selectedProperty}
        onInitiatePurchase={(prop) => {
          setSelectedProperty(null);
          setCheckoutProperty(prop);
        }}
      />

      <main className="main-content">
        <AnimatePresence mode="wait">
            {activeTab === 'explore' && (
              <AnimatePresence mode="wait">
                {checkoutProperty ? (
                  <motion.div
                    key="checkout-page"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.25 }}
                  >
                    <CheckoutWizard
                      property={checkoutProperty}
                      rates={rates}
                      onClose={() => {
                        setSelectedProperty(checkoutProperty);
                        setCheckoutProperty(null);
                      }}
                      walletConnected={walletConnected}
                      walletAddress={walletAddress}
                      walletType={walletType}
                      onConnectWallet={handleConnectWallet}
                      onPurchaseSuccess={handlePurchaseSuccess}
                    />
                  </motion.div>
                ) : selectedProperty ? (
                  <motion.div
                    key="details-page"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.25 }}
                  >
                    <PropertyDetailsPage
                      property={selectedProperty}
                      rates={rates}
                      walletConnected={walletConnected}
                      onConnectWallet={() => handleConnectWallet('MetaMask')}
                      onInitiatePurchase={(prop) => {
                        setSelectedProperty(null);
                        setCheckoutProperty(prop);
                      }}
                    />
                  </motion.div>
                ) : (
                  <motion.div
                    key="explore-tab"
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.25 }}
                  >
                    {/* Hero Section */}
                    <Hero
                      searchQuery={searchQuery}
                      setSearchQuery={setSearchQuery}
                      selectedType={selectedType}
                      setSelectedType={setSelectedType}
                      selectedPriceRange={selectedPriceRange}
                      setSelectedPriceRange={setSelectedPriceRange}
                    />

                    {/* Listings Section */}
                    <section id="listings-section" className="container" style={{ marginTop: '20px', scrollMarginTop: '130px' }}>
                      <div style={sectionHeadingStyle}>
                        <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                          <Home size={22} style={{ color: 'var(--primary)' }} />
                          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.75rem', fontWeight: 800 }}>
                            Verified US Real Estate Listings
                          </h2>
                        </div>
                        <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 600 }}>
                          Showing {filteredProperties.length} active listings
                        </span>
                      </div>

                      {/* Listings Grid */}
                      <div className="grid grid-3" style={{ marginTop: '24px' }}>
                        {filteredProperties.length > 0 ? (
                          filteredProperties.map((property) => (
                            <PropertyCard
                              key={property.id}
                              property={property}
                              onViewDetails={(prop) => setSelectedProperty(prop)}
                            />
                          ))
                        ) : (
                          <div style={noResultsBoxStyle} className="glass-panel">
                            <AlertCircle size={40} style={{ color: 'var(--text-muted)', marginBottom: '16px' }} />
                            <h3 style={{ fontSize: '1.25rem', fontFamily: 'var(--font-heading)', fontWeight: 700 }}>
                              No US Listings Found
                            </h3>
                            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '6px' }}>
                              Try adjusting your filters or zip search queries to view different US regions.
                            </p>
                          </div>
                        )}
                      </div>
                    </section>
                  </motion.div>
                )}
              </AnimatePresence>
            )}

          {activeTab === 'list' && (
            <motion.div
              key="list-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="container mt-40"
              style={{ maxWidth: '900px' }}
            >
              <SellerDashboard onAddProperty={handleAddProperty} />
            </motion.div>
          )}

          {activeTab === 'calculator' && (
            <motion.div
              key="calculator-tab"
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.25 }}
              className="container mt-40"
              style={{ maxWidth: '900px' }}
            >
              <CryptoCalculator rates={rates} />
            </motion.div>
          )}
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer style={footerStyle}>
        <div className="container flex justify-between align-center wrap gap-16">
          <div style={{ textAlign: 'left' }}>
            <div style={{ fontWeight: 800, fontSize: '1.2rem', fontFamily: 'var(--font-heading)' }}>
              rentverse
            </div>
            <p style={{ fontSize: '0.8rem', color: 'var(--text-muted)', marginTop: '4px' }}>
              Deed escrows verified via cryptographic network registries. Certified real estate license compliance.
            </p>
          </div>
          <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>
            © {new Date().getFullYear()} Rentverse Inc. All rights reserved.
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Navigation Bar */}
      <div className="mobile-bottom-nav">
        <button 
          onClick={() => {
            setSelectedProperty(null);
            setCheckoutProperty(null);
            setActiveTab('explore');
          }}
          className={`mobile-nav-btn ${activeTab === 'explore' ? 'active' : ''}`}
        >
          <Home size={20} />
          <span>Explore</span>
        </button>
        <button 
          onClick={() => {
            setSelectedProperty(null);
            setCheckoutProperty(null);
            setActiveTab('list');
          }}
          className={`mobile-nav-btn ${activeTab === 'list' ? 'active' : ''}`}
        >
          <PlusCircle size={20} />
          <span>List Home</span>
        </button>
        <button 
          onClick={() => {
            setSelectedProperty(null);
            setCheckoutProperty(null);
            setActiveTab('calculator');
          }}
          className={`mobile-nav-btn ${activeTab === 'calculator' ? 'active' : ''}`}
        >
          <Calculator size={20} />
          <span>Valuation</span>
        </button>
      </div>
    </div>
  );
}

/* Styles */
const appWrapperStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  minHeight: '100vh',
  width: '100%',
};

const notificationBannerStyle: React.CSSProperties = {
  position: 'fixed',
  top: '20px',
  left: '50%',
  transform: 'translateX(-50%)',
  zIndex: 2000,
  padding: '12px 24px',
  borderRadius: 'var(--radius-full)',
  color: '#ffffff',
  boxShadow: 'var(--shadow-lg)',
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
  fontWeight: '600',
  fontSize: '0.9rem',
};

const sectionHeadingStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  textAlign: 'left',
  flexWrap: 'wrap',
  gap: '12px',
};

const noResultsBoxStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  padding: '60px 20px',
  marginTop: '24px',
  border: '1px solid var(--border)',
};

const footerStyle: React.CSSProperties = {
  borderTop: '1px solid var(--border)',
  padding: '40px 0',
  marginTop: '60px',
  backgroundColor: 'var(--bg-surface-elevated)',
};
export default App;
