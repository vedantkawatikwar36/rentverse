import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ShieldAlert, GraduationCap, DollarSign, Calendar, MapPin, Check, Wallet, Building, ArrowRight, ShieldCheck } from 'lucide-react';
import type { Property } from '../data/properties';
import type { CryptoRate } from '../data/cryptoRates';

interface PropertyDetailsPageProps {
  property: Property | null;
  rates: Record<string, CryptoRate>;
  walletConnected: boolean;
  onConnectWallet: () => void;
  onInitiatePurchase: (property: Property) => void;
}

export const PropertyDetailsPage: React.FC<PropertyDetailsPageProps> = ({
  property,
  rates,
  walletConnected,
  onConnectWallet,
  onInitiatePurchase,
}) => {
  const [activeImageIndex, setActiveImageIndex] = useState(0);
  if (!property) return null;

  return (
    <div className="container" style={pageContainerStyle}>
        <div className="glass-panel" style={{ ...pageContentStyle, marginTop: 0 }}>
          
          {/* Top Full-Width Header: Title, Badge & Location in Single Row */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', marginBottom: '16px', borderBottom: '1px solid var(--border)', paddingBottom: '14px', flexWrap: 'wrap', gap: '16px' }}>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <span className="badge badge-primary" style={{ padding: '4px 10px', fontSize: '0.7rem' }}>{property.type}</span>
              <h2 style={{ ...modalTitleStyle, fontSize: '1.75rem', margin: 0 }}>{property.title}</h2>
            </div>
            <div style={{ ...locationDetailStyle, fontSize: '0.9rem', color: 'var(--text-secondary)', fontWeight: 500 }}>
              <MapPin size={16} style={{ color: 'var(--primary)' }} />
              <span>{property.address}, {property.city}, {property.state} {property.zip}</span>
            </div>
          </div>

          {/* Grid Layout */}
          <div style={gridStyle} className="details-grid">
            {/* Left Side: Images & Detailed Specs */}
            <div style={leftColStyle}>
              {/* Active Image */}
              <div style={galleryContainerStyle}>
                <img
                  src={property.images[activeImageIndex]}
                  alt={property.title}
                  style={mainGalleryImageStyle}
                />
                
                {/* Thumbnails row */}
                {property.images.length > 1 && (
                  <div style={thumbnailsContainerStyle}>
                    {property.images.map((img, idx) => (
                      <div
                        key={idx}
                        onClick={() => setActiveImageIndex(idx)}
                        style={{
                          ...thumbnailWrapperStyle,
                          borderColor: idx === activeImageIndex ? 'var(--primary)' : 'var(--border)',
                          transform: idx === activeImageIndex ? 'scale(1.05)' : 'scale(1.0)',
                        }}
                      >
                        <img src={img} alt="" style={thumbnailImgStyle} />
                      </div>
                    ))}
                  </div>
                )}
              </div>

              {/* Description */}
              <div style={sectionBoxStyle}>
                <h4 style={sectionTitleStyle}>Description</h4>
                <p style={descriptionTextStyle}>{property.description}</p>
              </div>

              {/* USA Specific Home Specs and Costs */}
              <div style={sectionBoxStyle}>
                <h4 style={sectionTitleStyle}>US Listing Details & Financials</h4>
                <div style={specsDetailGridStyle} className="specs-detail-grid">
                  <div style={specDetailItemStyle}>
                    <Calendar size={18} style={{ color: 'var(--text-muted)' }} />
                    <div>
                      <div style={specLabelStyle}>Year Built</div>
                      <div style={specValueStyle}>{property.yearBuilt}</div>
                    </div>
                  </div>
                  <div style={specDetailItemStyle}>
                    <GraduationCap size={18} style={{ color: 'var(--text-muted)' }} />
                    <div>
                      <div style={specLabelStyle}>School District Rating</div>
                      <div style={specValueStyle}>
                        {property.schoolRating}/10 
                        <span style={schoolRatingLabelStyle(property.schoolRating)}>
                          {property.schoolRating >= 9 ? ' Excellent' : ' Good'}
                        </span>
                      </div>
                    </div>
                  </div>
                  <div style={specDetailItemStyle}>
                    <DollarSign size={18} style={{ color: 'var(--text-muted)' }} />
                    <div>
                      <div style={specLabelStyle}>Est. Monthly HOA</div>
                      <div style={specValueStyle}>
                        {property.hoaFeesUSD > 0 ? `$${property.hoaFeesUSD}/mo` : 'No HOA Fees'}
                      </div>
                    </div>
                  </div>
                  <div style={specDetailItemStyle}>
                    <Building size={18} style={{ color: 'var(--text-muted)' }} />
                    <div>
                      <div style={specLabelStyle}>Annual Property Tax</div>
                      <div style={specValueStyle}>
                        ${property.propertyTaxAnnualUSD.toLocaleString()}/yr
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              {/* Key Features List */}
              <div style={sectionBoxStyle}>
                <h4 style={sectionTitleStyle}>Amenities & Key Features</h4>
                <div style={featuresGridStyle}>
                  {property.features.map((feature, idx) => (
                    <div key={idx} style={featureItemStyle}>
                      <span style={checkIconContainerStyle}>
                        <Check size={12} style={{ color: '#22c55e' }} />
                      </span>
                      <span style={{ fontSize: '0.9rem', color: 'var(--text-secondary)' }}>{feature}</span>
                    </div>
                  ))}
                </div>
              </div>
            </div>

            {/* Right Side: Escrow Purchasing Actions */}
            <div style={rightColStyle}>
              <div style={escrowCardStyle} className="glass-panel">
                <h3 style={{ fontSize: '1.25rem', marginBottom: '16px', fontFamily: 'var(--font-heading)' }}>
                  Purchase Options
                </h3>

                {/* Main Price Tag */}
                <div style={priceContainerStyle}>
                  <span style={{ fontSize: '0.8rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase' }}>
                    USD Valuation
                  </span>
                  <span style={priceUSDStyle}>${property.priceUSD.toLocaleString()}</span>
                </div>

                {/* Crypto Conversion Panel */}
                <div style={cryptoOptionsContainerStyle}>
                  <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)', fontWeight: 600, textTransform: 'uppercase', marginBottom: '8px', display: 'block' }}>
                    Crypto Conversion Price Rates
                  </span>
                  <div style={cryptoPriceListStyle}>
                    {property.acceptedCryptos.map((symbol) => {
                      const rate = rates[symbol]?.priceUSD || 1;
                      const cryptoVal = property.priceUSD / rate;
                      return (
                        <div key={symbol} style={cryptoPriceRowStyle}>
                          <div style={{ display: 'flex', alignItems: 'center', gap: '8px' }}>
                            <span style={{ color: rates[symbol]?.iconColor, fontWeight: 'bold' }}>{symbol}</span>
                            <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                              @ ${rate.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                            </span>
                          </div>
                          <span style={cryptoCalculatedValStyle}>
                            {cryptoVal.toLocaleString(undefined, {
                              minimumFractionDigits: symbol === 'USDC' ? 0 : 2,
                              maximumFractionDigits: symbol === 'USDC' ? 0 : 4,
                            })}
                          </span>
                        </div>
                      );
                    })}
                  </div>
                </div>

                {/* Escrow Details */}
                <div style={escrowBadgeContainerStyle}>
                  {property.blockchainEscrowEnabled ? (
                    <div style={escrowSuccessStyle}>
                      <ShieldCheck size={20} />
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '0.85rem' }}>Blockchain Smart-Contract Escrow</div>
                        <div style={{ fontSize: '0.75rem', opacity: 0.9 }}>
                          Purchase funds are secure in decentralized trust accounts until the deed of title is legally assigned.
                        </div>
                      </div>
                    </div>
                  ) : (
                    <div style={escrowWarningStyle}>
                      <ShieldAlert size={20} />
                      <div>
                        <div style={{ fontWeight: 700, fontSize: '0.85rem' }}>Standard Buyer Escrow</div>
                        <div style={{ fontSize: '0.75rem', opacity: 0.9 }}>
                          This property uses manual crypto clearing. Verified title transfers take between 5–10 business days.
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Interactive Purchase Button or Connector */}
                {!walletConnected ? (
                  <div style={promptConnectorStyle}>
                    <div style={promptHeaderStyle}>
                      <Wallet size={16} style={{ color: 'var(--primary)' }} />
                      <span style={{ fontSize: '0.85rem', fontWeight: 600 }}>Wallet Connection Required</span>
                    </div>
                    <p style={promptBodyStyle}>
                      Connect your crypto wallet to complete automated checkout & secure the deed smart-contract locking.
                    </p>
                    <button onClick={onConnectWallet} className="btn btn-primary" style={{ width: '100%' }}>
                      Connect Crypto Wallet
                    </button>
                  </div>
                ) : (
                  <motion.button
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => onInitiatePurchase(property)}
                    className="btn btn-primary animate-pulse-glow"
                    style={{ width: '100%', padding: '16px', fontSize: '1rem', marginTop: '24px', gap: '8px' }}
                  >
                    <span>Initiate Purchase with Crypto</span>
                    <ArrowRight size={18} />
                  </motion.button>
                )}

                <div style={secureStampStyle}>
                  🛡️ Certified USA Deeds Registries Encrypted
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
  );
};

const pageContainerStyle: React.CSSProperties = {
  paddingTop: '0',
  paddingBottom: '60px',
  width: '100%',
};

const pageContentStyle: React.CSSProperties = {
  position: 'relative',
  width: '100%',
  padding: '32px',
  backgroundColor: 'var(--bg-surface)',
  border: 'none',
  borderRadius: 'var(--radius-lg)',
  marginTop: '0',
};



const gridStyle: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: '1.4fr 1fr',
  gap: '32px',
  marginTop: '12px',
};

const leftColStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  textAlign: 'left',
};

const rightColStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
};

const galleryContainerStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '12px',
};

const mainGalleryImageStyle: React.CSSProperties = {
  width: '100%',
  height: '290px',
  objectFit: 'cover',
  borderRadius: 'var(--radius-md)',
  backgroundColor: '#000',
};

const thumbnailsContainerStyle: React.CSSProperties = {
  display: 'flex',
  gap: '8px',
  overflowX: 'auto',
};

const thumbnailWrapperStyle: React.CSSProperties = {
  width: '66px',
  height: '44px',
  borderRadius: 'var(--radius-sm)',
  overflow: 'hidden',
  cursor: 'pointer',
  border: '2px solid transparent',
  transition: 'all 0.2s ease',
};

const thumbnailImgStyle: React.CSSProperties = {
  width: '100%',
  height: '100%',
  objectFit: 'cover',
};

const modalTitleStyle: React.CSSProperties = {
  fontSize: '2rem',
  fontFamily: 'var(--font-heading)',
  fontWeight: '800',
  color: 'var(--text-main)',
  lineHeight: 1.2,
};

const locationDetailStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '6px',
  color: 'var(--text-secondary)',
  fontSize: '0.95rem',
  marginTop: '6px',
  fontWeight: 500,
};

const sectionBoxStyle: React.CSSProperties = {
  marginTop: '24px',
  borderTop: '1px solid var(--border)',
  paddingTop: '20px',
};

const sectionTitleStyle: React.CSSProperties = {
  fontSize: '1rem',
  fontFamily: 'var(--font-heading)',
  fontWeight: '700',
  color: 'var(--text-main)',
  marginBottom: '12px',
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
};

const descriptionTextStyle: React.CSSProperties = {
  fontSize: '0.95rem',
  color: 'var(--text-secondary)',
  lineHeight: '1.6',
};

const specsDetailGridStyle: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(2, 1fr)',
  gap: '20px',
};

const specDetailItemStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
};

const specLabelStyle: React.CSSProperties = {
  fontSize: '0.75rem',
  color: 'var(--text-muted)',
  fontWeight: '600',
};

const specValueStyle: React.CSSProperties = {
  fontSize: '0.95rem',
  fontWeight: '700',
  color: 'var(--text-main)',
};

const schoolRatingLabelStyle = (rating: number): React.CSSProperties => ({
  fontWeight: 'normal',
  fontSize: '0.8rem',
  color: rating >= 9 ? '#22c55e' : 'var(--primary)',
});

const featuresGridStyle: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(2, 1fr)',
  gap: '12px',
};

const featureItemStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '10px',
};

const checkIconContainerStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  width: '20px',
  height: '20px',
  borderRadius: '50%',
  backgroundColor: 'rgba(34, 197, 94, 0.1)',
};

const escrowCardStyle: React.CSSProperties = {
  padding: '24px',
  borderRadius: 'var(--radius-lg)',
  border: '1px solid var(--border)',
  backgroundColor: 'var(--bg-surface-elevated)',
  position: 'sticky',
  top: '90px',
  textAlign: 'left',
};

const priceContainerStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  borderBottom: '1px solid var(--border)',
  paddingBottom: '16px',
  marginBottom: '16px',
};

const priceUSDStyle: React.CSSProperties = {
  fontSize: '2.25rem',
  fontWeight: '800',
  color: 'var(--text-main)',
  fontFamily: 'var(--font-heading)',
  letterSpacing: '-0.02em',
};

const cryptoOptionsContainerStyle: React.CSSProperties = {
  marginBottom: '20px',
};

const cryptoPriceListStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
};

const cryptoPriceRowStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '10px 12px',
  backgroundColor: 'var(--bg-surface)',
  borderRadius: 'var(--radius-sm)',
  border: '1px solid var(--border)',
};

const cryptoCalculatedValStyle: React.CSSProperties = {
  fontFamily: 'monospace',
  fontWeight: '700',
  color: 'var(--text-main)',
};

const escrowBadgeContainerStyle: React.CSSProperties = {
  marginBottom: '24px',
};

const escrowSuccessStyle: React.CSSProperties = {
  display: 'flex',
  gap: '12px',
  padding: '12px',
  borderRadius: 'var(--radius-md)',
  backgroundColor: 'rgba(34, 197, 94, 0.08)',
  border: '1px solid rgba(34, 197, 94, 0.2)',
  color: '#22c55e',
};

const escrowWarningStyle: React.CSSProperties = {
  display: 'flex',
  gap: '12px',
  padding: '12px',
  borderRadius: 'var(--radius-md)',
  backgroundColor: 'rgba(234, 179, 8, 0.08)',
  border: '1px solid rgba(234, 179, 8, 0.2)',
  color: 'rgb(234, 179, 8)',
};

const promptConnectorStyle: React.CSSProperties = {
  border: '1px solid var(--border)',
  backgroundColor: 'var(--bg-surface)',
  borderRadius: 'var(--radius-md)',
  padding: '16px',
};

const promptHeaderStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  marginBottom: '8px',
  color: 'var(--text-main)',
};

const promptBodyStyle: React.CSSProperties = {
  fontSize: '0.85rem',
  color: 'var(--text-secondary)',
  lineHeight: '1.4',
  marginBottom: '16px',
};

const secureStampStyle: React.CSSProperties = {
  fontSize: '0.75rem',
  color: 'var(--text-muted)',
  fontWeight: 600,
  textAlign: 'center',
  marginTop: '16px',
};

export default PropertyDetailsPage;
