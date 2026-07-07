import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { MapPin, DollarSign, Home, ChevronDown } from 'lucide-react';

interface HeroProps {
  searchQuery: string;
  setSearchQuery: (query: string) => void;
  selectedType: string;
  setSelectedType: (type: string) => void;
  selectedPriceRange: string;
  setSelectedPriceRange: (range: string) => void;
}

export const Hero: React.FC<HeroProps> = ({
  searchQuery,
  setSearchQuery,
  selectedType,
  setSelectedType,
  selectedPriceRange,
  setSelectedPriceRange,
}) => {
  const [openDropdown, setOpenDropdown] = useState<'type' | 'price' | null>(null);
  const propertyTypes = ['All Types', 'Single-Family Home', 'Condo', 'Townhouse', 'Multi-Family', 'Cabin', 'Luxury Estate'];

  const handleSearchClick = () => {
    const el = document.getElementById('listings-section');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.1 },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 25 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.5, ease: 'easeOut' as any } },
  };

  return (
    <div style={heroWrapperStyle}>

      <div className="container">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          animate="visible"
          style={heroContentStyle}
        >
          {/* Main Badge */}
          <motion.div variants={itemVariants} style={badgeStyle}>
            <span style={badgeIconStyle}>🏡</span>
            <span>Premium USA Real Estate Marketplace</span>
          </motion.div>

          {/* Heading */}
          <motion.h1 variants={itemVariants} style={headingStyle}>
            Find Your Next Home in the <span style={{ color: 'var(--primary)' }}>United States</span>
          </motion.h1>

          {/* Subheading */}
          <motion.p variants={itemVariants} style={subheadingStyle}>
            Discover luxury houses, modern condos, and family estates. Browse verified property listings with live valuations and secure escrow settlement options.
          </motion.p>

          {/* Search and Filters Bar */}
          <motion.div variants={itemVariants} className="glass-panel" style={filterPanelStyle}>
            <div style={unifiedRowStyle} className="hero-search-row">
              {/* Location Input */}
              <div style={inputBlockStyle} className="hero-search-input-block">
                <MapPin size={16} style={{ color: 'var(--primary)', marginLeft: '12px' }} />
                <input
                  type="text"
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  placeholder="Enter US City, State, or Zip Code..."
                  style={unifiedInputStyle}
                />
              </div>

              {/* Type Select */}
              <div style={dividerLineStyle} className="hero-search-divider" />
              <div style={{ ...selectBlockStyle, position: 'relative' }} className="hero-search-select-block">
                <button
                  type="button"
                  onClick={() => setOpenDropdown(openDropdown === 'type' ? null : 'type')}
                  style={unifiedSelectTriggerStyle}
                >
                  <Home size={15} style={{ color: 'var(--text-muted)' }} />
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
                      {propertyTypes.map((type) => (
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
                          {type}
                        </div>
                      ))}
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              {/* Price Select */}
              <div style={dividerLineStyle} className="hero-search-divider" />
              <div style={{ ...selectBlockStyle, position: 'relative' }} className="hero-search-select-block">
                <button
                  type="button"
                  onClick={() => setOpenDropdown(openDropdown === 'price' ? null : 'price')}
                  style={unifiedSelectTriggerStyle}
                >
                  <DollarSign size={15} style={{ color: 'var(--text-muted)' }} />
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

              {/* Action Button */}
              <button onClick={handleSearchClick} className="btn btn-primary hero-search-btn" style={searchBtnStyle}>
                Search
              </button>
            </div>
          </motion.div>

          {/* Subtext info under the bar */}
          <motion.div variants={itemVariants} style={bottomInfoRowStyle}>
            <span>🔑 Direct buyer-to-seller legal escrow settlement</span>
            <span style={{ color: 'var(--text-muted)' }}>•</span>
            <span>Verified US Registry MLS 🇺🇸</span>
          </motion.div>

          {/* Quick filter tags */}
          <motion.div variants={itemVariants} style={tagsContainerStyle}>
            {propertyTypes.slice(1).map((type) => {
              const isActive = selectedType === type;
              return (
                <button
                  key={type}
                  onClick={() => setSelectedType(isActive ? '' : type)}
                  style={{
                    ...tagStyle,
                    backgroundColor: isActive ? 'var(--primary)' : 'var(--bg-surface)',
                    color: isActive ? '#ffffff' : 'var(--text-secondary)',
                    borderColor: isActive ? 'var(--primary)' : 'var(--border)',
                  }}
                >
                  {type}
                </button>
              );
            })}
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
};

/* Styles */
const heroWrapperStyle: React.CSSProperties = {
  position: 'relative',
  padding: '24px 0 60px 0',
  minHeight: '380px',
  overflow: 'visible',
  textAlign: 'center',
};



const heroContentStyle: React.CSSProperties = {
  maxWidth: '850px',
  margin: '0 auto',
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
};

const badgeStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  padding: '6px 14px',
  backgroundColor: 'var(--primary-light)',
  color: 'var(--primary)',
  borderRadius: 'var(--radius-full)',
  fontSize: '0.8rem',
  fontWeight: '700',
  textTransform: 'uppercase',
  letterSpacing: '0.04em',
  marginBottom: '24px',
};

const badgeIconStyle: React.CSSProperties = {
  fontSize: '1rem',
};

const headingStyle: React.CSSProperties = {
  fontSize: '2.75rem',
  lineHeight: 1.2,
  fontWeight: '800',
  marginBottom: '20px',
  color: 'var(--text-main)',
  fontFamily: 'var(--font-heading)',
  letterSpacing: '-0.03em',
};

const subheadingStyle: React.CSSProperties = {
  fontSize: '1.15rem',
  color: 'var(--text-secondary)',
  maxWidth: '780px',
  lineHeight: 1.6,
  marginBottom: '40px',
};

const filterPanelStyle: React.CSSProperties = {
  width: '100%',
  maxWidth: '900px',
  borderRadius: 'var(--radius-full)',
  border: '2px solid var(--primary)',
  backgroundColor: 'var(--bg-surface)',
  padding: '6px',
};

const unifiedRowStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  width: '100%',
  gap: '4px',
};

const inputBlockStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  flexGrow: 2,
  flexBasis: '40%',
};

const unifiedInputStyle: React.CSSProperties = {
  width: '100%',
  padding: '12px 8px',
  backgroundColor: 'transparent',
  border: 'none',
  outline: 'none',
  fontSize: '0.95rem',
  color: 'var(--text-main)',
  fontFamily: 'var(--font-body)',
};

const dividerLineStyle: React.CSSProperties = {
  width: '1px',
  height: '24px',
  backgroundColor: 'var(--border)',
};

const selectBlockStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  paddingLeft: '12px',
  flexGrow: 1,
  flexBasis: '22%',
};

const unifiedSelectTriggerStyle: React.CSSProperties = {
  background: 'none',
  border: 'none',
  outline: 'none',
  padding: '12px 24px 12px 6px',
  fontSize: '0.9rem',
  color: 'var(--text-main)',
  fontFamily: 'var(--font-body)',
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  width: '100%',
  whiteSpace: 'nowrap',
};

const customDropdownListStyle: React.CSSProperties = {
  position: 'absolute',
  top: 'calc(100% + 12px)',
  left: 0,
  minWidth: '220px',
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
  padding: '10px 14px',
  fontSize: '0.9rem',
  borderRadius: 'var(--radius-sm)',
  cursor: 'pointer',
  textAlign: 'left',
  fontFamily: 'var(--font-body)',
  transition: 'background-color var(--transition-fast), color var(--transition-fast)',
};

const searchBtnStyle: React.CSSProperties = {
  borderRadius: 'var(--radius-full)',
  padding: '12px 28px',
};

const bottomInfoRowStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'center',
  alignItems: 'center',
  gap: '12px',
  marginTop: '16px',
  fontSize: '0.8rem',
  fontWeight: '600',
  color: 'var(--text-secondary)',
};

const tagsContainerStyle: React.CSSProperties = {
  display: 'flex',
  gap: '10px',
  flexWrap: 'wrap',
  justifyContent: 'center',
  marginTop: '8px',
};

const tagStyle: React.CSSProperties = {
  padding: '8px 16px',
  borderRadius: 'var(--radius-full)',
  border: '1px solid var(--border)',
  fontSize: '0.85rem',
  fontWeight: '500',
  cursor: 'pointer',
  transition: 'all 0.2s ease',
};
export default Hero;
