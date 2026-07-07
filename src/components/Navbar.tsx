import React from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Sun, Moon, Wallet, LogOut, ChevronDown, Search, ArrowLeft, ArrowRight } from 'lucide-react';
import type { Property } from '../data/properties';


interface NavbarProps {
  theme: 'light' | 'dark';
  toggleTheme: () => void;
  walletConnected: boolean;
  walletAddress: string;
  walletType: string;
  onConnectWallet: (type?: string) => void;
  onDisconnectWallet: () => void;
  activeTab: 'explore' | 'list' | 'calculator';
  setActiveTab: (tab: 'explore' | 'list' | 'calculator') => void;
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedType: string;
  setSelectedType: (type: string) => void;
  selectedPriceRange: string;
  setSelectedPriceRange: (range: string) => void;
  showNavbarSearch: boolean;
  hasSelectedProperty: boolean;
  onBackToListings: () => void;
  selectedProperty?: Property | null;
  onInitiatePurchase?: (property: Property) => void;
}

export const Navbar: React.FC<NavbarProps> = ({
  theme,
  toggleTheme,
  walletConnected,
  walletAddress,
  walletType,
  onConnectWallet,
  onDisconnectWallet,
  activeTab,
  setActiveTab,
  searchQuery,
  setSearchQuery,
  selectedType,
  setSelectedType,
  selectedPriceRange,
  setSelectedPriceRange,
  showNavbarSearch,
  hasSelectedProperty,
  onBackToListings,
  selectedProperty,
  onInitiatePurchase,
}) => {
  const [showDropdown, setShowDropdown] = React.useState(false);
  const [showWalletOptions, setShowWalletOptions] = React.useState(false);
  const [openDropdown, setOpenDropdown] = React.useState<'type' | 'price' | null>(null);

  const toggleDropdown = () => setShowDropdown(!showDropdown);

  const handleWalletSelect = (type: string) => {
    onConnectWallet(type);
    setShowWalletOptions(false);
  };

  const handleSearchClick = () => {
    const el = document.getElementById('listings-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  return (
    <>
      {/* Premium Static Real Estate Announcement Bar */}
      <div style={marqueeContainerStyle}>
        <div style={announcementTextStyle}>
          <span>🇺🇸 Verified United States Property Deeds registry</span>
          <span style={dividerDotStyle}>•</span>
          <span>Automated secure escrows protecting buyers and sellers</span>
          <span style={dividerDotStyle}>•</span>
          <span>Flexible crypto pricing: BTC, ETH, SOL, USDC</span>
        </div>
      </div>

      <header style={headerStyle} className="glass-panel">
        <div className="container flex align-center justify-between" style={{ height: '70px', width: '100%' }}>
          {/* Brand Logo & Back Arrow */}
          <div className="flex align-center" style={{ gap: '12px', zIndex: 10 }}>
            {hasSelectedProperty && (
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                onClick={onBackToListings}
                style={backArrowButtonStyle}
                title="Back to Listings"
              >
                <ArrowLeft size={16} />
              </motion.button>
            )}
            <motion.div 
              whileHover={{ scale: 1.02 }}
              className="flex align-center cursor-pointer"
              style={{ gap: '12px' }}
              onClick={() => {
                if (hasSelectedProperty) {
                  onBackToListings();
                } else {
                  setActiveTab('explore');
                }
              }}
            >
              <div style={logoIconStyle}>R</div>
              <span style={logoTextStyle}>rentverse</span>
            </motion.div>
          </div>

          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'flex-start', flexGrow: 1, maxWidth: '650px', marginLeft: '32px' }} className={`navbar-links-container ${showNavbarSearch && selectedProperty ? 'show-mobile-property' : ''}`}>
            <AnimatePresence mode="wait">
              {showNavbarSearch && selectedProperty ? (
                <motion.div
                  key="navbar-property-info"
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  transition={{ duration: 0.2 }}
                  style={{ display: 'flex', alignItems: 'center', gap: '12px' }}
                >
                  <span className="badge badge-primary" style={{ padding: '4px 10px', fontSize: '0.65rem' }}>{selectedProperty.type}</span>
                  <span style={{ fontWeight: 800, fontSize: '1.1rem', color: 'var(--text-main)', letterSpacing: '-0.01em' }}>{selectedProperty.title}</span>
                </motion.div>
              ) : showNavbarSearch && !hasSelectedProperty && activeTab === 'explore' ? (
                <motion.div
                  key="navbar-search"
                  initial={{ opacity: 0, scale: 0.95, y: -10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: -10 }}
                  transition={{ duration: 0.2 }}
                  style={navbarSearchPillStyle}
                >
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder="Search US Location..."
                    style={navbarSearchInputStyle}
                  />
                  <div style={navbarSearchDividerStyle} />

                  {/* Custom Styled Type Dropdown */}
                  <div style={{ position: 'relative' }}>
                    <button
                      type="button"
                      onClick={() => setOpenDropdown(openDropdown === 'type' ? null : 'type')}
                      style={navbarSearchSelectTriggerStyle}
                    >
                      <span>{selectedType || 'All Types'}</span>
                      <ChevronDown size={14} style={{ opacity: 0.7 }} />
                    </button>
                    <AnimatePresence>
                      {openDropdown === 'type' && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          style={customDropdownListStyle}
                        >
                          {['All Types', 'Single-Family Home', 'Condo', 'Townhouse', 'Multi-Family', 'Cabin', 'Luxury Estate'].map((type) => (
                            <div
                              key={type}
                              onClick={() => {
                                setSelectedType(type === 'All Types' ? '' : type);
                                setOpenDropdown(null);
                              }}
                              style={{
                                ...customDropdownOptionStyle,
                                backgroundColor: (selectedType === type || (type === 'All Types' && !selectedType)) ? 'var(--primary-light)' : 'transparent',
                                color: (selectedType === type || (type === 'All Types' && !selectedType)) ? 'var(--primary)' : 'var(--text-main)',
                              }}
                              className="custom-select-option"
                            >
                              {type === 'Single-Family Home' ? 'Single-Family' : type}
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  <div style={navbarSearchDividerStyle} />

                  {/* Custom Styled Price Dropdown */}
                  <div style={{ position: 'relative' }}>
                    <button
                      type="button"
                      onClick={() => setOpenDropdown(openDropdown === 'price' ? null : 'price')}
                      style={navbarSearchSelectTriggerStyle}
                    >
                      <span>
                        {selectedPriceRange === '0-1500000' && 'Under $1.5M'}
                        {selectedPriceRange === '1500000-3000000' && '$1.5M – $3.0M'}
                        {selectedPriceRange === '3000000-5000000' && '$3.0M – $5.0M'}
                        {selectedPriceRange === '5000000+' && 'Above $5.0M'}
                        {!selectedPriceRange && 'Any Price'}
                      </span>
                      <ChevronDown size={14} style={{ opacity: 0.7 }} />
                    </button>
                    <AnimatePresence>
                      {openDropdown === 'price' && (
                        <motion.div
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 8 }}
                          style={customDropdownListStyle}
                        >
                          {[
                            { value: '', label: 'Any Price' },
                            { value: '0-1500000', label: 'Under $1.5M' },
                            { value: '1500000-3000000', label: '$1.5M – $3.0M' },
                            { value: '3000000-5000000', label: '$3.0M – $5.0M' },
                            { value: '5000000+', label: 'Above $5.0M' }
                          ].map((opt) => (
                            <div
                              key={opt.value}
                              onClick={() => {
                                setSelectedPriceRange(opt.value);
                                setOpenDropdown(null);
                              }}
                              style={{
                                ...customDropdownOptionStyle,
                                backgroundColor: selectedPriceRange === opt.value ? 'var(--primary-light)' : 'transparent',
                                color: selectedPriceRange === opt.value ? 'var(--primary)' : 'var(--text-main)',
                              }}
                              className="custom-select-option"
                            >
                              {opt.label}
                            </div>
                          ))}
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>

                  {/* Search Icon Trigger */}
                  <button 
                    type="button"
                    onClick={handleSearchClick}
                    style={navbarSearchBtnStyle}
                    title="Search properties"
                  >
                    <Search size={14} />
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key="navbar-links"
                  initial={{ opacity: 0, scale: 0.95, y: 10 }}
                  animate={{ opacity: 1, scale: 1, y: 0 }}
                  exit={{ opacity: 0, scale: 0.95, y: 10 }}
                  transition={{ duration: 0.2 }}
                  style={navMenuRowStyle}
                >
                  <button 
                    onClick={() => setActiveTab('explore')} 
                    style={{
                      ...navMenuBtnStyle,
                      color: activeTab === 'explore' ? 'var(--primary)' : 'var(--text-secondary)',
                      borderBottom: activeTab === 'explore' ? '2px solid var(--primary)' : '2px solid transparent',
                      fontWeight: activeTab === 'explore' ? 700 : 500,
                    }}
                  >
                    Buy Homes
                  </button>
                  <button 
                    onClick={() => setActiveTab('list')} 
                    style={{
                      ...navMenuBtnStyle,
                      color: activeTab === 'list' ? 'var(--primary)' : 'var(--text-secondary)',
                      borderBottom: activeTab === 'list' ? '2px solid var(--primary)' : '2px solid transparent',
                      fontWeight: activeTab === 'list' ? 700 : 500,
                    }}
                  >
                    Sell Property
                  </button>
                  <button 
                    onClick={() => setActiveTab('calculator')} 
                    style={{
                      ...navMenuBtnStyle,
                      color: activeTab === 'calculator' ? 'var(--primary)' : 'var(--text-secondary)',
                      borderBottom: activeTab === 'calculator' ? '2px solid var(--primary)' : '2px solid transparent',
                      fontWeight: activeTab === 'calculator' ? 700 : 500,
                    }}
                  >
                    Valuation Converter
                  </button>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Action Area */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', flexShrink: 0 }}>
            <AnimatePresence mode="wait">
              {showNavbarSearch && selectedProperty ? (
                <motion.div
                  key="navbar-property-actions"
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  style={{ display: 'flex', alignItems: 'center', gap: '16px' }}
                  className="navbar-property-actions-container"
                >
                  <div style={{ textAlign: 'right' }}>
                    <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)', textTransform: 'uppercase', fontWeight: 700 }}>USD Value</div>
                    <div style={{ fontFamily: 'var(--font-heading)', fontSize: '1.15rem', fontWeight: 800, color: 'var(--text-main)', lineHeight: 1.1 }}>
                      ${selectedProperty.priceUSD.toLocaleString()}
                    </div>
                  </div>
                  <button 
                    onClick={() => onInitiatePurchase && onInitiatePurchase(selectedProperty)}
                    className="btn btn-primary animate-pulse-glow"
                    style={{ fontSize: '0.8rem', padding: '8px 16px', fontWeight: 700, display: 'flex', alignItems: 'center', gap: '6px' }}
                  >
                    <span>Initiate Purchase</span>
                    <ArrowRight size={14} />
                  </button>
                </motion.div>
              ) : (
                <motion.div
                  key="navbar-default-actions"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  style={{ display: 'flex', alignItems: 'center', gap: '16px' }}
                >
                  {/* Theme Toggle Button */}
                  <motion.button
                    whileTap={{ scale: 0.9 }}
                    onClick={toggleTheme}
                    className="btn btn-outline btn-circle"
                    style={{ border: '1px solid var(--border)' }}
                    title={`Switch to ${theme === 'light' ? 'Dark' : 'Light'} Mode`}
                  >
                    {theme === 'light' ? <Moon size={18} /> : <Sun size={18} />}
                  </motion.button>

                  {/* Wallet Integration Button */}
                  <div style={{ position: 'relative' }}>
                    {!walletConnected ? (
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        onClick={() => setShowWalletOptions(true)}
                        className="btn btn-secondary"
                        style={{ gap: '8px', border: '1px solid var(--border)', fontSize: '0.85rem' }}
                      >
                        <Wallet size={15} />
                        <span className="wallet-btn-text">Connect Wallet</span>
                      </motion.button>
                    ) : (
                      <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
                        <motion.div
                          onClick={toggleDropdown}
                          whileHover={{ scale: 1.02 }}
                          style={walletConnectedContainerStyle}
                        >
                          <span className="pulse-indicator"></span>
                          <span style={addressTextStyle} className="wallet-address-text">{walletAddress}</span>
                          <span style={walletTypeBadgeStyle}>{walletType}</span>
                        </motion.div>
                        <button onClick={onDisconnectWallet} className="btn btn-outline btn-circle" title="Disconnect Wallet">
                          <LogOut size={16} />
                        </button>
                      </div>
                    )}

                    {/* Connected Dropdown */}
                    <AnimatePresence>
                      {showDropdown && walletConnected && (
                        <motion.div
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: 10 }}
                          style={dropdownStyle}
                          className="glass-panel"
                        >
                          <div style={dropdownHeaderStyle}>
                            <span style={{ fontWeight: 600, color: 'var(--text-main)', fontSize: '0.85rem' }}>Active Wallet</span>
                          </div>
                          <div style={dropdownBodyStyle}>
                            <div style={dropdownRowStyle}>
                              <span style={dropdownLabelStyle}>Address:</span>
                              <span style={dropdownValueStyle}>{walletAddress}</span>
                            </div>
                            <div style={dropdownRowStyle}>
                              <span style={dropdownLabelStyle}>Network:</span>
                              <span style={dropdownValueStyle}>Mainnet-Beta</span>
                            </div>
                            <div style={dropdownRowStyle}>
                              <span style={dropdownLabelStyle}>Gas Bal:</span>
                              <span style={dropdownValueStyle}>1.24 {walletType === 'Phantom' ? 'SOL' : 'ETH'}</span>
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </div>
        </div>
      </header>

      {/* Wallet Selection Modal */}
      <AnimatePresence>
        {showWalletOptions && (
          <div style={modalOverlayStyle} onClick={() => setShowWalletOptions(false)}>
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              style={walletModalStyle}
              onClick={(e) => e.stopPropagation()}
              className="glass-panel"
            >
              <h3 style={{ marginBottom: '16px', fontFamily: 'var(--font-heading)' }}>Select Wallet</h3>
              <p style={{ color: 'var(--text-secondary)', fontSize: '0.9rem', marginBottom: '24px' }}>
                Connect a cryptocurrency wallet to enable instant smart-contract transactions for USA properties.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
                <button style={walletOptionStyle} onClick={() => handleWalletSelect('MetaMask')}>
                  <span style={{ fontSize: '1.5rem' }}>🦊</span>
                  <div style={{ textAlign: 'left' }}>
                    <div style={{ fontWeight: 600 }}>MetaMask</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Ethereum, Polygon, Arbitrum</div>
                  </div>
                </button>
                <button style={walletOptionStyle} onClick={() => handleWalletSelect('Phantom')}>
                  <span style={{ fontSize: '1.5rem' }}>👻</span>
                  <div style={{ textAlign: 'left' }}>
                    <div style={{ fontWeight: 600 }}>Phantom</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Solana, Ethereum, Bitcoin</div>
                  </div>
                </button>
                <button style={walletOptionStyle} onClick={() => handleWalletSelect('Coinbase Wallet')}>
                  <span style={{ fontSize: '1.5rem' }}>🔵</span>
                  <div style={{ textAlign: 'left' }}>
                    <div style={{ fontWeight: 600 }}>Coinbase Wallet</div>
                    <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>Base, Ethereum, L2 networks</div>
                  </div>
                </button>
              </div>
              <button 
                onClick={() => setShowWalletOptions(false)} 
                className="btn btn-secondary" 
                style={{ width: '100%', marginTop: '20px' }}
              >
                Cancel
              </button>
            </motion.div>
          </div>
        )}
      </AnimatePresence>
    </>
  );
};

/* Styles */
const marqueeContainerStyle: React.CSSProperties = {
  backgroundColor: 'var(--bg-surface-elevated)',
  borderBottom: '1px solid var(--border)',
  height: '36px',
  display: 'flex',
  alignItems: 'center',
  position: 'relative',
  zIndex: 100,
  width: '100%',
};

const announcementTextStyle: React.CSSProperties = {
  width: '100%',
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  gap: '12px',
  color: 'var(--text-secondary)',
  fontSize: '0.75rem',
  fontWeight: 600,
  letterSpacing: '0.03em',
  textTransform: 'uppercase',
};

const navbarSearchPillStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  backgroundColor: 'var(--bg-surface-elevated)',
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius-full)',
  padding: '4px 8px',
  width: '100%',
};

const navbarSearchInputStyle: React.CSSProperties = {
  background: 'none',
  border: 'none',
  outline: 'none',
  padding: '6px 12px',
  fontSize: '0.85rem',
  width: '100%',
  minWidth: '80px',
  flexShrink: 1,
  color: 'var(--text-main)',
  fontFamily: 'var(--font-body)',
};

const navbarSearchDividerStyle: React.CSSProperties = {
  width: '1px',
  height: '16px',
  backgroundColor: 'var(--border)',
};

const navbarSearchBtnStyle: React.CSSProperties = {
  backgroundColor: 'var(--primary)',
  color: '#ffffff',
  border: 'none',
  borderRadius: '50%',
  width: '28px',
  height: '28px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
  marginLeft: '4px',
  flexShrink: 0,
  transition: 'background-color var(--transition-fast)',
};

const navbarSearchSelectTriggerStyle: React.CSSProperties = {
  background: 'none',
  border: 'none',
  outline: 'none',
  padding: '6px 16px 6px 8px',
  fontSize: '0.85rem',
  color: 'var(--text-main)',
  fontFamily: 'var(--font-body)',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  gap: '4px',
  whiteSpace: 'nowrap',
  flexShrink: 0,
};

const customDropdownListStyle: React.CSSProperties = {
  position: 'absolute',
  top: 'calc(100% + 8px)',
  left: 0,
  minWidth: '180px',
  backgroundColor: 'var(--bg-surface)',
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius-md)',
  padding: '6px',
  zIndex: 1000,
  display: 'flex',
  flexDirection: 'column',
  gap: '2px',
};

const customDropdownOptionStyle: React.CSSProperties = {
  padding: '8px 12px',
  fontSize: '0.85rem',
  borderRadius: 'var(--radius-sm)',
  cursor: 'pointer',
  textAlign: 'left',
  fontFamily: 'var(--font-body)',
  transition: 'background-color var(--transition-fast), color var(--transition-fast)',
};

const dividerDotStyle: React.CSSProperties = {
  color: 'var(--primary)',
};

const navMenuRowStyle: React.CSSProperties = {
  display: 'flex',
  gap: '24px',
  alignItems: 'center',
};

const navMenuBtnStyle: React.CSSProperties = {
  background: 'none',
  border: 'none',
  padding: '6px 0',
  fontSize: '0.95rem',
  cursor: 'pointer',
  fontFamily: 'var(--font-heading)',
  letterSpacing: '-0.01em',
  transition: 'color var(--transition-fast), border-color var(--transition-fast)',
};

const headerStyle: React.CSSProperties = {
  position: 'sticky',
  top: '12px',
  margin: '12px auto 0 auto',
  width: 'calc(100% - 48px)',
  maxWidth: '1280px',
  zIndex: 99,
  borderRadius: 'var(--radius-lg)',
  boxShadow: 'var(--shadow-md)',
  border: '1px solid var(--border)',
};


const backArrowButtonStyle: React.CSSProperties = {
  backgroundColor: 'var(--bg-surface-elevated)',
  border: '1px solid var(--border)',
  borderRadius: '50%',
  width: '36px',
  height: '36px',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
  color: 'var(--text-main)',
  transition: 'all var(--transition-fast)',
  marginRight: '8px',
};

const logoIconStyle: React.CSSProperties = {
  width: '36px',
  height: '36px',
  borderRadius: '10px',
  backgroundColor: 'var(--primary)',
  color: '#ffffff',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontWeight: '800',
  fontFamily: 'var(--font-heading)',
  fontSize: '1.25rem',
};

const logoTextStyle: React.CSSProperties = {
  fontFamily: 'var(--font-heading)',
  fontSize: '1.5rem',
  fontWeight: '800',
  letterSpacing: '-0.04em',
  color: 'var(--text-main)',
};



const walletConnectedContainerStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
  padding: '8px 16px',
  backgroundColor: 'var(--bg-surface-elevated)',
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius-md)',
  cursor: 'pointer',
};

const addressTextStyle: React.CSSProperties = {
  fontFamily: 'monospace',
  fontSize: '0.85rem',
  fontWeight: 600,
  color: 'var(--text-main)',
};

const walletTypeBadgeStyle: React.CSSProperties = {
  fontSize: '0.65rem',
  padding: '2px 6px',
  borderRadius: '4px',
  backgroundColor: 'var(--primary-light)',
  color: 'var(--primary)',
  fontWeight: 'bold',
};

const dropdownStyle: React.CSSProperties = {
  position: 'absolute',
  top: 'calc(100% + 8px)',
  right: 0,
  width: '260px',
  padding: '16px',
  borderRadius: 'var(--radius-md)',
  boxShadow: 'var(--shadow-lg)',
  textAlign: 'left',
};

const dropdownHeaderStyle: React.CSSProperties = {
  borderBottom: '1px solid var(--border)',
  paddingBottom: '8px',
  marginBottom: '8px',
};

const dropdownBodyStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '6px',
};

const dropdownRowStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  fontSize: '0.8rem',
};

const dropdownLabelStyle: React.CSSProperties = {
  color: 'var(--text-secondary)',
};

const dropdownValueStyle: React.CSSProperties = {
  color: 'var(--text-main)',
  fontWeight: 500,
  fontFamily: 'monospace',
};

const modalOverlayStyle: React.CSSProperties = {
  position: 'fixed',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  backgroundColor: 'rgba(0, 0, 0, 0.4)',
  backdropFilter: 'blur(4px)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 1000,
};

const walletModalStyle: React.CSSProperties = {
  width: '380px',
  padding: '28px',
  borderRadius: 'var(--radius-lg)',
  boxShadow: 'var(--shadow-premium)',
  textAlign: 'center',
};

const walletOptionStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '16px',
  width: '100%',
  padding: '12px 16px',
  borderRadius: 'var(--radius-md)',
  border: '1px solid var(--border)',
  backgroundColor: 'var(--bg-surface)',
  color: 'var(--text-main)',
  cursor: 'pointer',
  transition: 'all 0.2s',
};

// Add CSS animation for marquee to style
const styleElement = document.createElement('style');
styleElement.innerHTML = `
@keyframes marquee {
  0% { transform: translate3d(0, 0, 0); }
  100% { transform: translate3d(-50%, 0, 0); }
}
`;
document.head.appendChild(styleElement);
