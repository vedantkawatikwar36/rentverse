import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ShieldCheck, Timer, ArrowRight, Loader2, CheckCircle2, Wallet, Landmark, FileCheck2, Cpu } from 'lucide-react';
import type { Property } from '../data/properties';
import type { CryptoRate } from '../data/cryptoRates';

interface CheckoutWizardProps {
  property: Property | null;
  rates: Record<string, CryptoRate>;
  onClose: () => void;
  walletConnected: boolean;
  walletAddress: string;
  walletType: string;
  onConnectWallet: (type?: string) => void;
  onPurchaseSuccess: (propertyId: string) => void;
}

type CheckoutStep = 'lock-price' | 'verify-wallet' | 'blockchain-escrow' | 'success';

export const CheckoutWizard: React.FC<CheckoutWizardProps> = ({
  property,
  rates,
  onClose,
  walletConnected,
  walletAddress,
  walletType,
  onConnectWallet,
  onPurchaseSuccess,
}) => {
  const [step, setStep] = useState<CheckoutStep>('lock-price');
  const [selectedCrypto, setSelectedCrypto] = useState<'BTC' | 'ETH' | 'SOL' | 'USDC'>('BTC');
  const [lockedRate, setLockedRate] = useState<number>(0);
  const [timerCount, setTimerCount] = useState<number>(15);
  const [blockchainProgress, setBlockchainProgress] = useState<number>(0);
  const [txStage, setTxStage] = useState<string>('');
  const [isProcessing, setIsProcessing] = useState<boolean>(false);
  const [txHash, setTxHash] = useState<string>('');

  if (!property) return null;

  // Initialize locked rate
  useEffect(() => {
    if (rates[selectedCrypto]) {
      setLockedRate(rates[selectedCrypto].priceUSD);
    }
  }, [selectedCrypto, property, rates]);

  // Handle timer countdown
  useEffect(() => {
    if (step !== 'lock-price') return;
    
    const interval = setInterval(() => {
      setTimerCount((prev) => {
        if (prev <= 1) {
          // Reset timer and fetch latest rate
          if (rates[selectedCrypto]) {
            setLockedRate(rates[selectedCrypto].priceUSD);
          }
          return 15;
        }
        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [step, selectedCrypto, rates]);

  // Blockchain progress simulator
  useEffect(() => {
    if (step !== 'blockchain-escrow' || !isProcessing) return;

    const stages = [
      { progress: 15, text: 'Broadcasting contract transaction to validator pool...' },
      { progress: 40, text: 'Acquiring consensus signatures (1/3 nodes verified)...' },
      { progress: 65, text: 'Escrow contract lock finalized. Escrow Address: 0x82f...d81a' },
      { progress: 85, text: 'Minting title deed NFT on the property registry network...' },
      { progress: 100, text: 'Transaction complete! Legal deed verified.' },
    ];

    let currentStageIndex = 0;
    setTxStage(stages[0].text);

    const interval = setInterval(() => {
      currentStageIndex += 1;
      if (currentStageIndex < stages.length) {
        setBlockchainProgress(stages[currentStageIndex].progress);
        setTxStage(stages[currentStageIndex].text);
      } else {
        clearInterval(interval);
        // Mint hash
        const hash = '0x' + Array.from({ length: 40 }, () => Math.floor(Math.random() * 16).toString(16)).join('');
        setTxHash(hash);
        setIsProcessing(false);
        setStep('success');
        onPurchaseSuccess(property.id);
      }
    }, 700);

    return () => clearInterval(interval);
  }, [step, isProcessing, property.id, onPurchaseSuccess]);

  const cryptoAmount = property.priceUSD / (lockedRate || 1);

  // Flow handlers
  const handleProceedToVerify = () => {
    if (!walletConnected) {
      onConnectWallet();
      return;
    }
    setStep('verify-wallet');
  };

  const handleWalletVerified = () => {
    setStep('blockchain-escrow');
  };

  const startBlockchainEscrow = () => {
    setIsProcessing(true);
  };

  // Render Helpers
  const renderHeader = () => {
    const steps: { key: CheckoutStep; label: string }[] = [
      { key: 'lock-price', label: 'Rate Lock' },
      { key: 'verify-wallet', label: 'Identity' },
      { key: 'blockchain-escrow', label: 'Escrow' },
      { key: 'success', label: 'Deed NFT' },
    ];

    return (
      <div style={wizardHeaderContainerStyle}>
        {steps.map((s, idx) => {
          const isActive = step === s.key;
          const isCompleted = 
            (step === 'verify-wallet' && idx === 0) ||
            (step === 'blockchain-escrow' && idx <= 1) ||
            (step === 'success' && idx <= 2);

          return (
            <React.Fragment key={s.key}>
              {idx > 0 && (
                <div style={{
                  ...wizardLineStyle,
                  backgroundColor: isCompleted ? 'var(--primary)' : 'var(--border)'
                }} />
              )}
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '6px' }}>
                <div style={{
                  ...wizardCircleStyle,
                  backgroundColor: isActive ? 'var(--primary)' : isCompleted ? 'var(--primary-light)' : 'var(--bg-surface-elevated)',
                  borderColor: isActive || isCompleted ? 'var(--primary)' : 'var(--border)',
                  color: isActive ? '#ffffff' : isCompleted ? 'var(--primary)' : 'var(--text-muted)'
                }}>
                  {isCompleted ? <CheckCircle2 size={14} /> : idx + 1}
                </div>
                <span style={{
                  fontSize: '0.7rem',
                  fontWeight: isActive ? '700' : '500',
                  color: isActive ? 'var(--text-main)' : 'var(--text-muted)',
                  textTransform: 'uppercase'
                }}>
                  {s.label}
                </span>
              </div>
            </React.Fragment>
          );
        })}
      </div>
    );
  };

  return (
    <div className="container" style={checkoutContainerStyle}>
      <div className="glass-panel" style={checkoutContentStyle}>
        {/* Title */}
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '24px' }}>
          <div>
            <h3 style={{ fontSize: '1.5rem', fontFamily: 'var(--font-heading)', fontWeight: 800 }}>Real Estate Crypto Escrow Checkout</h3>
            <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginTop: '4px' }}>{property.title}</p>
          </div>
        </div>

        {/* Multi-step Header Indicators */}
        {renderHeader()}

        <div style={stepContentContainerStyle}>
          <AnimatePresence mode="wait">
            
            {/* STEP 1: Rate Lock */}
            {step === 'lock-price' && (
              <motion.div
                key="step-1"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                style={flowSectionStyle}
              >
                <div style={timerCardStyle}>
                  <div style={{ display: 'flex', alignItems: 'center', gap: '8px', color: 'var(--primary)' }}>
                    <Timer size={18} className="animate-pulse-glow" style={{ borderRadius: '50%' }} />
                    <span style={{ fontWeight: 700, fontSize: '0.9rem' }}>Real-time Crypto Exchange Rate Lock</span>
                  </div>
                  <div style={timerCountdownCircleStyle}>
                    <span style={{ fontSize: '1.25rem', fontWeight: 800 }}>{timerCount}s</span>
                  </div>
                </div>

                <div style={{ margin: '20px 0' }}>
                  <div style={labelLabelStyle}>Select Payment Crypto Asset</div>
                  <div style={cryptoSelectorGridStyle}>
                    {property.acceptedCryptos.map((symbol) => (
                      <button
                        key={symbol}
                        onClick={() => setSelectedCrypto(symbol)}
                        style={{
                          ...cryptoCardOptionStyle,
                          borderColor: selectedCrypto === symbol ? 'var(--primary)' : 'var(--border)',
                          backgroundColor: selectedCrypto === symbol ? 'var(--primary-light)' : 'var(--bg-surface)'
                        }}
                      >
                        <span style={{ fontSize: '1.25rem', color: rates[symbol]?.iconColor }}>{symbol}</span>
                        <div style={{ textAlign: 'left' }}>
                          <div style={{ fontWeight: 700, fontSize: '0.85rem' }}>{rates[symbol]?.name}</div>
                          <div style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>
                            ${rates[symbol]?.priceUSD.toLocaleString(undefined, { maximumFractionDigits: 2 })}
                          </div>
                        </div>
                      </button>
                    ))}
                  </div>
                </div>

                {/* Calculation breakdown */}
                <div style={breakdownContainerStyle}>
                  <div style={breakdownRowStyle}>
                    <span>USD Purchase Price:</span>
                    <span style={{ fontWeight: 600 }}>${property.priceUSD.toLocaleString()}</span>
                  </div>
                  <div style={breakdownRowStyle}>
                    <span>Locked Exchange Rate:</span>
                    <span>1 {selectedCrypto} = ${lockedRate.toLocaleString()} USD</span>
                  </div>
                  <div style={{ ...breakdownRowStyle, borderTop: '1px solid var(--border)', paddingTop: '10px', marginTop: '10px' }}>
                    <span style={{ fontWeight: 700 }}>Total Crypto Due:</span>
                    <span style={finalCryptoPriceStyle}>
                      {cryptoAmount.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 4 })} {selectedCrypto}
                    </span>
                  </div>
                </div>

                <button onClick={handleProceedToVerify} className="btn btn-primary" style={{ width: '100%', padding: '14px', marginTop: '20px', gap: '8px' }}>
                  <span>Accept Quote & Verify Identity</span>
                  <ArrowRight size={16} />
                </button>
              </motion.div>
            )}

            {/* STEP 2: Wallet Verification */}
            {step === 'verify-wallet' && (
              <motion.div
                key="step-2"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                style={flowSectionStyle}
              >
                <div style={verifyBoxStyle}>
                  <div style={verifyCircleStyle}>
                    <Wallet size={32} style={{ color: 'var(--primary)' }} />
                  </div>
                  <h4 style={{ fontWeight: 700, margin: '12px 0 6px 0', fontFamily: 'var(--font-heading)' }}>Verify Connected Identity</h4>
                  <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', textAlign: 'center', maxWidth: '300px' }}>
                    Ensure you are connecting the appropriate wallet keys configured for real estate smart escrows.
                  </p>
                </div>

                <div style={walletDetailsBoxStyle}>
                  <div style={walletRowStyle}>
                    <span style={walletLabelStyle}>Connected App:</span>
                    <span style={walletValueStyle}>{walletType} Extension</span>
                  </div>
                  <div style={walletRowStyle}>
                    <span style={walletLabelStyle}>Public Key Hash:</span>
                    <span style={{ ...walletValueStyle, fontFamily: 'monospace' }}>{walletAddress}</span>
                  </div>
                  <div style={walletRowStyle}>
                    <span style={walletLabelStyle}>Escrow Target Network:</span>
                    <span style={walletValueStyle}>USA Escrow Registry</span>
                  </div>
                  <div style={walletRowStyle}>
                    <span style={walletLabelStyle}>Calculated Gas Fee:</span>
                    <span style={{ ...walletValueStyle, color: '#22c55e' }}>~ 0.0035 {selectedCrypto}</span>
                  </div>
                </div>

                <div style={actionButtonGroupStyle}>
                  <button onClick={() => setStep('lock-price')} className="btn btn-secondary" style={{ flex: 1 }}>
                    Back
                  </button>
                  <button onClick={handleWalletVerified} className="btn btn-primary" style={{ flex: 1.5, gap: '8px' }}>
                    <span>Initialize Escrow Deposit</span>
                    <ArrowRight size={16} />
                  </button>
                </div>
              </motion.div>
            )}

            {/* STEP 3: Blockchain Escrow Processing */}
            {step === 'blockchain-escrow' && (
              <motion.div
                key="step-3"
                initial={{ opacity: 0, x: 10 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -10 }}
                style={{ ...flowSectionStyle, textAlign: 'center' }}
              >
                {!isProcessing ? (
                  <>
                    <div style={confirmBadgeContainerStyle}>
                      <ShieldCheck size={48} style={{ color: '#22c55e' }} />
                    </div>
                    <h4 style={{ fontSize: '1.25rem', fontWeight: 800, marginBottom: '8px', fontFamily: 'var(--font-heading)' }}>
                      Ready to Broadcast Purchase
                    </h4>
                    <p style={{ fontSize: '0.9rem', color: 'var(--text-secondary)', marginBottom: '24px', maxWidth: '380px' }}>
                      You are committing <strong style={{ color: 'var(--text-main)' }}>{cryptoAmount.toFixed(4)} {selectedCrypto}</strong> to the automated decentralized escrow smart-contract. 
                      Title deed transfer documents will compile instantly.
                    </p>

                    <div style={financialCardStyle}>
                      <div style={fRowStyle}>
                        <span>Property Deed Value:</span>
                        <span>${property.priceUSD.toLocaleString()} USD</span>
                      </div>
                      <div style={fRowStyle}>
                        <span>Locked Rate Quote:</span>
                        <span>${lockedRate.toLocaleString()} / {selectedCrypto}</span>
                      </div>
                      <div style={{ ...fRowStyle, borderTop: '1px solid var(--border)', paddingTop: '8px', marginTop: '8px', fontWeight: 700 }}>
                        <span>Final Deposit:</span>
                        <span style={{ color: 'var(--primary)' }}>{cryptoAmount.toFixed(4)} {selectedCrypto}</span>
                      </div>
                    </div>

                    <div style={actionButtonGroupStyle}>
                      <button onClick={() => setStep('verify-wallet')} className="btn btn-secondary" style={{ flex: 1 }}>
                        Back
                      </button>
                      <button onClick={startBlockchainEscrow} className="btn btn-primary" style={{ flex: 2, padding: '14px', gap: '8px' }}>
                        <span>Broad Cast Escrow Payment</span>
                        <Cpu size={16} />
                      </button>
                    </div>
                  </>
                ) : (
                  <div style={processingContainerStyle}>
                    <Loader2 size={40} className="spinner-anim" style={{ color: 'var(--primary)', marginBottom: '20px' }} />
                    <h4 style={{ fontWeight: 700, fontSize: '1.1rem', marginBottom: '8px', fontFamily: 'var(--font-heading)' }}>
                      Securing Transaction
                    </h4>
                    <p style={{ fontSize: '0.85rem', color: 'var(--text-muted)', marginBottom: '24px' }}>
                      Do not refresh or disconnect. Syncing smart deed contracts...
                    </p>

                    {/* Progress Bar Container */}
                    <div style={progressBarContainerStyle}>
                      <div style={{
                        ...progressBarFillStyle,
                        width: `${blockchainProgress}%`
                      }} />
                    </div>

                    {/* Log display */}
                    <div style={logBoxStyle}>
                      <span style={{ fontSize: '0.75rem', fontWeight: 'bold', color: 'var(--primary)', textTransform: 'uppercase', display: 'block', marginBottom: '4px' }}>
                        Live Escrow Logs
                      </span>
                      <span style={{ fontSize: '0.8rem', color: 'var(--text-secondary)' }}>{txStage}</span>
                    </div>
                  </div>
                )}
              </motion.div>
            )}

            {/* STEP 4: Success Screen */}
            {step === 'success' && (
              <motion.div
                key="step-4"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                style={{ ...flowSectionStyle, textAlign: 'center' }}
              >
                <div style={successCheckContainerStyle}>
                  <CheckCircle2 size={36} style={{ color: '#22c55e' }} />
                </div>
                <h4 style={{ fontSize: '1.2rem', fontWeight: 800, marginBottom: '6px', fontFamily: 'var(--font-heading)', color: '#22c55e' }}>
                  Deed Escrow Locked
                </h4>
                <p style={{ fontSize: '0.85rem', color: 'var(--text-secondary)', marginBottom: '24px' }}>
                  Purchase request registered successfully. The physical title deed assignment paperwork has been generated.
                </p>

                {/* Simulated NFT Deed */}
                <div style={nftContainerStyle} className="glass-panel">
                  <div style={nftHeaderStyle}>
                    <Landmark size={16} />
                    <span>Rentverse Registry Title Deed</span>
                  </div>
                  <div style={nftBodyStyle}>
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                      <div>
                        <div style={nftPropertyTitleStyle}>{property.title}</div>
                        <div style={nftPropertyAddressStyle}>{property.address}, {property.city}</div>
                      </div>
                      <div style={nftTokenBadgeStyle}>DEED NFT</div>
                    </div>
                    <div style={nftHashContainerStyle}>
                      <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>TRANSACTION HASH:</div>
                      <div style={nftHashStyle}>{txHash}</div>
                    </div>
                    <div style={nftDetailsRowStyle}>
                      <div>
                        <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>MINTED ON:</div>
                        <div style={{ fontSize: '0.75rem', fontWeight: 'bold' }}>Mainnet-Beta Registry</div>
                      </div>
                      <div>
                        <div style={{ fontSize: '0.65rem', color: 'var(--text-muted)' }}>PAYMENT STATUS:</div>
                        <div style={{ fontSize: '0.75rem', fontWeight: 'bold', color: '#22c55e' }}>Escrow Confirmed</div>
                      </div>
                    </div>
                  </div>
                </div>

                <div style={{ display: 'flex', gap: '12px', marginTop: '20px' }}>
                  <button onClick={onClose} className="btn btn-secondary" style={{ flex: 1 }}>
                    Close Window
                  </button>
                  <a href={`https://explorer.solana.com/tx/${txHash}?cluster=devnet`} target="_blank" rel="noreferrer" className="btn btn-primary" style={{ flex: 1.5, gap: '8px' }}>
                    <FileCheck2 size={16} />
                    <span>View Blockchain Receipt</span>
                  </a>
                </div>
              </motion.div>
            )}

          </AnimatePresence>
        </div>
      </div>

      {/* Embedded CSS for Spinner Animation */}
      <style dangerouslySetInnerHTML={{__html: `
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        .spinner-anim {
          animation: spin 1.5s linear infinite;
        }
      `}} />
    </div>
  );
};

const checkoutContainerStyle: React.CSSProperties = {
  paddingTop: '0',
  paddingBottom: '60px',
  width: '100%',
};

const checkoutContentStyle: React.CSSProperties = {
  position: 'relative',
  width: '100%',
  padding: '32px',
  backgroundColor: 'var(--bg-surface)',
  border: 'none',
  borderRadius: 'var(--radius-lg)',
  marginTop: '0',
};

const wizardHeaderContainerStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  margin: '16px 0 24px 0',
  padding: '0 8px',
};

const wizardLineStyle: React.CSSProperties = {
  flexGrow: 1,
  height: '2px',
  margin: '0 8px',
  marginBottom: '20px',
  transition: 'background-color 0.3s ease',
};

const wizardCircleStyle: React.CSSProperties = {
  width: '28px',
  height: '28px',
  borderRadius: '50%',
  border: '1px solid',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  fontSize: '0.8rem',
  fontWeight: 'bold',
  transition: 'all 0.3s ease',
};

const stepContentContainerStyle: React.CSSProperties = {
  minHeight: '340px',
  display: 'flex',
  flexDirection: 'column',
  justifyContent: 'space-between',
};

const flowSectionStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  textAlign: 'left',
};

const timerCardStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  alignItems: 'center',
  padding: '12px 16px',
  backgroundColor: 'var(--bg-surface-elevated)',
  borderRadius: 'var(--radius-md)',
  border: '1px solid var(--border)',
};

const timerCountdownCircleStyle: React.CSSProperties = {
  width: '42px',
  height: '42px',
  borderRadius: '50%',
  border: '2px solid var(--primary)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  color: 'var(--primary)',
};

const labelLabelStyle: React.CSSProperties = {
  fontSize: '0.8rem',
  fontWeight: '700',
  color: 'var(--text-secondary)',
  textTransform: 'uppercase',
  marginBottom: '10px',
};

const cryptoSelectorGridStyle: React.CSSProperties = {
  display: 'grid',
  gridTemplateColumns: 'repeat(2, 1fr)',
  gap: '12px',
};

const cryptoCardOptionStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '12px',
  padding: '12px',
  borderRadius: 'var(--radius-md)',
  border: '1px solid',
  cursor: 'pointer',
  textAlign: 'left',
  transition: 'all 0.2s ease',
};

const breakdownContainerStyle: React.CSSProperties = {
  backgroundColor: 'var(--bg-surface-elevated)',
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius-md)',
  padding: '14px',
};

const breakdownRowStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  fontSize: '0.85rem',
  color: 'var(--text-secondary)',
  marginBottom: '6px',
};

const finalCryptoPriceStyle: React.CSSProperties = {
  fontSize: '1.2rem',
  fontWeight: '800',
  color: 'var(--text-main)',
  fontFamily: 'var(--font-heading)',
};

const verifyBoxStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  margin: '20px 0',
};

const verifyCircleStyle: React.CSSProperties = {
  width: '60px',
  height: '60px',
  borderRadius: '50%',
  backgroundColor: 'var(--primary-light)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
};

const walletDetailsBoxStyle: React.CSSProperties = {
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius-md)',
  padding: '16px',
  display: 'flex',
  flexDirection: 'column',
  gap: '10px',
  backgroundColor: 'var(--bg-surface-elevated)',
};

const walletRowStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  fontSize: '0.85rem',
};

const walletLabelStyle: React.CSSProperties = {
  color: 'var(--text-secondary)',
};

const walletValueStyle: React.CSSProperties = {
  color: 'var(--text-main)',
  fontWeight: 'bold',
};

const actionButtonGroupStyle: React.CSSProperties = {
  display: 'flex',
  gap: '12px',
  marginTop: '24px',
};

const confirmBadgeContainerStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'center',
  margin: '24px 0 16px 0',
};

const financialCardStyle: React.CSSProperties = {
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius-md)',
  padding: '16px',
  backgroundColor: 'var(--bg-surface-elevated)',
  marginBottom: '20px',
};

const fRowStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  fontSize: '0.85rem',
  color: 'var(--text-secondary)',
  marginBottom: '4px',
};

const processingContainerStyle: React.CSSProperties = {
  display: 'flex',
  flexDirection: 'column',
  alignItems: 'center',
  margin: '30px 0',
};

const progressBarContainerStyle: React.CSSProperties = {
  width: '100%',
  height: '6px',
  borderRadius: '3px',
  backgroundColor: 'var(--border)',
  overflow: 'hidden',
  marginBottom: '24px',
};

const progressBarFillStyle: React.CSSProperties = {
  height: '100%',
  backgroundColor: 'var(--primary)',
  transition: 'width 0.4s ease',
};

const logBoxStyle: React.CSSProperties = {
  border: '1px solid var(--border)',
  backgroundColor: 'var(--bg-surface-elevated)',
  borderRadius: 'var(--radius-md)',
  padding: '12px',
  width: '100%',
};

const successCheckContainerStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'center',
  margin: '16px 0 12px 0',
};

const nftContainerStyle: React.CSSProperties = {
  border: '1px solid var(--border)',
  borderRadius: 'var(--radius-lg)',
  overflow: 'hidden',
  backgroundColor: 'var(--bg-surface)',
  boxShadow: 'var(--shadow-md)',
};

const nftHeaderStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '8px',
  padding: '10px 16px',
  backgroundColor: 'var(--primary-light)',
  color: 'var(--primary)',
  fontSize: '0.8rem',
  fontWeight: '700',
  textTransform: 'uppercase',
  letterSpacing: '0.05em',
};

const nftBodyStyle: React.CSSProperties = {
  padding: '16px',
  textAlign: 'left',
};

const nftPropertyTitleStyle: React.CSSProperties = {
  fontFamily: 'var(--font-heading)',
  fontWeight: '800',
  fontSize: '1.1rem',
  color: 'var(--text-main)',
};

const nftPropertyAddressStyle: React.CSSProperties = {
  fontSize: '0.75rem',
  color: 'var(--text-muted)',
  marginTop: '2px',
};

const nftTokenBadgeStyle: React.CSSProperties = {
  fontSize: '0.65rem',
  fontWeight: 'bold',
  color: '#ffffff',
  backgroundColor: '#000000',
  padding: '4px 8px',
  borderRadius: '4px',
};

const nftHashContainerStyle: React.CSSProperties = {
  borderTop: '1px solid var(--border)',
  paddingTop: '12px',
  marginTop: '12px',
};

const nftHashStyle: React.CSSProperties = {
  fontFamily: 'monospace',
  fontSize: '0.65rem',
  color: 'var(--text-secondary)',
  wordBreak: 'break-all',
  marginTop: '2px',
};

const nftDetailsRowStyle: React.CSSProperties = {
  display: 'flex',
  justifyContent: 'space-between',
  marginTop: '12px',
  borderTop: '1px solid var(--border)',
  paddingTop: '12px',
};
export default CheckoutWizard;
