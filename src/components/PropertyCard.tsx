import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { BedDouble, Bath, Maximize2, Shield, ArrowRight } from 'lucide-react';
import type { Property } from '../data/properties';

interface PropertyCardProps {
  property: Property;
  onViewDetails: (property: Property) => void;
}

export const PropertyCard: React.FC<PropertyCardProps> = ({ property, onViewDetails }) => {
  const [currentImageIndex, setCurrentImageIndex] = useState(0);
  const [isHovered, setIsHovered] = useState(false);

  const nextImage = (e: React.MouseEvent) => {
    e.stopPropagation();
    setCurrentImageIndex((prev) => (prev + 1) % property.images.length);
  };

  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.95 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.95 }}
      transition={{ duration: 0.3 }}
      className="glass-panel"
      style={cardStyle}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={() => setIsHovered(false)}
      onClick={() => onViewDetails(property)}
    >
      {/* Property Image Container */}
      <div style={imageContainerStyle}>
        <img
          src={property.images[currentImageIndex]}
          alt={property.title}
          style={{
            ...imageStyle,
            transform: isHovered ? 'scale(1.05)' : 'scale(1.00)',
          }}
        />

        {/* Floating details */}
        <div style={floatingTopBarStyle}>
          <span className="badge" style={{ ...badgeStyle, backgroundColor: 'var(--primary)', color: '#ffffff' }}>
            {property.type}
          </span>
          {property.blockchainEscrowEnabled && (
            <span className="badge" style={{ ...badgeStyle, backgroundColor: '#22c55e', color: '#ffffff', gap: '4px' }}>
              <Shield size={12} />
              <span>Escrow</span>
            </span>
          )}
        </div>

        {/* Carousel indicators if multiple images exist */}
        {property.images.length > 1 && (
          <div style={carouselDotsStyle}>
            {property.images.map((_, i) => (
              <span
                key={i}
                style={{
                  ...carouselDotStyle,
                  backgroundColor: i === currentImageIndex ? 'var(--primary)' : 'rgba(255,255,255,0.6)',
                  width: i === currentImageIndex ? '12px' : '6px',
                }}
              />
            ))}
          </div>
        )}

        {/* Quick next photo overlay tap */}
        {property.images.length > 1 && isHovered && (
          <button style={nextBtnStyle} onClick={nextImage}>
            <ArrowRight size={14} />
          </button>
        )}
      </div>

      {/* Property Info Content */}
      <div style={cardContentStyle}>
        <div style={locationStyle}>
          {property.city}, {property.state} {property.zip}
        </div>
        <h3 style={titleStyle}>{property.title}</h3>
        
        {/* Core USA House Specs */}
        <div style={specsRowStyle}>
          <div style={specItemStyle}>
            <BedDouble size={16} />
            <span>{property.beds} Beds</span>
          </div>
          <div style={specItemStyle}>
            <Bath size={16} />
            <span>{property.baths} Baths</span>
          </div>
          <div style={specItemStyle}>
            <Maximize2 size={16} />
            <span>{property.sqft.toLocaleString()} Sq Ft</span>
          </div>
        </div>

        {/* Accepts Crypto Row */}
        <div style={{ display: 'flex', gap: '4px', alignItems: 'center', marginBottom: '4px' }}>
          <span style={{ fontSize: '0.65rem', color: 'var(--text-muted)', fontWeight: 700, textTransform: 'uppercase', marginRight: '4px' }}>Accepts:</span>
          {property.acceptedCryptos.map((crypto) => (
            <span key={crypto} style={acceptedCoinLabelStyle(crypto)}>
              {crypto}
            </span>
          ))}
        </div>

        {/* Bottom Row: Price and Explore Button */}
        <div style={pricingRowStyle}>
          <div style={{ display: 'flex', flexDirection: 'column' }}>
            <span style={priceLabelStyle}>USD Price</span>
            <span style={usdPriceStyle}>${property.priceUSD.toLocaleString()}</span>
          </div>
          
          <button className="btn btn-outline" style={exploreBtnStyle}>
            <span>Explore</span>
            <ArrowRight size={14} />
          </button>
        </div>
      </div>
    </motion.div>
  );
};

const badgeStyle: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  padding: '5px 12px',
  fontSize: '0.7rem',
  fontWeight: '700',
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
  borderRadius: 'var(--radius-full)',
  border: 'none',
};

const exploreBtnStyle: React.CSSProperties = {
  display: 'inline-flex',
  alignItems: 'center',
  gap: '6px',
  fontSize: '0.8rem',
  fontWeight: '700',
  padding: '7px 15px',
  borderRadius: 'var(--radius-md)',
  border: '1.5px solid var(--primary)',
  color: 'var(--primary)',
  backgroundColor: 'transparent',
  cursor: 'pointer',
  transition: 'all var(--transition-fast)',
};

const cardStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  overflow: 'hidden',
  cursor: 'pointer',
  height: '100%',
  transition: 'transform 0.3s cubic-bezier(0.4, 0, 0.2, 1)',
  border: '1px solid var(--border)',
};

const imageContainerStyle: React.CSSProperties = {
  position: 'relative',
  height: '190px',
  overflow: 'hidden',
  backgroundColor: '#000000',
};

const imageStyle: React.CSSProperties = {
  width: '100%',
  height: '100%',
  objectFit: 'cover',
  transition: 'transform 0.5s ease',
};

const floatingTopBarStyle: React.CSSProperties = {
  position: 'absolute',
  top: '12px',
  left: '12px',
  right: '12px',
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  zIndex: 10,
};

const carouselDotsStyle: React.CSSProperties = {
  position: 'absolute',
  bottom: '12px',
  left: '50%',
  transform: 'translateX(-50%)',
  display: 'flex',
  gap: '4px',
  alignItems: 'center',
};

const carouselDotStyle: React.CSSProperties = {
  height: '6px',
  borderRadius: '50%',
  transition: 'all 0.2s ease',
};

const nextBtnStyle: React.CSSProperties = {
  position: 'absolute',
  right: '12px',
  bottom: '12px',
  backgroundColor: 'rgba(0, 0, 0, 0.5)',
  border: 'none',
  borderRadius: '50%',
  width: '28px',
  height: '28px',
  color: '#ffffff',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  cursor: 'pointer',
};

const cardContentStyle: React.CSSProperties = {
  padding: '16px',
  display: 'flex',
  flexDirection: 'column',
  flexGrow: 1,
  textAlign: 'left',
};

const locationStyle: React.CSSProperties = {
  fontSize: '0.8rem',
  color: 'var(--text-muted)',
  fontWeight: '700',
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
  marginBottom: '6px',
};

const titleStyle: React.CSSProperties = {
  fontSize: '1.15rem',
  fontWeight: '700',
  marginBottom: '10px',
  color: 'var(--text-main)',
  fontFamily: 'var(--font-heading)',
  lineHeight: '1.25',
};

const specsRowStyle: React.CSSProperties = {
  display: 'flex',
  gap: '16px',
  fontSize: '0.85rem',
  color: 'var(--text-secondary)',
  marginBottom: '10px',
};

const specItemStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '6px',
};

const pricingRowStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  marginTop: '12px',
  paddingTop: '12px',
  borderTop: '1px solid var(--border)',
};

const priceLabelStyle: React.CSSProperties = {
  fontSize: '0.7rem',
  color: 'var(--text-muted)',
  fontWeight: '600',
  textTransform: 'uppercase',
  marginBottom: '1px',
};

const usdPriceStyle: React.CSSProperties = {
  fontFamily: 'var(--font-heading)',
  fontSize: '1.2rem',
  fontWeight: '800',
  color: 'var(--text-main)',
};

const acceptedCoinLabelStyle = (symbol: string): React.CSSProperties => {
  const colors: Record<string, string> = {
    BTC: '#eab308',
    ETH: '#6366f1',
    SOL: '#10b981',
    USDC: '#3b82f6',
  };
  return {
    fontSize: '0.65rem',
    fontWeight: 'bold',
    color: colors[symbol] || 'var(--primary)',
    backgroundColor: 'var(--bg-surface-elevated)',
    border: '1px solid var(--border)',
    borderRadius: '4px',
    padding: '2px 6px',
  };
};
export default PropertyCard;
