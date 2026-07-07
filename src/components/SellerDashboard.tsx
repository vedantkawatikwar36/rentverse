import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { PlusCircle, Check } from 'lucide-react';
import type { Property } from '../data/properties';

interface SellerDashboardProps {
  onAddProperty: (property: Property) => void;
}

export const SellerDashboard: React.FC<SellerDashboardProps> = ({ onAddProperty }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [successMsg, setSuccessMsg] = useState(false);

  // Form states
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [type, setType] = useState<Property['type']>('Single-Family Home');
  const [priceUSD, setPriceUSD] = useState('');
  const [address, setAddress] = useState('');
  const [city, setCity] = useState('');
  const [state, setState] = useState('CA');
  const [zip, setZip] = useState('');
  const [beds, setBeds] = useState('3');
  const [baths, setBaths] = useState('2');
  const [sqft, setSqft] = useState('1800');
  const [yearBuilt] = useState('2020');
  const [schoolRating, setSchoolRating] = useState('8');
  const [hoaFeesUSD, setHoaFeesUSD] = useState('150');
  const [propertyTaxAnnualUSD, setPropertyTaxAnnualUSD] = useState('3200');
  const [blockchainEscrowEnabled, setBlockchainEscrowEnabled] = useState(true);
  const [features, setFeatures] = useState('');
  const [acceptedCryptos, setAcceptedCryptos] = useState<('BTC' | 'ETH' | 'SOL' | 'USDC')[]>(['BTC', 'ETH']);

  const usStates = ['AL', 'AK', 'AZ', 'AR', 'CA', 'CO', 'CT', 'DE', 'FL', 'GA', 'HI', 'ID', 'IL', 'IN', 'IA', 'KS', 'KY', 'LA', 'ME', 'MD', 'MA', 'MI', 'MN', 'MS', 'MO', 'MT', 'NE', 'NV', 'NH', 'NJ', 'NM', 'NY', 'NC', 'ND', 'OH', 'OK', 'OR', 'PA', 'RI', 'SC', 'SD', 'TN', 'TX', 'UT', 'VT', 'VA', 'WA', 'WV', 'WI', 'WY'];

  const handleCryptoToggle = (crypto: 'BTC' | 'ETH' | 'SOL' | 'USDC') => {
    if (acceptedCryptos.includes(crypto)) {
      if (acceptedCryptos.length > 1) {
        setAcceptedCryptos(acceptedCryptos.filter((c) => c !== crypto));
      }
    } else {
      setAcceptedCryptos([...acceptedCryptos, crypto]);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !priceUSD || !address || !city || !zip) {
      alert('Please fill out all required fields.');
      return;
    }

    // Curated high quality default mock images for new listings
    const defaultImages = [
      'https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1200&q=80',
      'https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1200&q=80'
    ];

    const newProperty: Property = {
      id: `prop-custom-${Date.now()}`,
      title,
      description: description || 'No detailed description provided.',
      type,
      priceUSD: parseFloat(priceUSD),
      address,
      city,
      state,
      zip,
      beds: parseInt(beds) || 1,
      baths: parseFloat(baths) || 1,
      sqft: parseInt(sqft) || 1000,
      yearBuilt: parseInt(yearBuilt) || 2020,
      images: defaultImages,
      schoolRating: parseInt(schoolRating) || 8,
      hoaFeesUSD: parseFloat(hoaFeesUSD) || 0,
      propertyTaxAnnualUSD: parseFloat(propertyTaxAnnualUSD) || 0,
      acceptedCryptos,
      blockchainEscrowEnabled,
      features: features ? features.split(',').map(f => f.trim()) : ['Spacious Yard', 'Modern Kitchen', 'Smart Locks']
    };

    onAddProperty(newProperty);
    setSuccessMsg(true);
    
    // Reset Form
    setTitle('');
    setDescription('');
    setPriceUSD('');
    setAddress('');
    setCity('');
    setZip('');
    
    setTimeout(() => {
      setSuccessMsg(false);
      setIsOpen(false);
    }, 2000);
  };

  return (
    <div style={containerStyle}>
      <div style={headerRowStyle}>
        <div>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontSize: '1.5rem', color: 'var(--text-main)' }}>
            List Your US Property
          </h2>
          <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)' }}>
            Sell your physical estate directly to buyers on the blockchain registry.
          </p>
        </div>
        <button onClick={() => setIsOpen(!isOpen)} className="btn btn-primary" style={{ gap: '8px' }}>
          <PlusCircle size={16} />
          <span>{isOpen ? 'Close Form' : 'New Crypto Listing'}</span>
        </button>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.3 }}
            style={{ overflow: 'hidden' }}
          >
            <form onSubmit={handleSubmit} className="glass-panel" style={formStyle}>
              {successMsg && (
                <motion.div
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  style={successBannerStyle}
                >
                  <Check size={18} />
                  <span>Success! Your property is now listed live on Rentverse.</span>
                </motion.div>
              )}

              <div style={formGridStyle}>
                {/* General Info */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <h3 style={sectionTitleStyle}>General Information</h3>
                  
                  <div className="form-group">
                    <label className="form-label">Property Title *</label>
                    <input
                      type="text"
                      className="form-control"
                      value={title}
                      onChange={(e) => setTitle(e.target.value)}
                      placeholder="e.g. Waterfront Penthouse Marina"
                      required
                    />
                  </div>

                  <div className="form-group">
                    <label className="form-label">Description</label>
                    <textarea
                      className="form-control"
                      style={{ minHeight: '100px', resize: 'vertical' }}
                      value={description}
                      onChange={(e) => setDescription(e.target.value)}
                      placeholder="Describe the architectural details, amenities, and community..."
                    />
                  </div>

                  <div style={flexRowFieldsStyle}>
                    <div className="form-group" style={{ flex: 1.5 }}>
                      <label className="form-label">Property Type</label>
                      <select
                        className="form-control"
                        value={type}
                        onChange={(e) => setType(e.target.value as Property['type'])}
                      >
                        <option value="Single-Family Home">Single-Family Home</option>
                        <option value="Condo">Condo</option>
                        <option value="Townhouse">Townhouse</option>
                        <option value="Multi-Family">Multi-Family</option>
                        <option value="Cabin">Cabin</option>
                        <option value="Luxury Estate">Luxury Estate</option>
                      </select>
                    </div>

                    <div className="form-group" style={{ flex: 1.5 }}>
                      <label className="form-label">USD Listing Price *</label>
                      <input
                        type="number"
                        className="form-control"
                        value={priceUSD}
                        onChange={(e) => setPriceUSD(e.target.value)}
                        placeholder="e.g. 1250000"
                        required
                      />
                    </div>
                  </div>

                  <div className="form-group">
                    <label className="form-label">Key Features (comma-separated)</label>
                    <input
                      type="text"
                      className="form-control"
                      value={features}
                      onChange={(e) => setFeatures(e.target.value)}
                      placeholder="e.g. Pool, Smart Kitchen, Wine Cellar, Private Deck"
                    />
                  </div>
                </div>

                {/* US Address Details & Financials */}
                <div style={{ display: 'flex', flexDirection: 'column', gap: '16px' }}>
                  <h3 style={sectionTitleStyle}>USA Details & Costs</h3>

                  <div className="form-group">
                    <label className="form-label">Street Address *</label>
                    <input
                      type="text"
                      className="form-control"
                      value={address}
                      onChange={(e) => setAddress(e.target.value)}
                      placeholder="e.g. 104 Ocean Drive"
                      required
                    />
                  </div>

                  <div style={flexRowFieldsStyle}>
                    <div className="form-group" style={{ flex: 2 }}>
                      <label className="form-label">City *</label>
                      <input
                        type="text"
                        className="form-control"
                        value={city}
                        onChange={(e) => setCity(e.target.value)}
                        placeholder="Miami"
                        required
                      />
                    </div>
                    <div className="form-group" style={{ flex: 1 }}>
                      <label className="form-label">State</label>
                      <select
                        className="form-control"
                        value={state}
                        onChange={(e) => setState(e.target.value)}
                      >
                        {usStates.map((s) => (
                          <option key={s} value={s}>{s}</option>
                        ))}
                      </select>
                    </div>
                    <div className="form-group" style={{ flex: 1.5 }}>
                      <label className="form-label">ZIP Code *</label>
                      <input
                        type="text"
                        maxLength={5}
                        className="form-control"
                        value={zip}
                        onChange={(e) => setZip(e.target.value.replace(/\D/g, ''))}
                        placeholder="33139"
                        required
                      />
                    </div>
                  </div>

                  <div style={flexRowFieldsStyle}>
                    <div className="form-group">
                      <label className="form-label">Beds</label>
                      <input
                        type="number"
                        className="form-control"
                        value={beds}
                        onChange={(e) => setBeds(e.target.value)}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Baths</label>
                      <input
                        type="number"
                        step="0.5"
                        className="form-control"
                        value={baths}
                        onChange={(e) => setBaths(e.target.value)}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Sq Ft</label>
                      <input
                        type="number"
                        className="form-control"
                        value={sqft}
                        onChange={(e) => setSqft(e.target.value)}
                      />
                    </div>
                  </div>

                  <div style={flexRowFieldsStyle}>
                    <div className="form-group">
                      <label className="form-label">Est. HOA ($/mo)</label>
                      <input
                        type="number"
                        className="form-control"
                        value={hoaFeesUSD}
                        onChange={(e) => setHoaFeesUSD(e.target.value)}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">Property Tax ($/yr)</label>
                      <input
                        type="number"
                        className="form-control"
                        value={propertyTaxAnnualUSD}
                        onChange={(e) => setPropertyTaxAnnualUSD(e.target.value)}
                      />
                    </div>
                    <div className="form-group">
                      <label className="form-label">School Rating (1-10)</label>
                      <input
                        type="number"
                        min="1"
                        max="10"
                        className="form-control"
                        value={schoolRating}
                        onChange={(e) => setSchoolRating(e.target.value)}
                      />
                    </div>
                  </div>
                </div>
              </div>

              {/* Crypto and Escrow settings */}
              <div style={cryptoSettingsContainerStyle}>
                <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
                  <label className="form-label">Accepted Cryptocurrencies (Select at least one)</label>
                  <div style={cryptoCheckGridStyle}>
                    {(['BTC', 'ETH', 'SOL', 'USDC'] as const).map((crypto) => {
                      const isChecked = acceptedCryptos.includes(crypto);
                      return (
                        <div
                          key={crypto}
                          onClick={() => handleCryptoToggle(crypto)}
                          style={{
                            ...cryptoCheckLabelStyle,
                            borderColor: isChecked ? 'var(--primary)' : 'var(--border)',
                            backgroundColor: isChecked ? 'var(--primary-light)' : 'var(--bg-surface)'
                          }}
                        >
                          <input
                            type="checkbox"
                            checked={isChecked}
                            readOnly
                            style={checkboxStyle}
                          />
                          <span style={{ fontWeight: 600 }}>{crypto} Asset</span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                <div style={toggleRowStyle}>
                  <div>
                    <span style={{ fontWeight: 700, fontSize: '0.9rem', color: 'var(--text-main)' }}>
                      Blockchain Smart Contract Escrow
                    </span>
                    <p style={{ fontSize: '0.75rem', color: 'var(--text-secondary)' }}>
                      Enabling smart contract escrows allows buyers to lock their funds safely via devnet protocols.
                    </p>
                  </div>
                  <label style={switchContainerStyle}>
                    <input
                      type="checkbox"
                      checked={blockchainEscrowEnabled}
                      onChange={(e) => setBlockchainEscrowEnabled(e.target.checked)}
                      style={switchInputStyle}
                    />
                    <span style={{
                      ...switchSliderStyle,
                      backgroundColor: blockchainEscrowEnabled ? 'var(--primary)' : 'var(--border)'
                    }}>
                      <span style={{
                        ...switchKnobStyle,
                        transform: blockchainEscrowEnabled ? 'translateX(20px)' : 'translateX(0px)'
                      }} />
                    </span>
                  </label>
                </div>
              </div>

              <div style={{ display: 'flex', justifyContent: 'flex-end', marginTop: '24px' }}>
                <button type="submit" className="btn btn-primary" style={{ padding: '12px 24px' }}>
                  Publish Escrow Listing
                </button>
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
};

/* Styles */
const containerStyle: React.CSSProperties = {
  marginTop: '40px',
  marginBottom: '40px',
  padding: '24px',
  borderRadius: 'var(--radius-lg)',
  border: '1px solid var(--border)',
  backgroundColor: 'var(--bg-surface)',
};

const headerRowStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  textAlign: 'left',
  flexWrap: 'wrap',
  gap: '16px',
};

const formStyle: React.CSSProperties = {
  marginTop: '20px',
  padding: '24px',
  borderRadius: 'var(--radius-md)',
  border: '1px solid var(--border)',
  backgroundColor: 'var(--bg-surface-elevated)',
};

const successBannerStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
  padding: '12px 16px',
  backgroundColor: 'rgba(34, 197, 94, 0.1)',
  color: '#22c55e',
  borderRadius: 'var(--radius-sm)',
  marginBottom: '20px',
  fontWeight: '600',
  fontSize: '0.9rem',
};

const formGridStyle: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: '1fr 1fr',
  gap: '32px',
};

const sectionTitleStyle: React.CSSProperties = {
  fontSize: '1rem',
  fontFamily: 'var(--font-heading)',
  fontWeight: '700',
  color: 'var(--text-main)',
  borderBottom: '1px solid var(--border)',
  paddingBottom: '8px',
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
};

const flexRowFieldsStyle: React.CSSProperties = {
  display: 'flex',
  gap: '16px',
};

const cryptoSettingsContainerStyle: React.CSSProperties = {
  borderTop: '1px solid var(--border)',
  paddingTop: '20px',
  marginTop: '20px',
  display: 'flex',
  flexDirection: 'column',
  gap: '20px',
  textAlign: 'left',
};

const cryptoCheckGridStyle: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(4, 1fr)',
  gap: '12px',
};

const cryptoCheckLabelStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
  padding: '12px',
  border: '1px solid',
  borderRadius: 'var(--radius-md)',
  cursor: 'pointer',
  userSelect: 'none',
  transition: 'all 0.2s ease',
};

const checkboxStyle: React.CSSProperties = {
  width: '16px',
  height: '16px',
  accentColor: 'var(--primary)',
};

const toggleRowStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  backgroundColor: 'var(--bg-surface)',
  padding: '16px',
  borderRadius: 'var(--radius-md)',
  border: '1px solid var(--border)',
};

const switchContainerStyle: React.CSSProperties = {
  position: 'relative',
  display: 'inline-block',
  width: '44px',
  height: '24px',
  cursor: 'pointer',
};

const switchInputStyle: React.CSSProperties = {
  opacity: 0,
  width: 0,
  height: 0,
};

const switchSliderStyle: React.CSSProperties = {
  position: 'absolute',
  top: 0,
  left: 0,
  right: 0,
  bottom: 0,
  borderRadius: '34px',
  transition: '0.3s',
  display: 'flex',
  alignItems: 'center',
  padding: '2px',
};

const switchKnobStyle: React.CSSProperties = {
  width: '20px',
  height: '20px',
  borderRadius: '50%',
  backgroundColor: '#ffffff',
  transition: '0.3s',
};
export default SellerDashboard;
