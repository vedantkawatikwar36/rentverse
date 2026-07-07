import React, { useState } from 'react';
import { Calculator, DollarSign, ShieldAlert } from 'lucide-react';
import type { CryptoRate } from '../data/cryptoRates';

interface CryptoCalculatorProps {
  rates: Record<string, CryptoRate>;
}

export const CryptoCalculator: React.FC<CryptoCalculatorProps> = ({ rates }) => {
  const [usdAmount, setUsdAmount] = useState('250000');

  const handleInputChange = (val: string) => {
    // Only allow positive numbers or empty string
    if (val === '' || /^\d*\.?\d*$/.test(val)) {
      setUsdAmount(val);
    }
  };

  const parsedUsd = parseFloat(usdAmount) || 0;

  return (
    <div style={containerStyle} className="glass-panel">
      <div style={headerStyle}>
        <Calculator size={18} style={{ color: 'var(--primary)' }} />
        <h3 style={titleStyle}>USD to Crypto Converter</h3>
      </div>
      <p style={subStyle}>
        Calculate exact real estate valuation ratios under current market pricing.
      </p>

      {/* Input Group */}
      <div className="form-group" style={{ marginBottom: '20px' }}>
        <label className="form-label">Valuation Amount (USD)</label>
        <div style={inputContainerStyle}>
          <DollarSign size={18} style={{ color: 'var(--text-muted)' }} />
          <input
            type="text"
            className="form-control"
            style={inputStyle}
            value={usdAmount}
            onChange={(e) => handleInputChange(e.target.value)}
            placeholder="Enter dollar amount..."
          />
        </div>
      </div>

      {/* Conversion Output Grid */}
      <div style={gridStyle}>
        {(['BTC', 'ETH', 'SOL', 'USDC'] as const).map((symbol) => {
          const rateObj = rates[symbol];
          const rate = rateObj?.priceUSD || 1;
          const cryptoEquivalent = parsedUsd / rate;
          
          // Est gas fee (rough mock)
          const gasFee = symbol === 'USDC' ? 1.50 : symbol === 'SOL' ? 0.05 : symbol === 'ETH' ? 18.00 : 25.00;
          const cryptoGasEquivalent = gasFee / rate;

          return (
            <div key={symbol} style={cardStyle}>
              <div style={cardHeaderStyle}>
                <span style={{ fontWeight: 'bold', color: rateObj?.iconColor }}>{symbol}</span>
                <span style={rateLabelStyle}>
                  ${rate.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 })}
                </span>
              </div>
              <div style={valueStyle}>
                {cryptoEquivalent.toLocaleString(undefined, {
                  minimumFractionDigits: symbol === 'USDC' ? 0 : 2,
                  maximumFractionDigits: symbol === 'USDC' ? 0 : 4,
                })}
              </div>
              <div style={gasStyle}>
                Est. Gas Fee: {cryptoGasEquivalent.toLocaleString(undefined, {
                  maximumFractionDigits: 5
                })}{' '}{symbol} (${gasFee.toFixed(2)})
              </div>
            </div>
          );
        })}
      </div>

      <div style={infoBoxStyle}>
        <ShieldAlert size={14} style={{ color: 'var(--text-muted)' }} />
        <span>Calculations exclude escrow smart-contract lock commission (0.15%).</span>
      </div>
    </div>
  );
};

/* Styles */
const containerStyle: React.CSSProperties = {
  padding: '24px',
  borderRadius: 'var(--radius-lg)',
  border: '1px solid var(--border)',
  backgroundColor: 'var(--bg-surface)',
  textAlign: 'left',
  width: '100%',
  marginTop: '24px',
};

const headerStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  marginBottom: '8px',
};

const titleStyle: React.CSSProperties = {
  fontSize: '1.15rem',
  fontFamily: 'var(--font-heading)',
  fontWeight: '800',
  color: 'var(--text-main)',
};

const subStyle: React.CSSProperties = {
  fontSize: '0.85rem',
  color: 'var(--text-secondary)',
  lineHeight: '1.4',
  marginBottom: '20px',
};

const inputContainerStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  backgroundColor: 'var(--bg-surface-elevated)',
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius-md)',
  padding: '0 12px',
};

const inputStyle: React.CSSProperties = {
  border: 'none',
  paddingLeft: '6px',
  backgroundColor: 'transparent',
};

const gridStyle: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(4, 1fr)',
  gap: '12px',
};

const cardStyle: React.CSSProperties = {
  backgroundColor: 'var(--bg-surface-elevated)',
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius-md)',
  padding: '12px',
};

const cardHeaderStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  fontSize: '0.8rem',
  marginBottom: '6px',
};

const rateLabelStyle: React.CSSProperties = {
  color: 'var(--text-muted)',
  fontSize: '0.75rem',
  fontWeight: 600,
};

const valueStyle: React.CSSProperties = {
  fontSize: '1.2rem',
  fontWeight: '800',
  fontFamily: 'monospace',
  color: 'var(--text-main)',
  margin: '4px 0',
};

const gasStyle: React.CSSProperties = {
  fontSize: '0.65rem',
  color: 'var(--text-muted)',
};

const infoBoxStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  marginTop: '16px',
  fontSize: '0.75rem',
  color: 'var(--text-muted)',
};
export default CryptoCalculator;
