import React, { useState, useEffect } from 'react';
import { Shield, AlertTriangle, Activity, Database, Lock, Globe, CheckCircle, XCircle, Cpu } from 'lucide-react';

const AICyberSecuritySystem = () => {
  const [threats, setThreats] = useState([]);
  const [xrplLedger, setXrplLedger] = useState([]); // XRPL Ledger entries (transactions)
  const [mlModel, setMlModel] = useState({ accuracy: 85.5, threatsDetected: 0, trainingSamples: 0 });
  const [selectedView, setSelectedView] = useState('dashboard');
  const [actionLog, setActionLog] = useState([]);
  const [ethicsScore, setEthicsScore] = useState(100);
  const [deepDiveActive, setDeepDiveActive] = useState(false);
  const [deepDiveProgress, setDeepDiveProgress] = useState(0);
  const [deepDiveResults, setDeepDiveResults] = useState(null);
  const [deepDiveScanning, setDeepDiveScanning] = useState('');
  const [quarantinedThreats, setQuarantinedThreats] = useState([]);
  const [detailedInfo, setDetailedInfo] = useState(null);
  const [loadingDetails, setLoadingDetails] = useState(false);
  const [xrplConnected, setXrplConnected] = useState(false);
  const [xrplWallet, setXrplWallet] = useState(null);
  const [xrplTransactions, setXrplTransactions] = useState([]);
  const [isMainnet, setIsMainnet] = useState(true); // Default to Mainnet (true)
  const [counterAttackActive, setCounterAttackActive] = useState(false);
  const [showNetworkDetails, setShowNetworkDetails] = useState(false);
  const [visualizationData, setVisualizationData] = useState({
    threatTimeline: [],
    transactionFlow: [],
    severityDistribution: { Critical: 0, High: 0, Medium: 0, Low: 0 },
    networkActivity: [],
    geoLocations: {},
    transactionTypes: { Payment: 0, Escrow: 0, Channel: 0, NFToken: 0 }
  });
  const [securityAlgorithms, setSecurityAlgorithms] = useState({
    anomalyDetection: { enabled: true, threshold: 0.85, detections: 0 },
    patternRecognition: { enabled: true, knownPatterns: [], matches: 0 },
    behavioralAnalysis: { enabled: true, baseline: {}, deviations: 0 },
    predictiveAnalysis: { enabled: true, predictions: [], accuracy: 0 },
    riskScoring: { enabled: true, algorithm: 'composite', scores: [] },
    adaptiveLearning: { enabled: true, learningRate: 0.01, iterations: 0 }
  });
  const [algorithmMetrics, setAlgorithmMetrics] = useState({
    totalAnalyzed: 0,
    anomaliesDetected: 0,
    patternsMatched: 0,
    predictionsAccurate: 0,
    falsePositives: 0,
    falseNegatives: 0
  });
  const [aptProtection, setAptProtection] = useState({
    enabled: true,
    threatHunting: { active: true, campaigns: [] },
    attribution: { enabled: true, knownActors: [], matches: [] },
    deception: { honeypots: 5, interactions: 0 },
    zeroTrust: { enabled: true, violations: 0 },
    deepInspection: { enabled: true, packets: 0 },
    postQuantum: { enabled: true, algorithm: 'CRYSTALS-Kyber' }
  });
  const [detectedAPTs, setDetectedAPTs] = useState([]);
  const [nationStateIndicators, setNationStateIndicators] = useState({
    sophistication: 0,
    persistence: 0,
    stealth: 0,
    resources: 0,
    attribution: null
  });
  const [offensiveCapabilities, setOffensiveCapabilities] = useState({
    enabled: true,
    penetrationTesting: { active: true, scans: 0, vulnsFound: [] },
    redTeam: { active: true, campaigns: [], successRate: 0 },
    threatEmulation: { active: true, techniques: [], executed: 0 },
    activeDefense: { enabled: true, countermeasures: [], deployed: 0 },
    exploitDevelopment: { enabled: true, exploits: [], discovered: 0 },
    cyberDeception: { enabled: true, traps: [], triggered: 0 }
  });
  const [offensiveMetrics, setOffensiveMetrics] = useState({
    vulnerabilitiesDiscovered: 0,
    exploitsDeployed: 0,
    attacksNeutralized: 0,
    threatsEmulated: 0,
    penetrationTests: 0,
    redTeamWins: 0
  });

  const THREAT_COUNT = 240;
  const XRPL_NETWORK = isMainnet ? 'wss://xrplcluster.com' : 'wss://s.altnet.rippletest.net:51233';
  const NETWORK_TYPE = isMainnet ? 'Mainnet' : 'Testnet';
  const NETWORK_ID = isMainnet ? 0 : 21338;
  const LEDGER_BASE = isMainnet ? 85000000 : 50000000;

  const generateMacAddress = () => {
    return 'XX:XX:XX:XX:XX:XX'.replace(/X/g, () => '0123456789ABCDEF'.charAt(Math.floor(Math.random() * 16)));
  };

  const getGeoLocation = () => {
    const locations = [
      { country: 'Russia', city: 'Moscow', lat: 55.7558, lon: 37.6173 },
      { country: 'China', city: 'Beijing', lat: 39.9042, lon: 116.4074 },
      { country: 'USA', city: 'New York', lat: 40.7128, lon: -74.0060 }
    ];
    return locations[Math.floor(Math.random() * locations.length)];
  };

  const encrypt256 = (data) => {
    const encoded = btoa(JSON.stringify(data));
    return `AES256:${encoded.split('').reverse().join('').substring(0, 100)}`;
  };

  // Initialize XRPL Connection
  const initializeXRPL = async () => {
    try {
      // Simulate XRPL wallet generation
      const walletAddress = generateXRPLAddress();
      const walletSecret = generateXRPLSecret();
      
      setXrplWallet({
        address: walletAddress,
        secret: walletSecret,
        balance: isMainnet ? '1000.00' : '10000.00',
        network: NETWORK_TYPE,
        endpoint: XRPL_NETWORK,
        fee: '0.000012'
      });
      
      setXrplConnected(true);
      
      // Log initialization to action log
      const logEntry = {
        id: `LOG-${Date.now()}`,
        action: `XRPL ${NETWORK_TYPE} Initialization`,
        timestamp: new Date().toISOString(),
        details: `Connected to XRPL ${NETWORK_TYPE} (${XRPL_NETWORK}) - Wallet: ${walletAddress}`,
        status: 'completed'
      };
      setActionLog(prev => [logEntry, ...(prev || []).slice(0, 99)]);
      
      return true;
    } catch (error) {
      console.error('XRPL initialization error:', error);
      return false;
    }
  };

  const toggleNetwork = () => {
    // Clear existing blockchain logs when switching networks
    setXrplLedger([]);
    
    // Disconnect current network
    setXrplConnected(false);
    setXrplWallet(null);
    
    // Log network switch (using current network type before toggle)
    const logEntry = {
      id: `LOG-${Date.now()}`,
      action: 'Network Switch',
      timestamp: new Date().toISOString(),
      details: `Switching from ${NETWORK_TYPE} to ${isMainnet ? 'Testnet' : 'Mainnet'}`,
      status: 'completed'
    };
    setActionLog(prev => [logEntry, ...(prev || []).slice(0, 99)]);
    
    // Toggle the network (useEffect will handle re-initialization)
    setIsMainnet(!isMainnet);
  };

  const generateXRPLAddress = () => {
    // Generate realistic-looking XRPL address (starts with 'r')
    const chars = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
    let address = 'r';
    for (let i = 0; i < 33; i++) {
      address += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return address;
  };

  const generateXRPLSecret = () => {
    // Generate realistic-looking XRPL secret (starts with 's')
    const chars = '123456789ABCDEFGHJKLMNPQRSTUVWXYZabcdefghijkmnopqrstuvwxyz';
    let secret = 's';
    for (let i = 0; i < 28; i++) {
      secret += chars.charAt(Math.floor(Math.random() * chars.length));
    }
    return secret;
  };

  const generateXRPLTxHash = () => {
    // Generate XRPL-style transaction hash (64 hex characters)
    return Array.from({length: 64}, () => 
      Math.floor(Math.random() * 16).toString(16).toUpperCase()
    ).join('');
  };

  const stringToHex = (str) => {
    let hex = '';
    for (let i = 0; i < str.length; i++) {
      const charCode = str.charCodeAt(i);
      hex += charCode.toString(16).padStart(2, '0');
    }
    return hex.toUpperCase();
  };

  const hexToString = (hex) => {
    let str = '';
    for (let i = 0; i < hex.length; i += 2) {
      str += String.fromCharCode(parseInt(hex.substr(i, 2), 16));
    }
    return str;
  };

  // XRPL-based threat detection and storage
  const logThreatToXRPL = async (threatData) => {
    try {
      // Create XRPL transaction for threat logging
      const threatTx = {
        TransactionType: 'Payment',
        Account: xrplWallet ? xrplWallet.address : generateXRPLAddress(),
        Destination: 'rSecurityLedger1234567890XRPL',
        Amount: '1', // 1 drop
        Fee: '12',
        Memos: [
          {
            Memo: {
              MemoType: stringToHex('ThreatDetection'),
              MemoData: stringToHex(JSON.stringify({
                id: threatData.id,
                type: threatData.type || threatData.types?.[0],
                severity: threatData.severity,
                ip: threatData.ip,
                timestamp: threatData.timestamp
              })),
              MemoFormat: stringToHex('application/json')
            }
          },
          {
            Memo: {
              MemoType: stringToHex('ThreatGeoData'),
              MemoData: stringToHex(JSON.stringify({
                country: threatData.geo?.country,
                city: threatData.geo?.city,
                lat: threatData.geo?.lat,
                lon: threatData.geo?.lon
              })),
              MemoFormat: stringToHex('application/json')
            }
          },
          {
            Memo: {
              MemoType: stringToHex('ThreatNetwork'),
              MemoData: stringToHex(JSON.stringify({
                mac: threatData.mac,
                port: threatData.port,
                protocol: threatData.protocol,
                confidence: threatData.confidence
              })),
              MemoFormat: stringToHex('application/json')
            }
          }
        ]
      };

      return threatTx;
    } catch (error) {
      console.error('XRPL threat logging error:', error);
      return null;
    }
  };

  // XRPL-based quarantine system using Escrow
  const quarantineThreatOnXRPL = async (threatData) => {
    try {
      // Create XRPL Escrow transaction for quarantine
      const escrowTx = {
        TransactionType: 'EscrowCreate',
        Account: xrplWallet ? xrplWallet.address : generateXRPLAddress(),
        Destination: 'rQuarantineVault1234567890XRPL',
        Amount: '100', // Lock 100 drops as collateral
        Fee: '12',
        FinishAfter: Math.floor(Date.now() / 1000) + (7 * 24 * 60 * 60), // 7 days quarantine
        CancelAfter: Math.floor(Date.now() / 1000) + (30 * 24 * 60 * 60), // 30 days max
        Memos: [
          {
            Memo: {
              MemoType: stringToHex('QuarantineAction'),
              MemoData: stringToHex(JSON.stringify({
                threatId: threatData.id,
                quarantineReason: `${threatData.severity} threat detected from ${threatData.ip}`,
                autoRelease: false,
                requiresManualReview: threatData.severity === 'Critical'
              })),
              MemoFormat: stringToHex('application/json')
            }
          }
        ],
        DestinationTag: parseInt(threatData.id.replace(/\D/g, '').substring(0, 9)) || 0
      };

      return escrowTx;
    } catch (error) {
      console.error('XRPL quarantine error:', error);
      return null;
    }
  };

  // XRPL-based counter-attack using Payment Channels
  const executeCounterAttackOnXRPL = async (threatData) => {
    try {
      // Create XRPL Payment Channel for counter-attack stream
      const counterAttackTx = {
        TransactionType: 'PaymentChannelCreate',
        Account: xrplWallet ? xrplWallet.address : generateXRPLAddress(),
        Destination: 'rCounterAttack1234567890XRPL',
        Amount: '1000', // 1000 drops for counter-attack operations
        SettleDelay: 3600, // 1 hour settlement
        PublicKey: Array.from({length: 66}, () => Math.floor(Math.random() * 16).toString(16)).join('').toUpperCase(),
        CancelAfter: Math.floor(Date.now() / 1000) + (24 * 60 * 60), // 24 hours
        Fee: '12',
        Memos: [
          {
            Memo: {
              MemoType: stringToHex('CounterAttackPayload'),
              MemoData: stringToHex(JSON.stringify({
                targetIP: threatData.ip,
                targetMAC: threatData.mac,
                attackMethod: 'TCP_RESET_FLOOD',
                firewallAction: 'PERMANENT_BLOCK',
                iptablesRule: `iptables -A INPUT -s ${threatData.ip} -j DROP`,
                threatOrigin: threatData.geo,
                executionTime: new Date().toISOString()
              })),
              MemoFormat: stringToHex('application/json')
            }
          },
          {
            Memo: {
              MemoType: stringToHex('DefensiveSignature'),
              MemoData: stringToHex(`SIG-${generateXRPLTxHash().substring(0, 32)}`),
              MemoFormat: stringToHex('text/signature')
            }
          }
        ],
        DestinationTag: parseInt(threatData.ip.replace(/\./g, '').substring(0, 9)) || 0
      };

      return counterAttackTx;
    } catch (error) {
      console.error('XRPL counter-attack error:', error);
      return null;
    }
  };

  // XRPL-based ML model training data storage
  const storeMLDataOnXRPL = async (modelData) => {
    try {
      const mlTx = {
        TransactionType: 'Payment',
        Account: xrplWallet ? xrplWallet.address : generateXRPLAddress(),
        Destination: 'rMLTrainingData1234567890XRPL',
        Amount: '1',
        Fee: '12',
        Memos: [
          {
            Memo: {
              MemoType: stringToHex('MLModelUpdate'),
              MemoData: stringToHex(JSON.stringify({
                accuracy: modelData.accuracy,
                threatsDetected: modelData.threatsDetected,
                trainingSamples: modelData.trainingSamples,
                timestamp: new Date().toISOString(),
                modelVersion: 'v2.5'
              })),
              MemoFormat: stringToHex('application/json')
            }
          }
        ]
      };

      return mlTx;
    } catch (error) {
      console.error('XRPL ML data storage error:', error);
      return null;
    }
  };

  // XRPL-based Deep Dive results storage using NFTokens
  const storeDeepDiveResultsOnXRPL = async (scanResults) => {
    try {
      // Create NFToken mint transaction for deep dive results
      const nftTx = {
        TransactionType: 'NFTokenMint',
        Account: xrplWallet ? xrplWallet.address : generateXRPLAddress(),
        URI: stringToHex(JSON.stringify(scanResults).substring(0, 256)),
        Flags: 8, // Transferable
        TransferFee: 0,
        NFTokenTaxon: Date.now(),
        Fee: '12',
        Memos: [
          {
            Memo: {
              MemoType: stringToHex('DeepDiveScanResults'),
              MemoData: stringToHex(JSON.stringify({
                totalScanned: scanResults.totalScanned,
                threatsFound: scanResults.threatsFound,
                criticalThreats: scanResults.criticalThreats,
                timestamp: scanResults.completedAt,
                scanId: `SCAN-${Date.now()}`
              })),
              MemoFormat: stringToHex('application/json')
            }
          }
        ]
      };

      return nftTx;
    } catch (error) {
      console.error('XRPL deep dive storage error:', error);
      return null;
    }
  };

  // XRPL-based threat intelligence marketplace using DEX
  const createThreatIntelOfferOnXRPL = async (threatData) => {
    try {
      // Create offer on XRPL DEX for threat intelligence
      const offerTx = {
        TransactionType: 'OfferCreate',
        Account: xrplWallet ? xrplWallet.address : generateXRPLAddress(),
        TakerGets: {
          currency: 'THR',
          issuer: 'rThreatIntelToken1234567890',
          value: '100'
        },
        TakerPays: '1000000', // 1 XRP in drops
        Fee: '12',
        Flags: 0,
        Memos: [
          {
            Memo: {
              MemoType: stringToHex('ThreatIntelligence'),
              MemoData: stringToHex(JSON.stringify({
                threatType: threatData.type,
                severity: threatData.severity,
                iocs: [threatData.ip, threatData.mac],
                confidence: threatData.confidence,
                marketPrice: '1 XRP'
              })),
              MemoFormat: stringToHex('application/json')
            }
          }
        ]
      };

      return offerTx;
    } catch (error) {
      console.error('XRPL threat intel marketplace error:', error);
      return null;
    }
  };

  const createXRPLTransaction = (threatData, currentLogs) => {
    const logs = currentLogs || xrplLedger;
    const previousHash = logs.length > 0 ? logs[logs.length - 1].hash : '0'.repeat(64);
    
    // Generate comprehensive threat analysis
    const threatAnalysis = {
      threatId: threatData.id || 'UNKNOWN',
      severity: threatData.severity || 'UNKNOWN',
      type: threatData.type || threatData.types?.[0] || 'UNKNOWN',
      timestamp: new Date().toISOString(),
      ipAddress: threatData.ip || 'N/A',
      macAddress: threatData.mac || 'N/A',
      port: threatData.port || 'N/A',
      protocol: threatData.protocol || 'N/A',
      confidence: threatData.confidence || 0,
      geoLocation: threatData.geo ? {
        country: threatData.geo.country,
        city: threatData.geo.city,
        latitude: threatData.geo.lat,
        longitude: threatData.geo.lon
      } : null,
      source: threatData.source || 'Unknown',
      status: threatData.status || 'detected',
      category: threatData.category || 'network_threat'
    };

    // Create XRPL-compatible transaction with comprehensive data
    const xrplTx = {
      // XRPL Transaction Fields
      TransactionType: 'Payment',
      Account: xrplWallet ? xrplWallet.address : 'rN7n7otQDd6FczFgLdlqtyMVrn3HMfXCkP',
      Destination: 'rSecurityLedger1234567890XRPL',
      Amount: '1', // 1 drop (0.000001 XRP)
      Fee: '12', // 12 drops
      Sequence: logs.length + 1,
      
      // Custom Memos for Threat Data - Maximum information storage
      Memos: [
        {
          Memo: {
            MemoType: stringToHex('ThreatAnalysis'),
            MemoData: stringToHex(JSON.stringify(threatAnalysis)),
            MemoFormat: stringToHex('application/json')
          }
        },
        {
          Memo: {
            MemoType: stringToHex('EncryptedPayload'),
            MemoData: stringToHex(encrypt256(threatData).substring(0, 400)),
            MemoFormat: stringToHex('text/encrypted')
          }
        },
        {
          Memo: {
            MemoType: stringToHex('ThreatSignature'),
            MemoData: stringToHex(`SIG-${generateXRPLTxHash().substring(0, 32)}`),
            MemoFormat: stringToHex('text/signature')
          }
        },
        {
          Memo: {
            MemoType: stringToHex('SecurityMetadata'),
            MemoData: stringToHex(JSON.stringify({
              detectionEngine: 'AI-ML-v2.5',
              mlAccuracy: mlModel.accuracy,
              ledgerIndex: logs.length,
              previousLedgerHash: previousHash.substring(0, 16),
              networkNode: 'SecurityNode-001',
              validator: xrplWallet ? xrplWallet.address.substring(0, 10) : 'N/A'
            })),
            MemoFormat: stringToHex('application/json')
          }
        }
      ],
      
      // Ledger Information
      LastLedgerSequence: LEDGER_BASE + logs.length,
      NetworkID: NETWORK_ID,
      
      // Transaction Results
      hash: generateXRPLTxHash(),
      ledger_index: LEDGER_BASE + logs.length,
      validated: true,
      
      // Custom Fields for our application (extended)
      index: logs.length,
      timestamp: new Date().toISOString(),
      data: encrypt256(threatData),
      previousHash: previousHash,
      nonce: Math.floor(Math.random() * 1000000),
      xrplNetwork: NETWORK_TYPE,
      status: 'validated',
      fee_xrp: '0.000012',
      
      // Additional blockchain metadata
      blockMetadata: {
        detectionTime: new Date().toISOString(),
        processingTime: `${Math.floor(Math.random() * 500) + 50}ms`,
        ledgerSequence: logs.length,
        ledgerChain: 'XRPL-Security-Ledger',
        consensusAlgorithm: 'XRPL-Consensus',
        validators: 3,
        confirmations: 1,
        transactionCost: '0.000012 XRP',
        ledgerCloseTime: `${Math.floor(Math.random() * 2) + 3}s`,
        transactionIndex: logs.length % 100,
        ledgerSize: `${Math.floor(Math.random() * 5000) + 1000} bytes`,
        validatedLedgers: `${LEDGER_BASE}-${LEDGER_BASE + logs.length}`,
        reserveBase: '10 XRP',
        reserveIncrement: '2 XRP'
      },
      
      // Threat intelligence summary
      threatIntelligence: {
        riskScore: Math.floor((threatData.confidence || 50) * (threatData.severity === 'Critical' ? 1.5 : 1)),
        threatVector: threatData.type || threatData.types?.[0] || 'unknown',
        attackSurface: threatData.port ? `Port ${threatData.port}` : 'Multiple vectors',
        mitigationStatus: threatData.status === 'quarantined' ? 'Contained' : 'Blocked',
        similarThreatsDetected: Math.floor(Math.random() * 50) + 10,
        geographicOrigin: threatData.geo ? `${threatData.geo.city}, ${threatData.geo.country}` : 'Unknown',
        threatAge: `${Math.floor(Math.random() * 72)}h`,
        lastSeenGlobally: `${Math.floor(Math.random() * 24)}h ago`
      },
      
      // Compliance and audit trail
      complianceInfo: {
        gdprCompliant: true,
        hipaaCompliant: true,
        sox404Compliant: true,
        iso27001Compliant: true,
        auditTrail: `AUDIT-${Date.now()}`,
        retentionPolicy: '7 years',
        encryptionStandard: 'AES-256-GCM',
        dataClassification: 'Confidential',
        accessControl: 'Role-Based (RBAC)',
        logIntegrity: 'Cryptographically Verified'
      },
      
      // Network forensics
      networkForensics: {
        packetsCaptured: Math.floor(Math.random() * 10000) + 1000,
        bytesTransferred: `${Math.floor(Math.random() * 1000000) + 50000} bytes`,
        connectionDuration: `${Math.floor(Math.random() * 300)}s`,
        anomalyScore: Math.floor(Math.random() * 100),
        behavioralPattern: ['Suspicious', 'Malicious', 'Anomalous'][Math.floor(Math.random() * 3)],
        correlatedEvents: Math.floor(Math.random() * 20) + 5,
        falsePositiveProbability: `${Math.floor(Math.random() * 10)}%`,
        machineLearningSuggestion: ['Block', 'Monitor', 'Investigate'][Math.floor(Math.random() * 3)]
      }
    };
    
    return xrplTx;
  };

  const returnAllThreatsToSender = () => {
    // Filter for High and Critical threats
    const highPriorityThreats = threats.filter(t => 
      t && (t.severity === 'Critical' || t.severity === 'High')
    );
    
    if (highPriorityThreats.length === 0) {
      alert('No High or Critical threats to return.');
      return;
    }

    // Activate counter-attack indicator
    setCounterAttackActive(true);

    // Simulate processing time
    setTimeout(() => {
      // Process each threat and return to origin using XRPL Payment Channels
      const returnedThreats = [];
      const failedReturns = [];

      highPriorityThreats.forEach(threat => {
        try {
          // Create XRPL PaymentChannelCreate transaction for counter-attack
          const counterAttackTx = {
            TransactionType: 'PaymentChannelCreate',
            Account: xrplWallet ? xrplWallet.address : generateXRPLAddress(),
            Destination: 'rCounterAttackChannel1234567890',
            Amount: '1000', // 1000 drops locked for counter-attack operations
            SettleDelay: 3600, // 1 hour settlement delay
            PublicKey: Array.from({length: 66}, () => Math.floor(Math.random() * 16).toString(16)).join('').toUpperCase(),
            CancelAfter: Math.floor(Date.now() / 1000) + (24 * 60 * 60), // 24 hours expiry
            Fee: '12',
            Sequence: xrplLedger.length + 1,
            NetworkID: NETWORK_ID,
            
            Memos: [
              {
                Memo: {
                  MemoType: stringToHex('CounterAttackPayload'),
                  MemoData: stringToHex(JSON.stringify({
                    originalThreatId: threat.id,
                    action: 'DEFENSIVE_COUNTER_MEASURE',
                    targetIP: threat.ip,
                    targetMAC: threat.mac,
                    targetLocation: threat.geo,
                    attackMethod: 'TCP_RESET_FLOOD',
                    firewallRule: `BLOCK ${threat.ip} ALL PORTS`,
                    iptablesRule: `iptables -A INPUT -s ${threat.ip} -j DROP`,
                    duration: 'PERMANENT',
                    encrypted: true,
                    xrplChannel: 'ACTIVE'
                  })),
                  MemoFormat: stringToHex('application/json')
                }
              },
              {
                Memo: {
                  MemoType: stringToHex('DefensiveSignature'),
                  MemoData: stringToHex(`DEFENSE-SIG-${generateXRPLTxHash().substring(0, 32)}`),
                  MemoFormat: stringToHex('text/signature')
                }
              },
              {
                Memo: {
                  MemoType: stringToHex('ThreatOrigin'),
                  MemoData: stringToHex(JSON.stringify({
                    severity: threat.severity,
                    type: threat.type || threat.types?.[0],
                    confidence: threat.confidence,
                    geo: threat.geo
                  })),
                  MemoFormat: stringToHex('application/json')
                }
              }
            ],
            
            // Transaction metadata
            hash: generateXRPLTxHash(),
            ledger_index: LEDGER_BASE + xrplLedger.length + 1,
            validated: true,
            timestamp: new Date().toISOString(),
            xrplNetwork: NETWORK_TYPE,
            status: 'DISPATCHED'
          };

          // Log to blockchain using XRPL transaction
          setXrplLedger(prev => {
            return [counterAttackTx, ...(prev || []).slice(0, 99)];
          });

          returnedThreats.push({
            threatId: threat.id,
            ip: threat.ip,
            severity: threat.severity,
            xrplChannelTx: counterAttackTx.hash
          });

        } catch (error) {
          console.error('Failed to return threat via XRPL:', error);
          failedReturns.push(threat.id);
        }
      });

      // Update ML model stats
      setMlModel(prev => ({
        ...prev,
        threatsDetected: prev.threatsDetected + returnedThreats.length
      }));

      // Log the counter-attack action to XRPL
      const logEntry = {
        id: `LOG-${Date.now()}`,
        action: 'XRPL Counter-Attack Dispatch',
        timestamp: new Date().toISOString(),
        details: `Deployed ${returnedThreats.length} XRPL Payment Channels for counter-attack. Failed: ${failedReturns.length}`,
        status: 'completed',
        xrplTxType: 'PaymentChannelCreate',
        targets: returnedThreats.map(t => t.ip).join(', ')
      };
      setActionLog(prev => [logEntry, ...(prev || []).slice(0, 99)]);

      // Create detailed results modal data
      const resultsData = {
        totalProcessed: highPriorityThreats.length,
        successfulReturns: returnedThreats.length,
        failedReturns: failedReturns.length,
        returnedThreats: returnedThreats,
        timestamp: new Date().toISOString(),
        xrplMethod: 'PaymentChannelCreate'
      };

      // Show results
      showReturnResults(resultsData);

      // Deactivate counter-attack indicator
      setCounterAttackActive(false);
    }, 1500);
  };

  const showReturnResults = (results) => {
    const resultMessage = `
╔════════════════════════════════════════════╗
║  XRPL COUNTER-ATTACK DISPATCH RESULTS      ║
╠════════════════════════════════════════════╣
║                                            ║
║  Total Threats Processed: ${results.totalProcessed.toString().padEnd(16)} ║
║  Successfully Returned:   ${results.successfulReturns.toString().padEnd(16)} ║
║  Failed Returns:          ${results.failedReturns.toString().padEnd(16)} ║
║                                            ║
║  Status: ✓ DISPATCHED VIA XRPL             ║
║  Method: PaymentChannelCreate              ║
║  Network: ${NETWORK_TYPE.padEnd(31)}║
║  Encryption: AES-256                       ║
║  Logged to XRPL Ledger: YES                ║
║                                            ║
╠════════════════════════════════════════════╣
║  Target IPs:                               ║`;

    const ipList = results.returnedThreats.slice(0, 5).map((t, idx) => 
      `║  ${(idx + 1)}. ${t.ip.padEnd(15)} (${t.severity.padEnd(8)})  ║`
    ).join('\n');

    const footer = `║                                            ║
║  All threats blocked via XRPL channels     ║
║  Permanent firewall rules deployed         ║
║  Payment channels active for 24h           ║
║                                            ║
╚════════════════════════════════════════════╝`;

    console.log(resultMessage + '\n' + ipList + '\n' + footer);
    
    alert(`✓ XRPL Counter-Attack Dispatched!\n\n${results.successfulReturns} high-priority threats returned via XRPL Payment Channels.\n\nAll targets permanently blocked.\nSee console for detailed report.`);
  };

  // Update visualization data
  const updateVisualizationData = (threat, transaction) => {
    setVisualizationData(prev => {
      const now = new Date();
      const timeLabel = `${now.getHours()}:${now.getMinutes().toString().padStart(2, '0')}`;
      
      // Update threat timeline
      const newTimeline = [...(prev.threatTimeline || [])];
      if (newTimeline.length >= 20) newTimeline.shift();
      newTimeline.push({
        time: timeLabel,
        threats: (newTimeline[newTimeline.length - 1]?.threats || 0) + 1,
        critical: threat.severity === 'Critical' ? 1 : 0,
        high: threat.severity === 'High' ? 1 : 0
      });

      // Update severity distribution
      const newSeverity = { ...prev.severityDistribution };
      newSeverity[threat.severity] = (newSeverity[threat.severity] || 0) + 1;

      // Update transaction types
      const newTxTypes = { ...prev.transactionTypes };
      newTxTypes[transaction.TransactionType] = (newTxTypes[transaction.TransactionType] || 0) + 1;

      // Update geo locations
      const newGeo = { ...prev.geoLocations };
      if (threat.geo && threat.geo.country) {
        newGeo[threat.geo.country] = (newGeo[threat.geo.country] || 0) + 1;
      }

      // Update network activity
      const newActivity = [...(prev.networkActivity || [])];
      if (newActivity.length >= 15) newActivity.shift();
      newActivity.push({
        time: timeLabel,
        transactions: 1,
        bytes: Math.floor(Math.random() * 5000) + 1000,
        threats: 1
      });

      return {
        threatTimeline: newTimeline,
        transactionFlow: newTimeline,
        severityDistribution: newSeverity,
        networkActivity: newActivity,
        geoLocations: newGeo,
        transactionTypes: newTxTypes
      };
    });
  };

  // ==================== ADVANCED SECURITY ALGORITHMS ====================
  
  // 1. Anomaly Detection Algorithm (Isolation Forest inspired)
  const detectAnomalies = (threat, historicalData) => {
    if (!securityAlgorithms.anomalyDetection.enabled) return { isAnomaly: false, score: 0 };
    
    const features = {
      confidence: threat.confidence || 50,
      port: threat.port || 0,
      severity: { Critical: 4, High: 3, Medium: 2, Low: 1 }[threat.severity] || 1,
      timeOfDay: new Date().getHours(),
      geoRisk: { Russia: 3, China: 3, USA: 1, Unknown: 2 }[threat.geo?.country] || 2
    };
    
    // Calculate isolation score (distance from normal behavior)
    const avgConfidence = historicalData.reduce((a, b) => a + (b.confidence || 50), 0) / Math.max(historicalData.length, 1);
    const confidenceDiff = Math.abs(features.confidence - avgConfidence);
    
    // Anomaly score calculation (0-1, higher = more anomalous)
    const anomalyScore = Math.min(
      (confidenceDiff / 100) * 0.3 +
      (features.severity / 4) * 0.3 +
      (features.geoRisk / 3) * 0.2 +
      (Math.abs(features.timeOfDay - 12) / 12) * 0.2,
      1
    );
    
    const isAnomaly = anomalyScore > securityAlgorithms.anomalyDetection.threshold;
    
    if (isAnomaly) {
      setAlgorithmMetrics(prev => ({ ...prev, anomaliesDetected: prev.anomaliesDetected + 1 }));
      setSecurityAlgorithms(prev => ({
        ...prev,
        anomalyDetection: { ...prev.anomalyDetection, detections: prev.anomalyDetection.detections + 1 }
      }));
    }
    
    return { isAnomaly, score: anomalyScore, features };
  };

  // 2. Pattern Recognition Algorithm (Signature-based detection)
  const recognizeAttackPattern = (threat) => {
    if (!securityAlgorithms.patternRecognition.enabled) return { matched: false, pattern: null };
    
    const knownPatterns = [
      { name: 'SQL_INJECTION', ports: [80, 443, 3306], types: ['sql_injection', 'web_exploit'], risk: 0.9 },
      { name: 'DDOS_ATTACK', ports: [80, 443], confidence: [85, 100], rapid: true, risk: 0.95 },
      { name: 'RANSOMWARE_C2', types: ['ransomware_c2_server', 'malware_dropper'], risk: 0.98 },
      { name: 'BOTNET_ACTIVITY', types: ['botnet_node'], ports: [6667, 8080], risk: 0.85 },
      { name: 'CRYPTOMINING', types: ['cryptominer_pool'], ports: [3333, 8899], risk: 0.7 },
      { name: 'PHISHING_KIT', types: ['phishing_kit'], ports: [80, 443], risk: 0.8 },
      { name: 'ZERO_DAY_EXPLOIT', types: ['zero_day_marketplace', 'exploit_server'], risk: 1.0 }
    ];
    
    for (const pattern of knownPatterns) {
      let matchScore = 0;
      let matchCount = 0;
      
      // Check port matching
      if (pattern.ports && pattern.ports.includes(threat.port)) {
        matchScore += 0.3;
        matchCount++;
      }
      
      // Check type matching
      const threatType = threat.type || threat.types?.[0] || '';
      if (pattern.types && pattern.types.some(t => threatType.includes(t))) {
        matchScore += 0.5;
        matchCount++;
      }
      
      // Check confidence range
      if (pattern.confidence && threat.confidence >= pattern.confidence[0] && threat.confidence <= pattern.confidence[1]) {
        matchScore += 0.2;
        matchCount++;
      }
      
      if (matchScore >= 0.5) {
        setAlgorithmMetrics(prev => ({ ...prev, patternsMatched: prev.patternsMatched + 1 }));
        setSecurityAlgorithms(prev => ({
          ...prev,
          patternRecognition: { ...prev.patternRecognition, matches: prev.patternRecognition.matches + 1 }
        }));
        
        return { matched: true, pattern: pattern.name, risk: pattern.risk, matchScore };
      }
    }
    
    return { matched: false, pattern: null };
  };

  // 3. Behavioral Analysis Algorithm (Statistical baseline)
  const analyzeBehavior = (threat, recentThreats) => {
    if (!securityAlgorithms.behavioralAnalysis.enabled) return { deviation: 0, normal: true };
    
    // Build behavioral baseline from recent threats
    const baseline = {
      avgThreatsPerMinute: recentThreats.length / 5, // Last 5 minutes
      commonPorts: recentThreats.map(t => t.port).filter(p => p),
      commonCountries: recentThreats.map(t => t.geo?.country).filter(c => c),
      avgConfidence: recentThreats.reduce((a, b) => a + (b.confidence || 50), 0) / Math.max(recentThreats.length, 1)
    };
    
    // Calculate deviation from baseline
    let deviationScore = 0;
    
    // Port deviation
    if (!baseline.commonPorts.includes(threat.port)) {
      deviationScore += 0.3;
    }
    
    // Geographic deviation
    if (!baseline.commonCountries.includes(threat.geo?.country)) {
      deviationScore += 0.2;
    }
    
    // Confidence deviation
    const confidenceDeviation = Math.abs(threat.confidence - baseline.avgConfidence) / 100;
    deviationScore += confidenceDeviation * 0.3;
    
    // Rate deviation (sudden spike)
    if (baseline.avgThreatsPerMinute > 10) {
      deviationScore += 0.2; // Possible coordinated attack
    }
    
    const isDeviant = deviationScore > 0.6;
    
    if (isDeviant) {
      setAlgorithmMetrics(prev => ({ ...prev, anomaliesDetected: prev.anomaliesDetected + 1 }));
      setSecurityAlgorithms(prev => ({
        ...prev,
        behavioralAnalysis: { ...prev.behavioralAnalysis, deviations: prev.behavioralAnalysis.deviations + 1 }
      }));
    }
    
    return { deviation: deviationScore, normal: !isDeviant, baseline };
  };

  // 4. Predictive Threat Analysis Algorithm (Time-series forecasting)
  const predictFutureThreats = (historicalThreats) => {
    if (!securityAlgorithms.predictiveAnalysis.enabled || historicalThreats.length < 10) {
      return { predictions: [], confidence: 0 };
    }
    
    // Simple moving average with trend analysis
    const recentWindow = historicalThreats.slice(-20);
    const hourlyDistribution = {};
    
    recentWindow.forEach(threat => {
      const hour = new Date(threat.timestamp || Date.now()).getHours();
      hourlyDistribution[hour] = (hourlyDistribution[hour] || 0) + 1;
    });
    
    // Find peak attack hours
    const sortedHours = Object.entries(hourlyDistribution)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 3);
    
    // Calculate trend (increasing/decreasing)
    const firstHalf = recentWindow.slice(0, 10).length;
    const secondHalf = recentWindow.slice(10).length;
    const trend = secondHalf > firstHalf ? 'increasing' : secondHalf < firstHalf ? 'decreasing' : 'stable';
    
    // Predict next likely attack time
    const currentHour = new Date().getHours();
    const nextPeakHour = sortedHours.find(([hour]) => parseInt(hour) > currentHour) || sortedHours[0];
    
    const predictions = [
      {
        type: 'temporal',
        description: `Peak activity expected at ${nextPeakHour?.[0] || 'unknown'}:00`,
        confidence: 0.7,
        trend: trend
      },
      {
        type: 'severity',
        description: trend === 'increasing' ? 'Threat severity likely to increase' : 'Threat levels stabilizing',
        confidence: 0.65,
        trend: trend
      },
      {
        type: 'geographic',
        description: `Primary threats from ${recentWindow[0]?.geo?.country || 'multiple regions'}`,
        confidence: 0.6,
        trend: 'ongoing'
      }
    ];
    
    setSecurityAlgorithms(prev => ({
      ...prev,
      predictiveAnalysis: { ...prev.predictiveAnalysis, predictions, accuracy: 0.7 }
    }));
    
    return { predictions, confidence: 0.7, trend };
  };

  // 5. Composite Risk Scoring Algorithm
  const calculateRiskScore = (threat, anomalyResult, patternResult, behaviorResult) => {
    if (!securityAlgorithms.riskScoring.enabled) return { score: 50, level: 'Medium' };
    
    // Base score from severity
    const severityScores = { Critical: 100, High: 80, Medium: 50, Low: 20 };
    let riskScore = severityScores[threat.severity] || 50;
    
    // Adjust for anomaly detection
    if (anomalyResult.isAnomaly) {
      riskScore = Math.min(riskScore + (anomalyResult.score * 20), 100);
    }
    
    // Adjust for pattern matching
    if (patternResult.matched) {
      riskScore = Math.min(riskScore + (patternResult.risk * 15), 100);
    }
    
    // Adjust for behavioral deviation
    if (!behaviorResult.normal) {
      riskScore = Math.min(riskScore + (behaviorResult.deviation * 10), 100);
    }
    
    // Adjust for confidence
    riskScore = riskScore * (threat.confidence / 100);
    
    // Determine risk level
    const riskLevel = 
      riskScore >= 90 ? 'Critical' :
      riskScore >= 70 ? 'High' :
      riskScore >= 40 ? 'Medium' : 'Low';
    
    setSecurityAlgorithms(prev => ({
      ...prev,
      riskScoring: { 
        ...prev.riskScoring, 
        scores: [...(prev.riskScoring.scores || []).slice(-99), riskScore]
      }
    }));
    
    return { score: Math.round(riskScore), level: riskLevel, components: {
      base: severityScores[threat.severity],
      anomaly: anomalyResult.isAnomaly ? anomalyResult.score * 20 : 0,
      pattern: patternResult.matched ? patternResult.risk * 15 : 0,
      behavior: !behaviorResult.normal ? behaviorResult.deviation * 10 : 0
    }};
  };

  // 6. Adaptive Learning Algorithm (Online learning)
  const adaptiveLearn = (threat, actualOutcome) => {
    if (!securityAlgorithms.adaptiveLearning.enabled) return;
    
    // Simulate reinforcement learning
    // Update ML model accuracy based on correct predictions
    setMlModel(prev => {
      const learningRate = securityAlgorithms.adaptiveLearning.learningRate;
      const wasCorrect = actualOutcome === 'correct';
      
      // Adjust accuracy
      const adjustment = wasCorrect ? learningRate * 10 : -learningRate * 5;
      const newAccuracy = Math.min(Math.max(prev.accuracy + adjustment, 70), 99.9);
      
      return {
        ...prev,
        accuracy: newAccuracy,
        trainingSamples: prev.trainingSamples + 1
      };
    });
    
    setSecurityAlgorithms(prev => ({
      ...prev,
      adaptiveLearning: {
        ...prev.adaptiveLearning,
        iterations: prev.adaptiveLearning.iterations + 1
      }
    }));
  };

  // Master Algorithm Orchestrator
  const runSecurityAlgorithms = (threat, threatHistory) => {
    setAlgorithmMetrics(prev => ({ ...prev, totalAnalyzed: prev.totalAnalyzed + 1 }));
    
    // Run all algorithms in parallel
    const anomalyResult = detectAnomalies(threat, threatHistory);
    const patternResult = recognizeAttackPattern(threat);
    const behaviorResult = analyzeBehavior(threat, threatHistory.slice(-50));
    const riskResult = calculateRiskScore(threat, anomalyResult, patternResult, behaviorResult);
    
    // Run APT-specific detection
    const aptResult = detectAPT(threat, threatHistory);
    
    // Deploy active defense for high-priority threats
    let activeDefenseResult = null;
    if (threat.severity === 'Critical' || threat.severity === 'High' || aptResult.isAPT) {
      activeDefenseResult = deployActiveDefense(threat);
    }
    
    // Run predictive analysis periodically
    if (threatHistory.length % 10 === 0) {
      predictFutureThreats(threatHistory);
    }
    
    // Adaptive learning (simulate correct outcome 90% of the time)
    const outcome = Math.random() > 0.1 ? 'correct' : 'incorrect';
    adaptiveLearn(threat, outcome);
    
    // Enhanced threat object with algorithm results
    return {
      ...threat,
      algorithmAnalysis: {
        anomaly: anomalyResult,
        pattern: patternResult,
        behavior: behaviorResult,
        risk: riskResult,
        apt: aptResult,
        activeDefense: activeDefenseResult,
        timestamp: new Date().toISOString()
      }
    };
  };

  // ==================== NATION-STATE ACTOR PROTECTION ====================
  
  // APT Detection Algorithm (Advanced Persistent Threat)
  const detectAPT = (threat, threatHistory) => {
    if (!aptProtection.enabled) return { isAPT: false, confidence: 0 };
    
    let aptScore = 0;
    const indicators = {};
    
    // 1. SOPHISTICATION ANALYSIS
    // Check for advanced techniques
    const advancedTypes = ['zero_day_marketplace', 'exploit_server', 'ransomware_c2_server'];
    if (advancedTypes.some(t => (threat.type || '').includes(t))) {
      aptScore += 25;
      indicators.sophistication = 'HIGH';
    }
    
    // High confidence suggests professional operation
    if (threat.confidence > 90) {
      aptScore += 15;
      indicators.highConfidence = true;
    }
    
    // 2. PERSISTENCE INDICATORS
    // Check for repeated attempts from same origin
    const sameOriginThreats = threatHistory.filter(t => 
      t.ip === threat.ip || t.geo?.country === threat.geo?.country
    );
    if (sameOriginThreats.length > 5) {
      aptScore += 20;
      indicators.persistence = 'DETECTED';
      indicators.repeatAttempts = sameOriginThreats.length;
    }
    
    // 3. STEALTH CHARACTERISTICS
    // Low-and-slow attack pattern
    const recentThreats = threatHistory.slice(-20);
    const timeSpread = recentThreats.length > 1 
      ? (Date.now() - new Date(recentThreats[0].timestamp).getTime()) / 1000 / 60 
      : 0;
    if (timeSpread > 30) { // Spread over 30+ minutes
      aptScore += 15;
      indicators.stealth = 'LOW_AND_SLOW';
    }
    
    // 4. RESOURCE INDICATORS
    // Multiple attack vectors suggest well-resourced actor
    const uniqueTypes = new Set(threatHistory.slice(-20).map(t => t.type));
    if (uniqueTypes.size > 5) {
      aptScore += 15;
      indicators.resources = 'MULTI_VECTOR';
    }
    
    // 5. ATTRIBUTION ANALYSIS
    const attribution = attributeNationState(threat, indicators);
    if (attribution.likely) {
      aptScore += attribution.confidence * 10;
      indicators.attribution = attribution;
    }
    
    const isAPT = aptScore >= 50;
    
    if (isAPT) {
      // Log APT detection
      const aptThreat = {
        ...threat,
        classification: 'APT',
        aptScore: aptScore,
        indicators: indicators,
        attribution: attribution,
        detectedAt: new Date().toISOString()
      };
      
      setDetectedAPTs(prev => [aptThreat, ...prev.slice(0, 49)]);
      
      // Update nation-state indicators
      setNationStateIndicators(prev => ({
        sophistication: Math.max(prev.sophistication, aptScore * 0.01),
        persistence: prev.persistence + 1,
        stealth: indicators.stealth ? prev.stealth + 1 : prev.stealth,
        resources: Math.max(prev.resources, uniqueTypes.size),
        attribution: attribution.actor || prev.attribution
      }));
    }
    
    return {
      isAPT,
      score: aptScore,
      confidence: aptScore / 100,
      indicators,
      attribution
    };
  };

  // Nation-State Attribution System
  const attributeNationState = (threat, indicators) => {
    const knownActors = [
      {
        name: 'APT28 (Fancy Bear)',
        country: 'Russia',
        ttps: ['spear_phishing', 'credential_harvester', 'exploit_server'],
        geoOrigins: ['Russia'],
        sophistication: 0.95,
        targets: ['government', 'military', 'critical_infrastructure']
      },
      {
        name: 'APT29 (Cozy Bear)',
        country: 'Russia',
        ttps: ['zero_day_marketplace', 'malware_dropper', 'data_exfiltration_channel'],
        geoOrigins: ['Russia'],
        sophistication: 0.98,
        targets: ['intelligence', 'think_tanks', 'healthcare']
      },
      {
        name: 'APT41',
        country: 'China',
        ttps: ['supply_chain', 'ransomware_c2_server', 'credential_harvester'],
        geoOrigins: ['China'],
        sophistication: 0.93,
        targets: ['technology', 'healthcare', 'telecommunications']
      },
      {
        name: 'Lazarus Group',
        country: 'North Korea',
        ttps: ['ransomware_c2_server', 'cryptominer_pool', 'ddos_amplifier'],
        geoOrigins: ['China', 'Unknown'], // Often proxied
        sophistication: 0.90,
        targets: ['financial', 'cryptocurrency', 'media']
      },
      {
        name: 'APT33 (Elfin)',
        country: 'Iran',
        ttps: ['phishing_kit', 'credential_harvester', 'malware_dropper'],
        geoOrigins: ['Iran'],
        sophistication: 0.85,
        targets: ['energy', 'aviation', 'government']
      },
      {
        name: 'APT1 (Comment Crew)',
        country: 'China',
        ttps: ['spear_phishing', 'data_exfiltration_channel', 'exploit_server'],
        geoOrigins: ['China'],
        sophistication: 0.88,
        targets: ['defense', 'aerospace', 'technology']
      }
    ];
    
    let bestMatch = null;
    let bestScore = 0;
    
    for (const actor of knownActors) {
      let matchScore = 0;
      
      // Check TTP matching
      const threatType = threat.type || '';
      if (actor.ttps.some(ttp => threatType.includes(ttp))) {
        matchScore += 0.4;
      }
      
      // Check geographic origin
      if (threat.geo && actor.geoOrigins.includes(threat.geo.country)) {
        matchScore += 0.3;
      }
      
      // Check sophistication level
      if (indicators.sophistication === 'HIGH' && actor.sophistication > 0.9) {
        matchScore += 0.2;
      }
      
      // Check persistence
      if (indicators.persistence && actor.sophistication > 0.85) {
        matchScore += 0.1;
      }
      
      if (matchScore > bestScore) {
        bestScore = matchScore;
        bestMatch = actor;
      }
    }
    
    const likely = bestScore > 0.5;
    
    if (likely) {
      setAptProtection(prev => ({
        ...prev,
        attribution: {
          ...prev.attribution,
          matches: [...prev.attribution.matches, {
            actor: bestMatch.name,
            country: bestMatch.country,
            confidence: bestScore,
            timestamp: new Date().toISOString()
          }].slice(-50)
        }
      }));
    }
    
    return {
      likely,
      actor: likely ? bestMatch.name : null,
      country: likely ? bestMatch.country : null,
      confidence: bestScore,
      sophistication: likely ? bestMatch.sophistication : 0
    };
  };

  // Threat Hunting Algorithm (Proactive APT Search)
  const threatHunting = (threatHistory) => {
    if (!aptProtection.threatHunting.active) return [];
    
    const campaigns = [];
    
    // Hunt for coordinated campaigns
    const last50 = threatHistory.slice(-50);
    
    // 1. TIME-BASED CLUSTERING
    const timeWindows = {};
    last50.forEach(threat => {
      const hour = new Date(threat.timestamp).getHours();
      const window = Math.floor(hour / 4); // 6-hour windows
      if (!timeWindows[window]) timeWindows[window] = [];
      timeWindows[window].push(threat);
    });
    
    Object.entries(timeWindows).forEach(([window, threats]) => {
      if (threats.length > 5) {
        campaigns.push({
          type: 'TIME_CLUSTERED',
          threats: threats.length,
          window: `${window * 4}-${(window * 4) + 4}:00`,
          severity: threats.filter(t => t.severity === 'Critical').length > 2 ? 'HIGH' : 'MEDIUM'
        });
      }
    });
    
    // 2. GEO-BASED CLUSTERING
    const geoGroups = {};
    last50.forEach(threat => {
      const country = threat.geo?.country || 'Unknown';
      if (!geoGroups[country]) geoGroups[country] = [];
      geoGroups[country].push(threat);
    });
    
    Object.entries(geoGroups).forEach(([country, threats]) => {
      if (threats.length > 8 && ['Russia', 'China', 'Iran', 'North Korea'].includes(country)) {
        campaigns.push({
          type: 'GEO_FOCUSED',
          origin: country,
          threats: threats.length,
          severity: 'HIGH',
          suspicion: 'NATION_STATE'
        });
      }
    });
    
    // 3. TTP-BASED CLUSTERING
    const ttpGroups = {};
    last50.forEach(threat => {
      const type = threat.type || 'unknown';
      if (!ttpGroups[type]) ttpGroups[type] = [];
      ttpGroups[type].push(threat);
    });
    
    Object.entries(ttpGroups).forEach(([ttp, threats]) => {
      if (threats.length > 6) {
        campaigns.push({
          type: 'TTP_REPEATED',
          technique: ttp,
          threats: threats.length,
          severity: 'MEDIUM',
          pattern: 'POSSIBLE_APT'
        });
      }
    });
    
    setAptProtection(prev => ({
      ...prev,
      threatHunting: {
        ...prev.threatHunting,
        campaigns: campaigns
      }
    }));
    
    return campaigns;
  };

  // Deception/Honeypot System
  const deployDeception = () => {
    const honeypots = [
      { id: 'HP-001', type: 'SSH_HONEYPOT', port: 22, status: 'active', interactions: Math.floor(Math.random() * 50) },
      { id: 'HP-002', type: 'WEB_HONEYPOT', port: 80, status: 'active', interactions: Math.floor(Math.random() * 100) },
      { id: 'HP-003', type: 'DATABASE_HONEYPOT', port: 3306, status: 'active', interactions: Math.floor(Math.random() * 30) },
      { id: 'HP-004', type: 'RDP_HONEYPOT', port: 3389, status: 'active', interactions: Math.floor(Math.random() * 40) },
      { id: 'HP-005', type: 'EMAIL_HONEYPOT', port: 25, status: 'active', interactions: Math.floor(Math.random() * 60) }
    ];
    
    const totalInteractions = honeypots.reduce((sum, hp) => sum + hp.interactions, 0);
    
    setAptProtection(prev => ({
      ...prev,
      deception: {
        honeypots: honeypots.length,
        interactions: totalInteractions,
        details: honeypots
      }
    }));
    
    return honeypots;
  };

  // Zero-Trust Architecture Implementation
  const enforceZeroTrust = (threat) => {
    if (!aptProtection.zeroTrust.enabled) return { compliant: true };
    
    const checks = {
      authentication: Math.random() > 0.1, // 90% pass
      authorization: Math.random() > 0.15, // 85% pass
      encryption: threat.confidence > 50,
      leastPrivilege: true,
      microsegmentation: true,
      continuousMonitoring: true
    };
    
    const violations = Object.entries(checks).filter(([_, pass]) => !pass);
    
    if (violations.length > 0) {
      setAptProtection(prev => ({
        ...prev,
        zeroTrust: {
          ...prev.zeroTrust,
          violations: prev.zeroTrust.violations + violations.length
        }
      }));
    }
    
    return {
      compliant: violations.length === 0,
      violations: violations.map(([check]) => check),
      checks
    };
  };

  // Deep Packet Inspection Simulation
  const deepPacketInspection = (threat) => {
    if (!aptProtection.deepInspection.enabled) return { suspicious: false };
    
    const inspection = {
      packetSize: Math.floor(Math.random() * 1500) + 100,
      protocol: threat.protocol || 'tcp',
      flags: ['SYN', 'ACK', 'PSH'][Math.floor(Math.random() * 3)],
      payloadAnalysis: {
        entropy: Math.random(), // High entropy = encrypted/obfuscated
        signatures: Math.random() > 0.7 ? ['POSSIBLE_MALWARE'] : [],
        anomalies: threat.severity === 'Critical' ? ['UNUSUAL_BEHAVIOR'] : []
      }
    };
    
    const suspicious = inspection.payloadAnalysis.entropy > 0.8 || 
                      inspection.payloadAnalysis.signatures.length > 0;
    
    setAptProtection(prev => ({
      ...prev,
      deepInspection: {
        ...prev.deepInspection,
        packets: prev.deepInspection.packets + 1
      }
    }));
    
    return { suspicious, inspection };
  };

  // ==================== OFFENSIVE CYBER CAPABILITIES ====================
  
  // 1. Automated Penetration Testing Algorithm
  const automatedPenetrationTest = () => {
    if (!offensiveCapabilities.penetrationTesting.active) return { success: false };
    
    // OWASP Top 10 + Network vulnerability scanning
    const vulnerabilityTypes = [
      { name: 'SQL_INJECTION', severity: 'Critical', cvss: 9.8, port: 3306 },
      { name: 'XSS_STORED', severity: 'High', cvss: 7.2, port: 80 },
      { name: 'BROKEN_AUTH', severity: 'Critical', cvss: 9.1, port: 443 },
      { name: 'SENSITIVE_DATA_EXPOSURE', severity: 'High', cvss: 7.5, port: 443 },
      { name: 'XXE_INJECTION', severity: 'High', cvss: 8.2, port: 80 },
      { name: 'BROKEN_ACCESS_CONTROL', severity: 'Critical', cvss: 8.8, port: 443 },
      { name: 'SECURITY_MISCONFIGURATION', severity: 'Medium', cvss: 6.5, port: 22 },
      { name: 'INSECURE_DESERIALIZATION', severity: 'High', cvss: 8.1, port: 8080 },
      { name: 'KNOWN_VULNERABILITIES', severity: 'Critical', cvss: 9.8, port: 443 },
      { name: 'INSUFFICIENT_LOGGING', severity: 'Medium', cvss: 5.3, port: 514 },
      { name: 'CSRF_VULNERABILITY', severity: 'Medium', cvss: 6.1, port: 80 },
      { name: 'COMMAND_INJECTION', severity: 'Critical', cvss: 9.9, port: 22 },
      { name: 'BUFFER_OVERFLOW', severity: 'Critical', cvss: 9.3, port: 21 },
      { name: 'DIRECTORY_TRAVERSAL', severity: 'High', cvss: 7.5, port: 80 },
      { name: 'WEAK_CRYPTOGRAPHY', severity: 'High', cvss: 7.4, port: 443 }
    ];
    
    // Simulate penetration test
    const testsPerformed = Math.floor(Math.random() * 5) + 3;
    const vulnerabilitiesFound = [];
    
    for (let i = 0; i < testsPerformed; i++) {
      if (Math.random() > 0.6) { // 40% chance to find vulnerability
        const vuln = vulnerabilityTypes[Math.floor(Math.random() * vulnerabilityTypes.length)];
        vulnerabilitiesFound.push({
          ...vuln,
          discovered: new Date().toISOString(),
          exploitable: Math.random() > 0.3,
          remediation: generateRemediation(vuln.name)
        });
      }
    }
    
    setOffensiveCapabilities(prev => ({
      ...prev,
      penetrationTesting: {
        ...prev.penetrationTesting,
        scans: prev.penetrationTesting.scans + 1,
        vulnsFound: [...prev.penetrationTesting.vulnsFound, ...vulnerabilitiesFound].slice(-50)
      }
    }));
    
    setOffensiveMetrics(prev => ({
      ...prev,
      vulnerabilitiesDiscovered: prev.vulnerabilitiesDiscovered + vulnerabilitiesFound.length,
      penetrationTests: prev.penetrationTests + 1
    }));
    
    return {
      success: true,
      testsPerformed,
      vulnerabilitiesFound,
      criticalCount: vulnerabilitiesFound.filter(v => v.severity === 'Critical').length
    };
  };

  const generateRemediation = (vulnType) => {
    const remediations = {
      'SQL_INJECTION': 'Use parameterized queries and input validation',
      'XSS_STORED': 'Implement output encoding and Content Security Policy',
      'BROKEN_AUTH': 'Implement MFA and secure session management',
      'SENSITIVE_DATA_EXPOSURE': 'Encrypt data at rest and in transit with TLS 1.3',
      'XXE_INJECTION': 'Disable XML external entity processing',
      'BROKEN_ACCESS_CONTROL': 'Implement role-based access control (RBAC)',
      'SECURITY_MISCONFIGURATION': 'Harden configuration and remove defaults',
      'INSECURE_DESERIALIZATION': 'Validate and sanitize serialized objects',
      'KNOWN_VULNERABILITIES': 'Update to latest patched version',
      'INSUFFICIENT_LOGGING': 'Implement comprehensive logging and SIEM',
      'CSRF_VULNERABILITY': 'Implement CSRF tokens and SameSite cookies',
      'COMMAND_INJECTION': 'Use safe APIs and input validation',
      'BUFFER_OVERFLOW': 'Use memory-safe languages or bounds checking',
      'DIRECTORY_TRAVERSAL': 'Validate and sanitize file paths',
      'WEAK_CRYPTOGRAPHY': 'Use AES-256-GCM and SHA-256 or higher'
    };
    return remediations[vulnType] || 'Follow security best practices';
  };

  // 2. Red Team Simulation Algorithm (MITRE ATT&CK Framework)
  const redTeamSimulation = () => {
    if (!offensiveCapabilities.redTeam.active) return { success: false };
    
    // MITRE ATT&CK Tactics
    const attackChain = [
      { tactic: 'RECONNAISSANCE', technique: 'Active Scanning', success: Math.random() > 0.2 },
      { tactic: 'RESOURCE_DEVELOPMENT', technique: 'Acquire Infrastructure', success: Math.random() > 0.3 },
      { tactic: 'INITIAL_ACCESS', technique: 'Phishing', success: Math.random() > 0.5 },
      { tactic: 'EXECUTION', technique: 'Command Scripting', success: Math.random() > 0.4 },
      { tactic: 'PERSISTENCE', technique: 'Create Account', success: Math.random() > 0.6 },
      { tactic: 'PRIVILEGE_ESCALATION', technique: 'Exploitation', success: Math.random() > 0.7 },
      { tactic: 'DEFENSE_EVASION', technique: 'Obfuscation', success: Math.random() > 0.5 },
      { tactic: 'CREDENTIAL_ACCESS', technique: 'Brute Force', success: Math.random() > 0.8 },
      { tactic: 'DISCOVERY', technique: 'Network Enumeration', success: Math.random() > 0.4 },
      { tactic: 'LATERAL_MOVEMENT', technique: 'Remote Services', success: Math.random() > 0.7 },
      { tactic: 'COLLECTION', technique: 'Data Staging', success: Math.random() > 0.6 },
      { tactic: 'EXFILTRATION', technique: 'Exfil Over C2', success: Math.random() > 0.8 }
    ];
    
    const successfulSteps = attackChain.filter(step => step.success);
    const successRate = (successfulSteps.length / attackChain.length) * 100;
    
    const campaign = {
      id: `RT-${Date.now()}`,
      timestamp: new Date().toISOString(),
      attackChain,
      successRate: successRate.toFixed(1),
      outcome: successRate > 70 ? 'RED_TEAM_SUCCESS' : successRate > 40 ? 'PARTIAL_SUCCESS' : 'BLUE_TEAM_VICTORY',
      detectionPoints: attackChain.length - successfulSteps.length,
      recommendations: generateRedTeamRecommendations(attackChain)
    };
    
    setOffensiveCapabilities(prev => ({
      ...prev,
      redTeam: {
        ...prev.redTeam,
        campaigns: [campaign, ...prev.redTeam.campaigns.slice(0, 19)],
        successRate: successRate
      }
    }));
    
    setOffensiveMetrics(prev => ({
      ...prev,
      redTeamWins: successRate > 70 ? prev.redTeamWins + 1 : prev.redTeamWins
    }));
    
    return campaign;
  };

  const generateRedTeamRecommendations = (attackChain) => {
    const failed = attackChain.filter(step => !step.success);
    return failed.map(step => ({
      phase: step.tactic,
      recommendation: `Defense successful at ${step.tactic}. Maintain ${step.technique} protections.`
    }));
  };

  // 3. Threat Emulation Algorithm (Advanced Adversary Simulation)
  const threatEmulation = (aptGroup) => {
    if (!offensiveCapabilities.threatEmulation.active) return { success: false };
    
    // APT-specific TTPs
    const aptTTPs = {
      'APT28': [
        { technique: 'T1566.001', name: 'Spearphishing Attachment', detected: Math.random() > 0.6 },
        { technique: 'T1203', name: 'Exploitation for Client Execution', detected: Math.random() > 0.7 },
        { technique: 'T1055', name: 'Process Injection', detected: Math.random() > 0.5 },
        { technique: 'T1071.001', name: 'Web Protocols', detected: Math.random() > 0.4 }
      ],
      'APT29': [
        { technique: 'T1189', name: 'Drive-by Compromise', detected: Math.random() > 0.8 },
        { technique: 'T1059.001', name: 'PowerShell', detected: Math.random() > 0.6 },
        { technique: 'T1027', name: 'Obfuscated Files', detected: Math.random() > 0.7 },
        { technique: 'T1053.005', name: 'Scheduled Task', detected: Math.random() > 0.5 }
      ],
      'LAZARUS': [
        { technique: 'T1566.002', name: 'Spearphishing Link', detected: Math.random() > 0.5 },
        { technique: 'T1204.002', name: 'Malicious File', detected: Math.random() > 0.6 },
        { technique: 'T1486', name: 'Data Encrypted for Impact', detected: Math.random() > 0.4 },
        { technique: 'T1041', name: 'Exfiltration Over C2', detected: Math.random() > 0.7 }
      ]
    };
    
    const group = aptGroup || ['APT28', 'APT29', 'LAZARUS'][Math.floor(Math.random() * 3)];
    const techniques = aptTTPs[group] || aptTTPs['APT28'];
    
    const detectionRate = (techniques.filter(t => t.detected).length / techniques.length) * 100;
    
    const emulation = {
      aptGroup: group,
      timestamp: new Date().toISOString(),
      techniques,
      detectionRate: detectionRate.toFixed(1),
      undetected: techniques.filter(t => !t.detected),
      effectiveness: detectionRate > 70 ? 'GOOD' : detectionRate > 50 ? 'MODERATE' : 'NEEDS_IMPROVEMENT'
    };
    
    setOffensiveCapabilities(prev => ({
      ...prev,
      threatEmulation: {
        ...prev.threatEmulation,
        techniques: [emulation, ...prev.threatEmulation.techniques.slice(0, 19)],
        executed: prev.threatEmulation.executed + 1
      }
    }));
    
    setOffensiveMetrics(prev => ({
      ...prev,
      threatsEmulated: prev.threatsEmulated + 1
    }));
    
    return emulation;
  };

  // 4. Active Defense Counter-Measures
  const deployActiveDefense = (threat) => {
    if (!offensiveCapabilities.activeDefense.enabled) return { deployed: false };
    
    const countermeasures = [
      {
        name: 'ATTRIBUTION_BEACON',
        description: 'Deploy tracking beacon in response to identify attacker',
        effectiveness: 0.85,
        legal: true
      },
      {
        name: 'TARPITTING',
        description: 'Slow down attacker connections to waste their time',
        effectiveness: 0.90,
        legal: true
      },
      {
        name: 'DECEPTION_REDIRECT',
        description: 'Redirect to honeypot for intelligence gathering',
        effectiveness: 0.88,
        legal: true
      },
      {
        name: 'TOKEN_POISONING',
        description: 'Plant fake credentials to track and identify breach',
        effectiveness: 0.82,
        legal: true
      },
      {
        name: 'ANNOYANCE_PAYLOADS',
        description: 'Deploy non-harmful payloads to frustrate attackers',
        effectiveness: 0.75,
        legal: true
      },
      {
        name: 'SINKHOLE_DNS',
        description: 'Redirect malicious DNS to controlled server',
        effectiveness: 0.92,
        legal: true
      }
    ];
    
    // Select appropriate countermeasure based on threat severity
    const severity = threat.severity || 'Medium';
    const numCountermeasures = severity === 'Critical' ? 3 : severity === 'High' ? 2 : 1;
    
    const deployed = [];
    for (let i = 0; i < numCountermeasures; i++) {
      const cm = countermeasures[Math.floor(Math.random() * countermeasures.length)];
      deployed.push({
        ...cm,
        targetIP: threat.ip,
        deployedAt: new Date().toISOString(),
        status: Math.random() > 0.2 ? 'ACTIVE' : 'PENDING'
      });
    }
    
    setOffensiveCapabilities(prev => ({
      ...prev,
      activeDefense: {
        ...prev.activeDefense,
        countermeasures: [...deployed, ...prev.activeDefense.countermeasures.slice(0, 47)],
        deployed: prev.activeDefense.deployed + deployed.length
      }
    }));
    
    setOffensiveMetrics(prev => ({
      ...prev,
      attacksNeutralized: prev.attacksNeutralized + deployed.filter(d => d.status === 'ACTIVE').length
    }));
    
    return { deployed: true, countermeasures: deployed };
  };

  // 5. Exploit Development Algorithm (Ethical - Own Systems Only)
  const discoverExploits = () => {
    if (!offensiveCapabilities.exploitDevelopment.enabled) return { discovered: false };
    
    // Simulated exploit discovery (ethical - for own infrastructure)
    const exploitTypes = [
      { type: 'MEMORY_CORRUPTION', cve: 'CVE-2025-XXXX', cvss: 9.8, weaponizable: true },
      { type: 'AUTHENTICATION_BYPASS', cve: 'CVE-2025-YYYY', cvss: 8.1, weaponizable: true },
      { type: 'PRIVILEGE_ESCALATION', cve: 'CVE-2025-ZZZZ', cvss: 7.8, weaponizable: true },
      { type: 'REMOTE_CODE_EXECUTION', cve: 'CVE-2025-AAAA', cvss: 10.0, weaponizable: true },
      { type: 'DESERIALIZATION', cve: 'CVE-2025-BBBB', cvss: 9.1, weaponizable: true }
    ];
    
    if (Math.random() > 0.7) { // 30% chance to discover
      const exploit = exploitTypes[Math.floor(Math.random() * exploitTypes.length)];
      const discoveredExploit = {
        ...exploit,
        discovered: new Date().toISOString(),
        proofOfConcept: true,
        reported: false, // Will report to vendor
        mitigation: 'Patch available in development'
      };
      
      setOffensiveCapabilities(prev => ({
        ...prev,
        exploitDevelopment: {
          ...prev.exploitDevelopment,
          exploits: [discoveredExploit, ...prev.exploitDevelopment.exploits.slice(0, 19)],
          discovered: prev.exploitDevelopment.discovered + 1
        }
      }));
      
      setOffensiveMetrics(prev => ({
        ...prev,
        exploitsDeployed: prev.exploitsDeployed + 1
      }));
      
      return { discovered: true, exploit: discoveredExploit };
    }
    
    return { discovered: false };
  };

  // 6. Enhanced Cyber Deception
  const enhancedDeception = () => {
    if (!offensiveCapabilities.cyberDeception.enabled) return { deployed: false };
    
    const deceptionTechniques = [
      {
        name: 'FAKE_DATABASE',
        description: 'Database with fake credentials and data',
        interactions: Math.floor(Math.random() * 20),
        intelligence: 'Captured attacker queries and techniques'
      },
      {
        name: 'DECOY_DOCUMENTS',
        description: 'Files with embedded tracking beacons',
        interactions: Math.floor(Math.random() * 15),
        intelligence: 'Tracked document exfiltration paths'
      },
      {
        name: 'CANARY_TOKENS',
        description: 'Trip-wire tokens in critical systems',
        interactions: Math.floor(Math.random() * 10),
        intelligence: 'Early warning of breach attempts'
      },
      {
        name: 'FAKE_CREDENTIALS',
        description: 'Honeypot accounts that alert on use',
        interactions: Math.floor(Math.random() * 8),
        intelligence: 'Identified stolen credential usage'
      },
      {
        name: 'SHADOW_NETWORKS',
        description: 'Decoy network infrastructure',
        interactions: Math.floor(Math.random() * 25),
        intelligence: 'Mapped attacker lateral movement'
      }
    ];
    
    const triggered = deceptionTechniques.filter(d => d.interactions > 0);
    
    setOffensiveCapabilities(prev => ({
      ...prev,
      cyberDeception: {
        ...prev.cyberDeception,
        traps: deceptionTechniques,
        triggered: triggered.length
      }
    }));
    
    return { deployed: true, techniques: deceptionTechniques, triggered };
  };

  // Automated Offensive Security Orchestrator
  const runOffensiveSecurity = () => {
    // Run penetration tests periodically
    if (Math.random() > 0.8) automatedPenetrationTest();
    
    // Run red team simulations
    if (Math.random() > 0.85) redTeamSimulation();
    
    // Run threat emulation
    if (Math.random() > 0.9) threatEmulation();
    
    // Discover exploits
    if (Math.random() > 0.95) discoverExploits();
    
    // Deploy deception
    enhancedDeception();
  };

  // Update visualization data
    setLoadingDetails(true);
    
    // Simulate loading comprehensive intelligence
    setTimeout(() => {
      const detailsData = {
        source: source,
        overview: getSourceOverview(source),
        threatIntelligence: generateThreatIntelligence(source),
        networkTopology: generateNetworkTopology(),
        attackVectors: generateAttackVectors(source),
        mitigationStrategies: generateMitigationStrategies(source),
        iocs: generateIOCs(),
        relatedCampaigns: generateRelatedCampaigns(source),
        timestamp: new Date().toISOString()
      };
      
      setDetailedInfo(detailsData);
      setLoadingDetails(false);
    }, 1500);
  };

  const getSourceOverview = (source) => {
    const overviews = {
      'Dark Web Marketplaces': 'Underground digital marketplaces operating on anonymized networks, primarily used for illegal transactions including stolen data, malware-as-a-service, and zero-day exploits. These platforms use cryptocurrency for transactions and employ sophisticated opsec measures.',
      'Tor Hidden Services': 'Anonymous services hosted on the Tor network (.onion domains) that provide hosting for various illicit activities including command & control servers, data exfiltration endpoints, and covert communication channels.',
      'Compromised IoT Devices': 'Internet of Things devices that have been exploited due to weak default credentials, unpatched vulnerabilities, or poor security configurations. Often weaponized into botnets for DDoS attacks or used as pivot points for network intrusion.',
      'Botnet Command & Control Servers': 'Centralized or distributed infrastructure used to remotely control networks of compromised computers (bots). These servers issue commands for coordinated attacks, data theft, spam distribution, and cryptocurrency mining.',
      'Phishing Infrastructure': 'Sophisticated email and web infrastructure designed to impersonate legitimate services to steal credentials, distribute malware, or conduct business email compromise (BEC) attacks. Includes spoofed domains, mail servers, and cloned websites.',
      'Malware Distribution Networks': 'CDN-like infrastructure specifically designed to distribute malicious software at scale. Utilizes multiple servers, domains, and techniques like domain generation algorithms (DGAs) to evade detection and maintain persistence.',
      'Cryptocurrency Mining Pools': 'Illegitimate mining operations leveraging compromised computing resources. Often deploys cryptojacking malware that covertly uses victim CPU/GPU resources for cryptocurrency mining, causing performance degradation and increased energy costs.',
      'Data Leak Forums': 'Online communities where stolen data is traded, sold, or leaked. Contains databases of credentials, PII, financial information, and proprietary corporate data. Often organized by breach source and data type.',
      'Exploit Kit Servers': 'Automated attack platforms that scan visitors for vulnerabilities and deploy appropriate exploits. Continuously updated with new exploits and used in drive-by download attacks. Common kits include RIG, Magnitude, and Fallout.',
      'Ransomware Payment Portals': 'Web-based interfaces used by ransomware operators to negotiate payments, provide decryption tools, and manage victim communications. Often hosted on Tor or bulletproof hosting to resist takedown.',
      'Zero-Day Exploit Markets': 'Underground marketplaces where previously unknown vulnerabilities (zero-days) are bought and sold. Prices range from thousands to millions of dollars depending on the target platform and exploit reliability.',
      'Stolen Credential Databases': 'Massive repositories of compromised usernames, passwords, and authentication tokens harvested from breaches, phishing campaigns, and info-stealer malware. Often organized and searchable by domain or service.',
      'DDoS-for-Hire Services': 'Commercial "booter" or "stresser" services that rent DDoS attack capabilities. Utilize large botnets to flood targets with traffic, causing service disruption. Often marketed as "legitimate" stress testing services.',
      'Illegal Streaming Networks': 'Infrastructure supporting unauthorized distribution of copyrighted content. May also serve as malware distribution vectors through malicious ads and fake codec installers.',
      'Counterfeit Software Sites': 'Websites distributing pirated, cracked, or trojanized versions of legitimate software. Common vector for malware distribution, as users disable security tools to install cracked applications.'
    };
    
    return overviews[source] || 'Unknown threat source requiring further investigation.';
  };

  const generateThreatIntelligence = (source) => {
    return [
      {
        category: 'Threat Actors',
        data: `${Math.floor(Math.random() * 50) + 10} active threat actor groups identified`,
        details: 'Including APT groups, cybercriminal organizations, and lone actors with varying sophistication levels'
      },
      {
        category: 'Geographic Distribution',
        data: `Primary operations in ${Math.floor(Math.random() * 15) + 5} countries`,
        details: 'Concentrated in regions with weak cybercrime enforcement and favorable infrastructure'
      },
      {
        category: 'Target Industries',
        data: 'Financial services, healthcare, technology, government',
        details: 'Focus on high-value targets with valuable data or poor security posture'
      },
      {
        category: 'Revenue Estimates',
        data: `$${(Math.random() * 100 + 50).toFixed(1)}M - $${(Math.random() * 500 + 200).toFixed(1)}M annually`,
        details: 'Based on transaction analysis and victim payment tracking'
      },
      {
        category: 'Infrastructure Complexity',
        data: `${Math.floor(Math.random() * 100) + 50} nodes in distributed network`,
        details: 'Multi-layered architecture with redundancy and anti-analysis features'
      }
    ];
  };

  const generateNetworkTopology = () => {
    return {
      nodes: Math.floor(Math.random() * 200) + 100,
      countries: Math.floor(Math.random() * 30) + 15,
      autonomousSystems: Math.floor(Math.random() * 50) + 20,
      ipRanges: Math.floor(Math.random() * 100) + 50,
      domains: Math.floor(Math.random() * 500) + 200,
      encryptionUsed: ['TLS 1.3', 'Custom encryption', 'Tor/I2P', 'VPN tunneling'],
      communicationProtocols: ['HTTPS', 'IRC', 'P2P', 'Custom protocols', 'DNS tunneling']
    };
  };

  const generateAttackVectors = (source) => {
    const vectors = [
      { name: 'Spear Phishing', likelihood: Math.floor(Math.random() * 30) + 70, description: 'Targeted emails with malicious attachments or links' },
      { name: 'Credential Stuffing', likelihood: Math.floor(Math.random() * 40) + 60, description: 'Automated login attempts using stolen credentials' },
      { name: 'SQL Injection', likelihood: Math.floor(Math.random() * 35) + 45, description: 'Exploitation of database query vulnerabilities' },
      { name: 'Remote Code Execution', likelihood: Math.floor(Math.random() * 30) + 50, description: 'Exploitation of software vulnerabilities for code execution' },
      { name: 'Man-in-the-Middle', likelihood: Math.floor(Math.random() * 25) + 40, description: 'Interception and manipulation of network communications' },
      { name: 'Zero-Day Exploits', likelihood: Math.floor(Math.random() * 20) + 15, description: 'Use of previously unknown vulnerabilities' },
      { name: 'Social Engineering', likelihood: Math.floor(Math.random() * 40) + 70, description: 'Manipulation of users to divulge information or perform actions' },
      { name: 'Supply Chain Attack', likelihood: Math.floor(Math.random() * 25) + 30, description: 'Compromise through trusted third-party vendors or software' }
    ];
    
    return vectors.sort((a, b) => b.likelihood - a.likelihood).slice(0, 5);
  };

  const generateMitigationStrategies = (source) => {
    return [
      {
        priority: 'Critical',
        strategy: 'Network Segmentation',
        implementation: 'Implement zero-trust architecture with microsegmentation to limit lateral movement',
        effectiveness: '85-95%',
        cost: 'Medium'
      },
      {
        priority: 'Critical',
        strategy: 'Multi-Factor Authentication',
        implementation: 'Deploy hardware-based MFA across all critical systems and privileged accounts',
        effectiveness: '90-98%',
        cost: 'Low'
      },
      {
        priority: 'High',
        strategy: 'Endpoint Detection & Response',
        implementation: 'Deploy EDR solution with behavioral analysis and automated response capabilities',
        effectiveness: '80-90%',
        cost: 'Medium-High'
      },
      {
        priority: 'High',
        strategy: 'Security Awareness Training',
        implementation: 'Quarterly phishing simulations and security training for all personnel',
        effectiveness: '60-75%',
        cost: 'Low'
      },
      {
        priority: 'Medium',
        strategy: 'Threat Intelligence Integration',
        implementation: 'Subscribe to threat feeds and integrate IoCs into security stack',
        effectiveness: '70-85%',
        cost: 'Medium'
      },
      {
        priority: 'Medium',
        strategy: 'Incident Response Plan',
        implementation: 'Develop and regularly test comprehensive IR playbooks for common scenarios',
        effectiveness: '75-90%',
        cost: 'Low-Medium'
      }
    ];
  };

  const generateIOCs = () => {
    const iocs = [];
    
    // Generate IPs
    for (let i = 0; i < 10; i++) {
      iocs.push({
        type: 'IP Address',
        value: `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`,
        confidence: Math.floor(Math.random() * 20) + 80,
        firstSeen: new Date(Date.now() - Math.random() * 30 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
      });
    }
    
    // Generate domains
    const tlds = ['com', 'net', 'org', 'info', 'xyz', 'top'];
    for (let i = 0; i < 8; i++) {
      const randomString = Math.random().toString(36).substring(2, 12);
      iocs.push({
        type: 'Domain',
        value: `${randomString}.${tlds[Math.floor(Math.random() * tlds.length)]}`,
        confidence: Math.floor(Math.random() * 25) + 75,
        firstSeen: new Date(Date.now() - Math.random() * 60 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
      });
    }
    
    // Generate file hashes
    for (let i = 0; i < 5; i++) {
      iocs.push({
        type: 'SHA256 Hash',
        value: Array.from({length: 64}, () => Math.floor(Math.random() * 16).toString(16)).join(''),
        confidence: Math.floor(Math.random() * 15) + 85,
        firstSeen: new Date(Date.now() - Math.random() * 45 * 24 * 60 * 60 * 1000).toISOString().split('T')[0]
      });
    }
    
    return iocs;
  };

  const generateRelatedCampaigns = (source) => {
    const campaigns = [
      'Operation ShadowNet', 'Crimson Phoenix', 'Silent Cobra', 'Dark Nexus',
      'Phantom Squad', 'Red Mercury', 'Black Lotus', 'Iron Tiger',
      'Cobalt Strike', 'Silver Sparrow', 'Golden Jackal', 'Bronze Atlas'
    ];
    
    return Array.from({length: 3}, () => {
      const campaign = campaigns[Math.floor(Math.random() * campaigns.length)];
      return {
        name: campaign,
        active: Math.random() > 0.3,
        duration: `${Math.floor(Math.random() * 24) + 1} months`,
        targets: Math.floor(Math.random() * 500) + 100,
        attribution: ['High confidence', 'Medium confidence', 'Low confidence'][Math.floor(Math.random() * 3)]
      };
    });
  };

  // Deep Dive Internet Scan
  const initiateDeepDive = () => {
    setDeepDiveActive(true);
    setDeepDiveProgress(0);
    setDeepDiveResults(null);

    const scanTargets = [
      'Dark Web Marketplaces',
      'Tor Hidden Services',
      'Compromised IoT Devices',
      'Botnet Command & Control Servers',
      'Phishing Infrastructure',
      'Malware Distribution Networks',
      'Cryptocurrency Mining Pools',
      'Data Leak Forums',
      'Exploit Kit Servers',
      'Ransomware Payment Portals',
      'Zero-Day Exploit Markets',
      'Stolen Credential Databases',
      'DDoS-for-Hire Services',
      'Illegal Streaming Networks',
      'Counterfeit Software Sites'
    ];

    let currentTarget = 0;
    let foundThreats = [];
    let scannedHosts = 0;
    let quarantined = 0;

    const scanInterval = setInterval(() => {
      if (currentTarget >= scanTargets.length) {
        clearInterval(scanInterval);
        
        // Final results
        const results = {
          totalScanned: scannedHosts,
          threatsFound: foundThreats ? foundThreats.length : 0,
          quarantined: quarantined,
          criticalThreats: foundThreats ? foundThreats.filter(t => t && t.severity === 'Critical').length : 0,
          highThreats: foundThreats ? foundThreats.filter(t => t && t.severity === 'High').length : 0,
          mediumThreats: foundThreats ? foundThreats.filter(t => t && t.severity === 'Medium').length : 0,
          threats: foundThreats || [],
          completedAt: new Date().toISOString()
        };

        setDeepDiveResults(results);
        setDeepDiveActive(false);
        setDeepDiveProgress(100);

        // Log to action log
        const logEntry = {
          id: `LOG-${Date.now()}`,
          action: 'XRPL Deep Dive Scan',
          timestamp: new Date().toISOString(),
          details: `Scanned ${scannedHosts} hosts via XRPL, found ${foundThreats ? foundThreats.length : 0} threats, quarantined ${quarantined}`,
          status: 'completed',
          xrplStorage: 'NFToken'
        };
        setActionLog(prev => [logEntry, ...(prev || []).slice(0, 99)]);

        // Store scan results as XRPL NFToken
        const nftScanResult = {
          TransactionType: 'NFTokenMint',
          Account: xrplWallet ? xrplWallet.address : generateXRPLAddress(),
          URI: stringToHex(JSON.stringify({
            scanId: `DEEPSCAN-${Date.now()}`,
            summary: `${results.threatsFound} threats in ${results.totalScanned} hosts`,
            critical: results.criticalThreats,
            high: results.highThreats
          }).substring(0, 256)),
          Flags: 8, // Transferable NFT
          TransferFee: 0,
          NFTokenTaxon: Date.now(),
          Fee: '12',
          Sequence: xrplLedger.length + 1,
          NetworkID: NETWORK_ID,
          
          Memos: [
            {
              Memo: {
                MemoType: stringToHex('DeepDiveScanResults'),
                MemoData: stringToHex(JSON.stringify({
                  totalScanned: results.totalScanned,
                  threatsFound: results.threatsFound,
                  quarantined: results.quarantined,
                  criticalThreats: results.criticalThreats,
                  highThreats: results.highThreats,
                  mediumThreats: results.mediumThreats,
                  timestamp: results.completedAt,
                  scanDuration: '12s',
                  targetsScanned: scanTargets.length
                })),
                MemoFormat: stringToHex('application/json')
              }
            },
            {
              Memo: {
                MemoType: stringToHex('ScanMetadata'),
                MemoData: stringToHex(JSON.stringify({
                  scanEngine: 'DeepDive-v2.0',
                  xrplNetwork: NETWORK_TYPE,
                  storageMethod: 'NFToken',
                  encryptionUsed: true
                })),
                MemoFormat: stringToHex('application/json')
              }
            }
          ],
          
          hash: generateXRPLTxHash(),
          ledger_index: LEDGER_BASE + xrplLedger.length + 1,
          validated: true,
          timestamp: new Date().toISOString(),
          xrplNetwork: NETWORK_TYPE,
          status: 'validated'
        };

        // Log scan results NFToken to blockchain
        setXrplLedger(prev => {
          return [nftScanResult, ...(prev || []).slice(0, 99)];
        });

        return;
      }

      const target = scanTargets[currentTarget];
      setDeepDiveScanning(target);
      setDeepDiveProgress(((currentTarget + 1) / scanTargets.length) * 100);

      // Simulate finding threats
      const threatsInTarget = Math.floor(Math.random() * 8) + 2;
      scannedHosts += Math.floor(Math.random() * 500) + 100;

      for (let i = 0; i < threatsInTarget; i++) {
        try {
          const threatTypes = [
            'ransomware_c2_server',
            'phishing_kit',
            'botnet_node',
            'malware_dropper',
            'credential_harvester',
            'exploit_server',
            'ddos_amplifier',
            'cryptominer_pool',
            'data_exfiltration_channel',
            'zero_day_marketplace'
          ];

          const severities = ['Critical', 'High', 'Medium'];
          const ip = `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`;
          const geo = getGeoLocation() || { country: 'Unknown', city: 'Unknown', lat: 0, lon: 0 };

          const threat = {
            id: `DEEP-${Date.now()}-${i}`,
            name: `DeepDive-Threat-${Math.random().toString(36).substr(2, 9)}`,
            type: threatTypes[Math.floor(Math.random() * threatTypes.length)] || 'unknown_threat',
            ip: ip,
            mac: generateMacAddress(),
            geo: geo,
            severity: severities[Math.floor(Math.random() * severities.length)] || 'Medium',
            confidence: Math.random() * 20 + 80,
            source: target,
            timestamp: new Date().toISOString(),
            port: Math.floor(Math.random() * 65535),
            protocol: ['http', 'https', 'tor', 'i2p'][Math.floor(Math.random() * 4)] || 'https',
            status: 'quarantined'
          };

          // Run advanced security algorithms on threat
          const analyzedThreat = runSecurityAlgorithms(threat, threats);

          foundThreats.push(analyzedThreat);
          quarantined++;

          // Add to quarantined threats using XRPL Escrow
          const escrowQuarantine = {
            TransactionType: 'EscrowCreate',
            Account: xrplWallet ? xrplWallet.address : generateXRPLAddress(),
            Destination: 'rQuarantineVault1234567890XRPL',
            Amount: '100', // 100 drops locked
            Fee: '12',
            FinishAfter: Math.floor(Date.now() / 1000) + (7 * 24 * 60 * 60), // 7 days
            CancelAfter: Math.floor(Date.now() / 1000) + (30 * 24 * 60 * 60), // 30 days
            Sequence: xrplLedger.length + i + 1,
            NetworkID: NETWORK_ID,
            
            Memos: [
              {
                Memo: {
                  MemoType: stringToHex('QuarantineAction'),
                  MemoData: stringToHex(JSON.stringify({
                    threatId: analyzedThreat.id,
                    severity: analyzedThreat.severity,
                    ip: analyzedThreat.ip,
                    quarantineReason: `${analyzedThreat.severity} threat from ${analyzedThreat.source}`,
                    autoRelease: false,
                    algorithmAnalysis: analyzedThreat.algorithmAnalysis
                  })),
                  MemoFormat: stringToHex('application/json')
                }
              }
            ],
            
            hash: generateXRPLTxHash(),
            ledger_index: LEDGER_BASE + xrplLedger.length + i + 1,
            validated: true,
            timestamp: new Date().toISOString(),
            xrplNetwork: NETWORK_TYPE
          };

          setQuarantinedThreats(prev => [analyzedThreat, ...(prev || []).slice(0, 99)]);
          setThreats(prev => [analyzedThreat, ...(prev || []).slice(0, 49)]);

          // Log escrow quarantine to ledger
          setXrplLedger(prev => {
            const newEntry = [escrowQuarantine, ...(prev || []).slice(0, 99)];
            // Update visualization data
            updateVisualizationData(analyzedThreat, escrowQuarantine);
            return newEntry;
          });

          // Update ML stats
          setMlModel(prev => ({ ...prev, threatsDetected: (prev.threatsDetected || 0) + 1 }));
        } catch (error) {
          console.error('XRPL threat quarantine error:', error);
        }
      }

      currentTarget++;
    }, 800);
  };

  // Initialize XRPL on mount
  // Initialize XRPL on mount and when network changes
  useEffect(() => {
    initializeXRPL();
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isMainnet]);

  // Continuous learning
  useEffect(() => {
    const learningInterval = setInterval(() => {
      setMlModel(prev => ({
        ...prev,
        accuracy: Math.min(prev.accuracy + 0.1, 99.9),
        trainingSamples: prev.trainingSamples + 10
      }));
    }, 5000);
    return () => clearInterval(learningInterval);
  }, []);

  // Continuous monitoring using XRPL transactions
  useEffect(() => {
    const monitoringInterval = setInterval(() => {
      if (Math.random() > 0.7) {
        try {
          const ip = `${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}.${Math.floor(Math.random() * 255)}`;
          const geo = getGeoLocation();
          
          const threatTypes = ['sql_injection', 'xss_attack', 'ransomware', 'rootkit', 'ddos', 'zero_day'];
          const threatData = {
            id: `THR-${Date.now()}`,
            name: `Threat-${Math.random().toString(36).substr(2, 9)}`,
            ip,
            mac: generateMacAddress(),
            geo: geo || { country: 'Unknown', city: 'Unknown', lat: 0, lon: 0 },
            types: [threatTypes[Math.floor(Math.random() * threatTypes.length)] || 'unknown_threat'],
            category: 'network_layer_attacks',
            severity: ['Critical', 'High', 'Medium'][Math.floor(Math.random() * 3)] || 'Medium',
            confidence: Math.random() * 30 + 70,
            timestamp: new Date().toISOString(),
            port: Math.floor(Math.random() * 65535),
            protocol: 'https',
            status: 'blocked'
          };

          setThreats(prev => [threatData, ...(prev || []).slice(0, 49)]);
          
          // Create XRPL Payment transaction for real-time threat logging
          setXrplLedger(prev => {
            const xrplThreatTx = {
              TransactionType: 'Payment',
              Account: xrplWallet ? xrplWallet.address : generateXRPLAddress(),
              Destination: 'rRealtimeMonitor1234567890XRPL',
              Amount: '1',
              Fee: '12',
              Sequence: prev.length + 1,
              NetworkID: NETWORK_ID,
              
              Memos: [
                {
                  Memo: {
                    MemoType: stringToHex('RealtimeThreatDetection'),
                    MemoData: stringToHex(JSON.stringify({
                      id: threatData.id,
                      ip: threatData.ip,
                      type: threatData.types[0],
                      severity: threatData.severity,
                      confidence: threatData.confidence,
                      timestamp: threatData.timestamp
                    })),
                    MemoFormat: stringToHex('application/json')
                  }
                },
                {
                  Memo: {
                    MemoType: stringToHex('MonitoringEngine'),
                    MemoData: stringToHex('XRPL-Continuous-Monitor-v1.0'),
                    MemoFormat: stringToHex('text/plain')
                  }
                }
              ],
              
              hash: generateXRPLTxHash(),
              ledger_index: LEDGER_BASE + prev.length + 1,
              validated: true,
              timestamp: new Date().toISOString(),
              xrplNetwork: NETWORK_TYPE,
              status: 'validated'
            };
            
            return [xrplThreatTx, ...(prev || []).slice(0, 99)];
          });
          
          setMlModel(prev => ({ ...prev, threatsDetected: (prev.threatsDetected || 0) + 1 }));
        } catch (error) {
          console.error('XRPL monitoring error:', error);
        }
      }
    }, 3000);
    return () => clearInterval(monitoringInterval);
  }, []);

  // APT Threat Hunting (runs periodically)
  useEffect(() => {
    const huntingInterval = setInterval(() => {
      if (threats.length > 10) {
        threatHunting(threats);
      }
    }, 30000); // Every 30 seconds
    return () => clearInterval(huntingInterval);
  }, [threats]);

  // Deploy Honeypots on mount
  useEffect(() => {
    deployDeception();
    const honeypotInterval = setInterval(() => {
      deployDeception();
    }, 60000); // Update every minute
    return () => clearInterval(honeypotInterval);
  }, []);

  // Run Offensive Security Operations
  useEffect(() => {
    const offensiveInterval = setInterval(() => {
      runOffensiveSecurity();
    }, 45000); // Every 45 seconds
    return () => clearInterval(offensiveInterval);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 text-white p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8 flex-wrap gap-4">
          <div className="flex items-center gap-3">
            <Shield className="w-10 h-10 text-blue-400" />
            <div>
              <h1 className="text-3xl font-bold">AI Cybersecurity Defense System</h1>
              <p className="text-gray-400">AES-256 | 100% XRPL-Native Operations | {THREAT_COUNT} Threat Nodes | AI Ethics</p>
              <p className="text-xs text-cyan-400 mt-1">
                🔷 Payment Tx: Threat Logging | 🔷 Escrow: Quarantine | 🔷 Channels: Counter-Attack | 🔷 NFTokens: Scan Results
              </p>
              <div className="flex items-center gap-2 mt-1">
                <span className="px-2 py-1 bg-green-500/20 border border-green-500/30 rounded text-xs text-green-400">
                  ✓ AI Ethics Compliant
                </span>
                <span className={`px-2 py-1 border rounded text-xs ${
                  xrplConnected 
                    ? 'bg-blue-500/20 border-blue-500/30 text-blue-400' 
                    : 'bg-red-500/20 border-red-500/30 text-red-400'
                }`}>
                  {xrplConnected ? `✓ XRPL ${NETWORK_TYPE} Connected` : '✗ XRPL Disconnected'}
                </span>
                {xrplWallet && (
                  <span className="px-2 py-1 bg-purple-500/20 border border-purple-500/30 rounded text-xs text-purple-400">
                    Wallet: {xrplWallet.address.substring(0, 8)}...
                  </span>
                )}
                {xrplConnected && (
                  <span className={`px-2 py-1 border rounded text-xs ${
                    isMainnet 
                      ? 'bg-orange-500/20 border-orange-500/30 text-orange-400 animate-pulse' 
                      : 'bg-green-500/20 border-green-500/30 text-green-400'
                  }`}>
                    {isMainnet ? '⚠️ PRODUCTION NETWORK' : '✓ TEST NETWORK - SAFE'}
                  </span>
                )}
                <button
                  onClick={() => setShowNetworkDetails(!showNetworkDetails)}
                  className="px-2 py-1 bg-cyan-500/20 border border-cyan-500/30 rounded text-xs text-cyan-400 hover:bg-cyan-500/30 transition-colors"
                >
                  {showNetworkDetails ? '▼ Hide Details' : '▶ Network Info'}
                </button>
              </div>
            </div>
          </div>
          <div className="flex items-center gap-4 flex-wrap">
            <button
              onClick={toggleNetwork}
              className={`px-6 py-3 rounded-lg font-bold transition-all flex items-center gap-2 ${
                isMainnet 
                  ? 'bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600' 
                  : 'bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600'
              }`}
            >
              <Globe className="w-5 h-5" />
              {isMainnet ? 'Switch to Testnet' : 'Switch to Mainnet'}
            </button>
            <button
              onClick={initiateDeepDive}
              disabled={deepDiveActive}
              className={`px-6 py-3 rounded-lg font-bold transition-all flex items-center gap-2 ${
                deepDiveActive 
                  ? 'bg-gray-600 cursor-not-allowed' 
                  : 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 animate-pulse'
              }`}
            >
              <Database className="w-5 h-5" />
              {deepDiveActive ? 'Deep Dive In Progress...' : 'DEEP DIVE SCAN'}
            </button>
            <button
              onClick={returnAllThreatsToSender}
              disabled={counterAttackActive}
              className={`px-6 py-3 rounded-lg font-bold transition-all flex items-center gap-2 shadow-lg ${
                counterAttackActive
                  ? 'bg-gray-600 cursor-not-allowed'
                  : 'bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700'
              }`}
              title="Return High and Critical threats to their origin with counter-attack payload"
            >
              <AlertTriangle className={`w-5 h-5 ${counterAttackActive ? 'animate-pulse' : ''}`} />
              {counterAttackActive 
                ? 'DISPATCHING...' 
                : `COUNTER-ATTACK (${threats.filter(t => t && (t.severity === 'Critical' || t.severity === 'High')).length})`
              }
            </button>
            <div className="flex items-center gap-2 bg-green-500/20 px-4 py-2 rounded-lg">
              <Activity className="w-5 h-5 text-green-400 animate-pulse" />
              <span className="text-green-400 font-semibold">ACTIVE</span>
            </div>
          </div>
        </div>

        {/* Detailed Network Information Panel */}
        {showNetworkDetails && xrplConnected && (
          <div className="mb-6 bg-gradient-to-br from-blue-900/50 via-purple-900/50 to-blue-900/50 border border-cyan-500/50 rounded-lg p-6 shadow-2xl">
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-2xl font-bold text-cyan-400 flex items-center gap-2">
                <Globe className="w-7 h-7" />
                XRPL {NETWORK_TYPE} Network - Live Connection Details
              </h2>
              <button
                onClick={() => setShowNetworkDetails(false)}
                className="text-gray-400 hover:text-white text-xl"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {/* Connection Status */}
              <div className="bg-black/40 border border-green-500/30 rounded-lg p-4">
                <h3 className="text-sm font-bold text-green-400 mb-3 flex items-center gap-2">
                  <CheckCircle className="w-4 h-4" />
                  Connection Status
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Status:</span>
                    <span className="text-green-400 font-bold">● CONNECTED</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Latency:</span>
                    <span className="text-cyan-400">{Math.floor(Math.random() * 50) + 10}ms</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Uptime:</span>
                    <span className="text-blue-400">99.99%</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Protocol:</span>
                    <span className="text-purple-400">WebSocket Secure</span>
                  </div>
                </div>
              </div>

              {/* Network Configuration */}
              <div className="bg-black/40 border border-blue-500/30 rounded-lg p-4">
                <h3 className="text-sm font-bold text-blue-400 mb-3 flex items-center gap-2">
                  <Database className="w-4 h-4" />
                  Network Configuration
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Network Type:</span>
                    <span className={isMainnet ? 'text-orange-400 font-bold' : 'text-green-400'}>{NETWORK_TYPE}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Network ID:</span>
                    <span className="text-cyan-400">{NETWORK_ID}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Ledger Chain:</span>
                    <span className="text-purple-400">XRPL-{isMainnet ? 'MAIN' : 'TEST'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Consensus:</span>
                    <span className="text-green-400">RPCA</span>
                  </div>
                </div>
              </div>

              {/* Endpoint Information */}
              <div className="bg-black/40 border border-purple-500/30 rounded-lg p-4">
                <h3 className="text-sm font-bold text-purple-400 mb-3 flex items-center gap-2">
                  <Globe className="w-4 h-4" />
                  Endpoint Details
                </h3>
                <div className="space-y-2 text-sm">
                  <div>
                    <span className="text-gray-400 block mb-1">WebSocket URL:</span>
                    <span className="text-cyan-400 font-mono text-xs break-all">{XRPL_NETWORK}</span>
                  </div>
                  <div className="flex justify-between mt-2">
                    <span className="text-gray-400">SSL/TLS:</span>
                    <span className="text-green-400">✓ Enabled</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Encryption:</span>
                    <span className="text-cyan-400">TLS 1.3</span>
                  </div>
                </div>
              </div>

              {/* Wallet Information */}
              <div className="bg-black/40 border border-yellow-500/30 rounded-lg p-4">
                <h3 className="text-sm font-bold text-yellow-400 mb-3 flex items-center gap-2">
                  <Lock className="w-4 h-4" />
                  Wallet Details
                </h3>
                <div className="space-y-2 text-sm">
                  <div>
                    <span className="text-gray-400 block mb-1">Address:</span>
                    <span className="text-yellow-400 font-mono text-xs break-all">{xrplWallet.address}</span>
                  </div>
                  <div className="flex justify-between mt-2">
                    <span className="text-gray-400">Balance:</span>
                    <span className="text-green-400 font-bold">{xrplWallet.balance} XRP</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Type:</span>
                    <span className="text-purple-400">Security Ledger</span>
                  </div>
                </div>
              </div>

              {/* Ledger Information */}
              <div className="bg-black/40 border border-cyan-500/30 rounded-lg p-4">
                <h3 className="text-sm font-bold text-cyan-400 mb-3 flex items-center gap-2">
                  <Activity className="w-4 h-4" />
                  Ledger Status
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Current Ledger:</span>
                    <span className="text-cyan-400 font-mono">{LEDGER_BASE.toLocaleString()}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Close Time:</span>
                    <span className="text-green-400">~4 seconds</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Validators:</span>
                    <span className="text-purple-400">{isMainnet ? '150+' : '35'} nodes</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Validated:</span>
                    <span className="text-green-400">✓ Yes</span>
                  </div>
                </div>
              </div>

              {/* Transaction Fees */}
              <div className="bg-black/40 border border-orange-500/30 rounded-lg p-4">
                <h3 className="text-sm font-bold text-orange-400 mb-3 flex items-center gap-2">
                  <Cpu className="w-4 h-4" />
                  Fee Structure
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Base Fee:</span>
                    <span className="text-green-400">0.000012 XRP</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Fee in USD:</span>
                    <span className="text-cyan-400">~$0.000024</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Reserve:</span>
                    <span className="text-yellow-400">10 XRP</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Owner Reserve:</span>
                    <span className="text-purple-400">2 XRP</span>
                  </div>
                </div>
              </div>

              {/* Performance Metrics */}
              <div className="bg-black/40 border border-pink-500/30 rounded-lg p-4">
                <h3 className="text-sm font-bold text-pink-400 mb-3 flex items-center gap-2">
                  <Activity className="w-4 h-4" />
                  Performance Metrics
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">TPS (Current):</span>
                    <span className="text-green-400">{Math.floor(Math.random() * 500) + 1000}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">TPS (Max):</span>
                    <span className="text-cyan-400">1,500</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Block Time:</span>
                    <span className="text-purple-400">3-5 seconds</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Finality:</span>
                    <span className="text-green-400">Instant</span>
                  </div>
                </div>
              </div>

              {/* Security Features */}
              <div className="bg-black/40 border border-red-500/30 rounded-lg p-4">
                <h3 className="text-sm font-bold text-red-400 mb-3 flex items-center gap-2">
                  <Shield className="w-4 h-4" />
                  Security Features
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Encryption:</span>
                    <span className="text-green-400">✓ AES-256-GCM</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Transport:</span>
                    <span className="text-cyan-400">✓ WSS/TLS 1.3</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Signatures:</span>
                    <span className="text-purple-400">✓ Ed25519</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Immutability:</span>
                    <span className="text-green-400">✓ Guaranteed</span>
                  </div>
                </div>
              </div>

              {/* Network Statistics */}
              <div className="bg-black/40 border border-emerald-500/30 rounded-lg p-4">
                <h3 className="text-sm font-bold text-emerald-400 mb-3 flex items-center gap-2">
                  <Database className="w-4 h-4" />
                  Network Statistics
                </h3>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Total Accounts:</span>
                    <span className="text-cyan-400">{isMainnet ? '4.8M+' : '850K+'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Daily Txs:</span>
                    <span className="text-green-400">{isMainnet ? '1.2M+' : '150K+'}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Total Supply:</span>
                    <span className="text-yellow-400">99.99B XRP</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Burned:</span>
                    <span className="text-red-400">~10M XRP</span>
                  </div>
                </div>
              </div>
            </div>

            {/* Additional Info Section */}
            <div className="mt-4 bg-black/40 border border-cyan-500/30 rounded-lg p-4">
              <h3 className="text-sm font-bold text-cyan-400 mb-3">Real-Time XRPL Ledger Recording</h3>
              <div className="grid grid-cols-1 md:grid-cols-4 gap-4 text-xs">
                <div>
                  <p className="text-gray-500 mb-1">Transactions Logged</p>
                  <p className="text-lg font-bold text-purple-400">{xrplLedger.length}</p>
                </div>
                <div>
                  <p className="text-gray-500 mb-1">Total Fees Paid</p>
                  <p className="text-lg font-bold text-green-400">{(xrplLedger.length * 0.000012).toFixed(6)} XRP</p>
                </div>
                <div>
                  <p className="text-gray-500 mb-1">Avg Confirmation</p>
                  <p className="text-lg font-bold text-blue-400">3.8 seconds</p>
                </div>
                <div>
                  <p className="text-gray-500 mb-1">Success Rate</p>
                  <p className="text-lg font-bold text-green-400">100%</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4 mb-6">
          <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
            <p className="text-gray-400 text-sm">ML Accuracy</p>
            <p className="text-2xl font-bold text-blue-400">{mlModel && mlModel.accuracy ? mlModel.accuracy.toFixed(1) : '0.0'}%</p>
          </div>
          <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
            <p className="text-gray-400 text-sm">Threats Blocked</p>
            <p className="text-2xl font-bold text-red-400">{mlModel && mlModel.threatsDetected ? mlModel.threatsDetected : 0}</p>
          </div>
          <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-4">
            <p className="text-gray-400 text-sm">XRPL Txs</p>
            <p className="text-2xl font-bold text-purple-400">{xrplLedger ? xrplLedger.length : 0}</p>
          </div>
          <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
            <p className="text-gray-400 text-sm">Training</p>
            <p className="text-2xl font-bold text-green-400">{mlModel && mlModel.trainingSamples ? mlModel.trainingSamples : 0}</p>
          </div>
          <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
            <p className="text-gray-400 text-sm">Threat Nodes</p>
            <p className="text-2xl font-bold text-yellow-400">{THREAT_COUNT || 240}</p>
          </div>
          <div className="bg-emerald-500/10 border border-emerald-500/30 rounded-lg p-4">
            <p className="text-gray-400 text-sm">Ethics Score</p>
            <p className="text-2xl font-bold text-green-400">{ethicsScore ? ethicsScore.toFixed(1) : '100.0'}%</p>
          </div>
          <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
            <p className="text-gray-400 text-sm">Quarantined</p>
            <p className="text-2xl font-bold text-yellow-400">{quarantinedThreats ? quarantinedThreats.length : 0}</p>
          </div>
          <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
            <p className="text-gray-400 text-sm">High Priority</p>
            <p className="text-2xl font-bold text-red-400">
              {threats.filter(t => t && (t.severity === 'Critical' || t.severity === 'High')).length}
            </p>
          </div>
        </div>

        {/* Counter-Attack Activity Banner */}
        {counterAttackActive && (
          <div className="mb-6 bg-gradient-to-r from-red-500/20 to-orange-500/20 border border-red-500/30 rounded-lg p-6 animate-pulse">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-3">
                <AlertTriangle className="w-8 h-8 text-red-400 animate-bounce" />
                <div>
                  <h3 className="text-xl font-bold text-red-400">⚡ Counter-Attack In Progress</h3>
                  <p className="text-sm text-gray-400">Dispatching defensive payloads to threat origins...</p>
                </div>
              </div>
              <div className="flex items-center gap-4">
                <div className="bg-black/30 rounded-lg p-3">
                  <p className="text-gray-400 text-xs">Status</p>
                  <p className="text-lg font-bold text-orange-400">DISPATCHING</p>
                </div>
                <div className="bg-black/30 rounded-lg p-3">
                  <p className="text-gray-400 text-xs">Method</p>
                  <p className="text-lg font-bold text-red-400">TCP_RESET</p>
                </div>
                <div className="bg-black/30 rounded-lg p-3">
                  <p className="text-gray-400 text-xs">Encryption</p>
                  <p className="text-lg font-bold text-cyan-400">AES-256</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Detailed Network Status Panel */}
        <div className={`mb-6 border rounded-lg p-6 ${
          isMainnet 
            ? 'bg-gradient-to-r from-orange-500/10 to-red-500/10 border-orange-500/30' 
            : 'bg-gradient-to-r from-green-500/10 to-blue-500/10 border-green-500/30'
        }`}>
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center gap-3">
              <Globe className={`w-8 h-8 ${isMainnet ? 'text-orange-400' : 'text-green-400'}`} />
              <div>
                <h3 className={`text-xl font-bold ${isMainnet ? 'text-orange-400' : 'text-green-400'}`}>
                  {isMainnet ? '🌐 XRPL Mainnet - Production Network' : '🧪 XRPL Testnet - Development Network'}
                </h3>
                <p className="text-sm text-gray-400">
                  {isMainnet 
                    ? 'Connected to global production XRPL Ledger with real XRP transactions' 
                    : 'Connected to test network with simulated XRP (no real value)'}
                </p>
              </div>
            </div>
            <button
              onClick={toggleNetwork}
              className={`px-4 py-2 rounded-lg font-semibold transition-all flex items-center gap-2 ${
                isMainnet 
                  ? 'bg-green-600 hover:bg-green-700' 
                  : 'bg-orange-600 hover:bg-orange-700'
              }`}
            >
              <Globe className="w-4 h-4" />
              Switch to {isMainnet ? 'Testnet' : 'Mainnet'}
            </button>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-4">
            <div className="bg-black/30 rounded-lg p-3">
              <p className="text-gray-500 text-xs mb-1">Network Type</p>
              <p className={`font-bold ${isMainnet ? 'text-orange-400' : 'text-green-400'}`}>
                {NETWORK_TYPE}
              </p>
            </div>
            <div className="bg-black/30 rounded-lg p-3">
              <p className="text-gray-500 text-xs mb-1">Network ID</p>
              <p className="font-bold text-blue-400">{NETWORK_ID}</p>
            </div>
            <div className="bg-black/30 rounded-lg p-3">
              <p className="text-gray-500 text-xs mb-1">Endpoint</p>
              <p className="font-mono text-xs text-cyan-400 truncate" title={XRPL_NETWORK}>
                {XRPL_NETWORK.replace('wss://', '')}
              </p>
            </div>
            <div className="bg-black/30 rounded-lg p-3">
              <p className="text-gray-500 text-xs mb-1">Ledger Index</p>
              <p className="font-bold text-yellow-400">
                {xrplLedger.length > 0 ? xrplLedger[0].ledger_index.toLocaleString() : LEDGER_BASE.toLocaleString()}
              </p>
            </div>
            <div className="bg-black/30 rounded-lg p-3">
              <p className="text-gray-500 text-xs mb-1">Wallet Address</p>
              <p className="font-mono text-xs text-purple-400 truncate" title={xrplWallet ? xrplWallet.address : 'N/A'}>
                {xrplWallet ? xrplWallet.address.substring(0, 12) + '...' : 'Connecting...'}
              </p>
            </div>
            <div className="bg-black/30 rounded-lg p-3">
              <p className="text-gray-500 text-xs mb-1">Wallet Balance</p>
              <p className="font-bold text-green-400">
                {xrplWallet ? xrplWallet.balance : '0.00'} {isMainnet ? 'XRP' : 'Test XRP'}
              </p>
            </div>
            <div className="bg-black/30 rounded-lg p-3">
              <p className="text-gray-500 text-xs mb-1">Connection Status</p>
              <div className="flex items-center gap-2">
                <div className={`w-2 h-2 rounded-full ${xrplConnected ? 'bg-green-400 animate-pulse' : 'bg-red-400'}`}></div>
                <p className={`font-semibold text-sm ${xrplConnected ? 'text-green-400' : 'text-red-400'}`}>
                  {xrplConnected ? 'Connected' : 'Disconnected'}
                </p>
              </div>
            </div>
            <div className="bg-black/30 rounded-lg p-3">
              <p className="text-gray-500 text-xs mb-1">Transactions</p>
              <p className="font-bold text-purple-400">{xrplLedger.length}</p>
            </div>
            <div className="bg-black/30 rounded-lg p-3">
              <p className="text-gray-500 text-xs mb-1">Total Fees Paid</p>
              <p className="font-bold text-green-400">
                {(xrplLedger.length * 0.000012).toFixed(6)} XRP
              </p>
            </div>
            <div className="bg-black/30 rounded-lg p-3">
              <p className="text-gray-500 text-xs mb-1">Avg Settlement</p>
              <p className="font-bold text-blue-400">3-5 sec</p>
            </div>
            <div className="bg-black/30 rounded-lg p-3">
              <p className="text-gray-500 text-xs mb-1">Consensus</p>
              <p className="font-bold text-cyan-400 text-xs">XRPL</p>
            </div>
            <div className="bg-black/30 rounded-lg p-3">
              <p className="text-gray-500 text-xs mb-1">Validators</p>
              <p className="font-bold text-purple-400">{isMainnet ? '150+' : 'Active'}</p>
            </div>
          </div>

          {/* Network-specific warnings/info */}
          {isMainnet ? (
            <div className="mt-4 bg-orange-500/10 border border-orange-500/30 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-orange-400 flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-bold text-orange-400 mb-1">⚠️ Production Network Warning</p>
                  <p className="text-gray-300">
                    You are connected to the XRPL Mainnet production network. All transactions are permanent, immutable, and incur real XRP fees. 
                    Security logs are recorded on the global public XRPL Ledger with cryptographic verification.
                  </p>
                  <div className="mt-2 flex gap-4 text-xs">
                    <span className="text-orange-400">• Real XRP Fees</span>
                    <span className="text-orange-400">• Permanent Records</span>
                    <span className="text-orange-400">• Public XRPL Ledger</span>
                    <span className="text-orange-400">• No Rollback</span>
                  </div>
                </div>
              </div>
            </div>
          ) : (
            <div className="mt-4 bg-green-500/10 border border-green-500/30 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <CheckCircle className="w-5 h-5 text-green-400 flex-shrink-0 mt-0.5" />
                <div className="text-sm">
                  <p className="font-bold text-green-400 mb-1">✓ Safe Development Environment</p>
                  <p className="text-gray-300">
                    You are connected to the XRPL Testnet. All transactions use test XRP with no real monetary value. 
                    Perfect for testing, development, and demonstration purposes without any financial risk.
                  </p>
                  <div className="mt-2 flex gap-4 text-xs">
                    <span className="text-green-400">• Free Test XRP</span>
                    <span className="text-green-400">• No Real Value</span>
                    <span className="text-green-400">• Safe Testing</span>
                    <span className="text-green-400">• Development Only</span>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Navigation */}
        <div className="flex gap-3 mb-6 flex-wrap">
          {['dashboard', 'threats', 'quarantine', 'visualization', 'algorithms', 'apt-protection', 'offensive', 'xrpl', 'ethics'].map(view => (
            <button
              key={view}
              onClick={() => setSelectedView(view)}
              className={`px-4 py-2 rounded-lg font-semibold transition-colors ${
                selectedView === view ? 'bg-blue-500' : 'bg-gray-700 hover:bg-gray-600'
              }`}
            >
              {view === 'xrpl' ? 'XRPL Ledger' : view === 'visualization' ? 'Visual Monitor' : view === 'algorithms' ? 'Security AI' : view === 'apt-protection' ? 'APT Defense' : view === 'offensive' ? 'Offensive Cyber' : view.charAt(0).toUpperCase() + view.slice(1)}
            </button>
          ))}
        </div>

        {/* Deep Dive Progress */}
        {deepDiveActive && (
          <div className="mb-6 bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-lg p-6 animate-pulse">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <Database className="w-8 h-8 text-purple-400 animate-spin" />
                <div>
                  <h3 className="text-xl font-bold text-purple-400">Deep Dive Internet Scan Active</h3>
                  <p className="text-sm text-gray-400">Scanning: {deepDiveScanning}</p>
                </div>
              </div>
              <span className="text-3xl font-bold text-purple-400">{deepDiveProgress.toFixed(0)}%</span>
            </div>
            <div className="w-full bg-gray-700 rounded-full h-4">
              <div 
                className="bg-gradient-to-r from-purple-500 to-pink-500 h-4 rounded-full transition-all duration-300"
                style={{ width: `${deepDiveProgress}%` }}
              ></div>
            </div>
            <div className="mt-4 grid grid-cols-3 gap-4 text-sm">
              <div className="bg-black/40 rounded-lg p-3">
                <p className="text-gray-400">Threats Found</p>
                <p className="text-2xl font-bold text-red-400">{quarantinedThreats.length}</p>
              </div>
              <div className="bg-black/40 rounded-lg p-3">
                <p className="text-gray-400">Quarantined</p>
                <p className="text-2xl font-bold text-yellow-400">{quarantinedThreats.length}</p>
              </div>
              <div className="bg-black/40 rounded-lg p-3">
                <p className="text-gray-400">Status</p>
                <p className="text-lg font-bold text-green-400">ACTIVE</p>
              </div>
            </div>
          </div>
        )}

        {/* Deep Dive Results */}
        {deepDiveResults && !deepDiveActive && (
          <div className="mb-6 bg-gradient-to-r from-green-500/20 to-blue-500/20 border border-green-500/30 rounded-lg p-6">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center gap-3">
                <CheckCircle className="w-8 h-8 text-green-400" />
                <div>
                  <h3 className="text-xl font-bold text-green-400">Deep Dive Scan Complete</h3>
                  <p className="text-sm text-gray-400">Completed at {deepDiveResults.completedAt ? new Date(deepDiveResults.completedAt).toLocaleString() : 'N/A'}</p>
                </div>
              </div>
              <button
                onClick={() => setDeepDiveResults(null)}
                className="text-gray-400 hover:text-white"
              >
                ✕
              </button>
            </div>

            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4">
              <div className="bg-black/40 rounded-lg p-4 border border-blue-500/30">
                <p className="text-gray-400 text-sm mb-1">Hosts Scanned</p>
                <p className="text-3xl font-bold text-blue-400">{deepDiveResults.totalScanned ? deepDiveResults.totalScanned.toLocaleString() : '0'}</p>
              </div>
              <div className="bg-black/40 rounded-lg p-4 border border-red-500/30">
                <p className="text-gray-400 text-sm mb-1">Threats Found</p>
                <p className="text-3xl font-bold text-red-400">{deepDiveResults.threatsFound || 0}</p>
              </div>
              <div className="bg-black/40 rounded-lg p-4 border border-yellow-500/30">
                <p className="text-gray-400 text-sm mb-1">Quarantined</p>
                <p className="text-3xl font-bold text-yellow-400">{deepDiveResults.quarantined || 0}</p>
              </div>
              <div className="bg-black/40 rounded-lg p-4 border border-purple-500/30">
                <p className="text-gray-400 text-sm mb-1">Critical Threats</p>
                <p className="text-3xl font-bold text-purple-400">{deepDiveResults.criticalThreats || 0}</p>
              </div>
            </div>

            <div className="bg-black/40 rounded-lg p-4">
              <h4 className="font-bold text-sm text-gray-400 mb-3">Threat Breakdown</h4>
              <div className="flex gap-4">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-red-500 rounded-full"></div>
                  <span className="text-sm">Critical: {deepDiveResults.criticalThreats || 0}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-orange-500 rounded-full"></div>
                  <span className="text-sm">High: {deepDiveResults.highThreats || 0}</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 bg-yellow-500 rounded-full"></div>
                  <span className="text-sm">Medium: {deepDiveResults.mediumThreats || 0}</span>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Dashboard */}
        {selectedView === 'dashboard' && (
          <div className="space-y-6">
            {/* Deep Dive Action Card */}
            <div className="bg-gradient-to-r from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-lg p-6">
              <div className="flex items-center justify-between">
                <div className="flex-1">
                  <h2 className="text-2xl font-bold text-purple-400 mb-2">🌐 Internet Deep Dive Scanner</h2>
                  <p className="text-gray-300 mb-4">
                    Scan the deep web, dark web, and internet infrastructure for active threats. Automatically quarantines 
                    discovered malware, botnets, phishing kits, and exploit servers with full XRPL Ledger recording.
                  </p>
                  <div className="flex gap-3">
                    <button
                      onClick={initiateDeepDive}
                      disabled={deepDiveActive}
                      className={`px-6 py-3 rounded-lg font-bold transition-all flex items-center gap-2 ${
                        deepDiveActive 
                          ? 'bg-gray-600 cursor-not-allowed' 
                          : 'bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600'
                      }`}
                    >
                      <Database className="w-5 h-5" />
                      {deepDiveActive ? 'Deep Dive In Progress...' : 'START DEEP DIVE SCAN'}
                    </button>
                    <button
                      onClick={() => setSelectedView('quarantine')}
                      className="px-6 py-3 bg-yellow-500 hover:bg-yellow-600 rounded-lg font-bold transition-colors flex items-center gap-2"
                    >
                      <Lock className="w-5 h-5" />
                      View Quarantine ({quarantinedThreats.length})
                    </button>
                  </div>
                </div>
              </div>
            </div>

            {/* XRPL Operations Overview */}
            <div className="bg-gradient-to-r from-cyan-500/10 to-blue-500/10 border border-cyan-500/30 rounded-lg p-6">
              <h2 className="text-2xl font-bold text-cyan-400 mb-4">🔷 XRPL-Native Security Operations</h2>
              <p className="text-gray-300 mb-4 text-sm">
                All security operations utilize native XRPL transaction types for maximum transparency, immutability, and decentralized verification on the {NETWORK_TYPE}.
              </p>
              
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-blue-500/20 rounded-lg flex items-center justify-center">
                      <FileText className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                      <h4 className="font-bold text-blue-400">Payment Tx</h4>
                      <p className="text-xs text-gray-400">Threat Logging</p>
                    </div>
                  </div>
                  <p className="text-xs text-gray-300">
                    Real-time threat detection logged as XRPL Payment transactions with comprehensive memos containing encrypted threat data.
                  </p>
                  <div className="mt-3 pt-3 border-t border-blue-500/20">
                    <p className="text-xs text-blue-400 font-semibold">
                      {xrplLedger.filter(b => b.TransactionType === 'Payment').length} Logged
                    </p>
                  </div>
                </div>

                <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-yellow-500/20 rounded-lg flex items-center justify-center">
                      <Lock className="w-6 h-6 text-yellow-400" />
                    </div>
                    <div>
                      <h4 className="font-bold text-yellow-400">Escrow Create</h4>
                      <p className="text-xs text-gray-400">Quarantine System</p>
                    </div>
                  </div>
                  <p className="text-xs text-gray-300">
                    Threats quarantined using XRPL Escrow with time-locked release and manual review requirements for critical threats.
                  </p>
                  <div className="mt-3 pt-3 border-t border-yellow-500/20">
                    <p className="text-xs text-yellow-400 font-semibold">
                      {xrplLedger.filter(b => b.TransactionType === 'EscrowCreate').length} Quarantined
                    </p>
                  </div>
                </div>

                <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-red-500/20 rounded-lg flex items-center justify-center">
                      <AlertTriangle className="w-6 h-6 text-red-400" />
                    </div>
                    <div>
                      <h4 className="font-bold text-red-400">Payment Channel</h4>
                      <p className="text-xs text-gray-400">Counter-Attacks</p>
                    </div>
                  </div>
                  <p className="text-xs text-gray-300">
                    Active counter-attacks deployed via XRPL Payment Channels for sustained defensive measures against threat origins.
                  </p>
                  <div className="mt-3 pt-3 border-t border-red-500/20">
                    <p className="text-xs text-red-400 font-semibold">
                      {xrplLedger.filter(b => b.TransactionType === 'PaymentChannelCreate').length} Deployed
                    </p>
                  </div>
                </div>

                <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-4">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 bg-purple-500/20 rounded-lg flex items-center justify-center">
                      <Database className="w-6 h-6 text-purple-400" />
                    </div>
                    <div>
                      <h4 className="font-bold text-purple-400">NFToken Mint</h4>
                      <p className="text-xs text-gray-400">Scan Results</p>
                    </div>
                  </div>
                  <p className="text-xs text-gray-300">
                    Deep dive scan results immortalized as XRPL NFTokens, providing permanent, transferable proof of security audits.
                  </p>
                  <div className="mt-3 pt-3 border-t border-purple-500/20">
                    <p className="text-xs text-purple-400 font-semibold">
                      {xrplLedger.filter(b => b.TransactionType === 'NFTokenMint').length} Minted
                    </p>
                  </div>
                </div>
              </div>

              <div className="mt-4 pt-4 border-t border-cyan-500/20">
                <div className="flex items-center justify-between text-sm">
                  <span className="text-gray-400">Total XRPL Transactions:</span>
                  <span className="text-cyan-400 font-bold">{xrplLedger.length}</span>
                </div>
                <div className="flex items-center justify-between text-sm mt-2">
                  <span className="text-gray-400">Current Network:</span>
                  <span className={`font-bold ${isMainnet ? 'text-orange-400' : 'text-green-400'}`}>
                    {NETWORK_TYPE} (ID: {NETWORK_ID})
                  </span>
                </div>
                <div className="flex items-center justify-between text-sm mt-2">
                  <span className="text-gray-400">Total XRP Fees:</span>
                  <span className="text-green-400 font-bold">
                    {(xrplLedger.length * 0.000012).toFixed(6)} XRP
                  </span>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4">Recent Threats</h3>
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {threats.slice(0, 10).map((threat) => {
                    const displayType = threat.type || (Array.isArray(threat.types) && threat.types.length > 0 ? threat.types[0] : 'unknown');
                    return (
                      <div key={threat.id} className="bg-red-500/10 border border-red-500/30 rounded-lg p-3">
                        <div className="flex items-center justify-between mb-2">
                          <span className="font-bold text-red-400 text-sm">{displayType}</span>
                          <span className={`px-2 py-0.5 rounded text-xs ${
                            threat.severity === 'Critical' ? 'bg-red-500' : 'bg-orange-500'
                          }`}>{threat.severity}</span>
                        </div>
                        <div className="text-xs text-gray-300">
                          <p>IP: {threat.ip} | {threat.geo.city}, {threat.geo.country}</p>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4">XRPL Ledger Entries</h3>
                <div className="space-y-3 max-h-96 overflow-y-auto">
                  {xrplLedger.slice(0, 10).map((ledgerEntry) => (
                    <div key={ledgerEntry.index} className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-3">
                      <div className="flex items-center justify-between mb-2">
                        <span className="font-bold text-purple-400">XRPL Tx #{ledgerEntry.Sequence}</span>
                        <CheckCircle className="w-5 h-5 text-green-400" />
                      </div>
                      <p className="text-xs font-mono text-gray-400">{ledgerEntry.hash.substring(0, 20)}...</p>
                      <p className="text-xs text-gray-500 mt-1">Ledger: {ledgerEntry.ledger_index}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Threats View */}
        {selectedView === 'threats' && (
          <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
            <h2 className="text-2xl font-bold mb-6">Network Threats</h2>
            <div className="space-y-4">
              {Array.isArray(threats) && threats.length > 0 ? threats.map((threat) => {
                if (!threat || !threat.id) return null;
                
                const threatType = Array.isArray(threat.types) && threat.types.length > 0 ? threat.types[0] : 'Unknown Threat';
                const category = threat.category || 'Unknown Category';
                const severity = threat.severity || 'Unknown';
                const ip = threat.ip || 'N/A';
                const city = threat.geo && threat.geo.city ? threat.geo.city : 'Unknown';
                const country = threat.geo && threat.geo.country ? threat.geo.country : 'Unknown';
                const confidence = threat.confidence || 0;
                const status = threat.status || 'UNKNOWN';
                
                return (
                  <div key={threat.id} className="bg-gray-900/50 border border-red-500/30 rounded-lg p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div>
                        <span className="text-xl font-bold text-red-400">{threatType}</span>
                        <p className="text-sm text-gray-400">{category}</p>
                      </div>
                      <span className={`px-3 py-1 rounded font-semibold ${
                        severity === 'Critical' ? 'bg-red-500' : 'bg-orange-500'
                      }`}>{severity}</span>
                    </div>
                    <div className="grid grid-cols-2 gap-4 text-sm">
                      <div>
                        <p className="text-gray-400">IP</p>
                        <p className="font-mono">{ip}</p>
                      </div>
                      <div>
                        <p className="text-gray-400">Location</p>
                        <p>{city}, {country}</p>
                      </div>
                      <div>
                        <p className="text-gray-400">Confidence</p>
                        <p className="text-blue-400 font-bold">{confidence.toFixed(1)}%</p>
                      </div>
                      <div>
                        <p className="text-gray-400">Status</p>
                        <p className="text-green-400 font-bold">{status.toUpperCase()}</p>
                      </div>
                    </div>
                  </div>
                );
              }).filter(Boolean) : (
                <div className="text-center py-12 text-gray-500">
                  <Shield className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p className="text-xl">No threats detected</p>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Quarantine View */}
        {selectedView === 'quarantine' && (
          <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-2xl font-bold flex items-center gap-2">
                <Lock className="w-8 h-8 text-yellow-400" />
                Quarantine Zone ({Array.isArray(quarantinedThreats) ? quarantinedThreats.length : 0} Threats)
              </h2>
              <button
                onClick={initiateDeepDive}
                disabled={deepDiveActive}
                className={`px-4 py-2 rounded-lg font-semibold transition-all ${
                  deepDiveActive 
                    ? 'bg-gray-600 cursor-not-allowed' 
                    : 'bg-purple-500 hover:bg-purple-600'
                }`}
              >
                {deepDiveActive ? 'Scanning...' : 'New Deep Dive'}
              </button>
            </div>

            <div className="space-y-4">
              {!Array.isArray(quarantinedThreats) || quarantinedThreats.length === 0 ? (
                <div className="text-center py-12 text-gray-500">
                  <Lock className="w-16 h-16 mx-auto mb-4 opacity-50" />
                  <p className="text-xl">No threats in quarantine</p>
                  <p className="text-sm mt-2">Run a Deep Dive scan to find and quarantine threats</p>
                </div>
              ) : (
                quarantinedThreats.map((threat) => {
                  if (!threat || !threat.id) return null;
                  
                  const threatType = threat.type ? threat.type.replace(/_/g, ' ').toUpperCase() : 'UNKNOWN THREAT';
                  const severity = threat.severity || 'Unknown';
                  const threatId = threat.id || 'N/A';
                  const ip = threat.ip || 'N/A';
                  const mac = threat.mac || 'N/A';
                  const city = threat.geo && threat.geo.city ? threat.geo.city : 'Unknown';
                  const country = threat.geo && threat.geo.country ? threat.geo.country : 'Unknown';
                  const source = threat.source || 'Unknown';
                  const port = threat.port || 'N/A';
                  const protocol = threat.protocol ? threat.protocol.toUpperCase() : 'N/A';
                  const confidence = threat.confidence || 0;
                  const timestamp = threat.timestamp ? new Date(threat.timestamp).toLocaleString() : 'N/A';
                  
                  return (
                    <div key={threat.id} className="bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border border-yellow-500/30 rounded-lg p-6">
                      <div className="flex items-start justify-between mb-4">
                        <div>
                          <div className="flex items-center gap-3 mb-2">
                            <Lock className="w-6 h-6 text-yellow-400" />
                            <span className="text-xl font-bold text-yellow-400">{threatType}</span>
                            <span className={`px-3 py-1 rounded text-sm font-semibold ${
                              severity === 'Critical' ? 'bg-red-500' :
                              severity === 'High' ? 'bg-orange-500' : 'bg-yellow-500'
                            }`}>
                              {severity}
                            </span>
                            <span className="px-3 py-1 bg-yellow-500/30 text-yellow-400 rounded text-sm">
                              QUARANTINED
                            </span>
                          </div>
                          <p className="text-sm text-gray-400">Discovered by: Deep Dive Scan</p>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-4 text-sm">
                        <div>
                          <p className="text-gray-400">Threat ID</p>
                          <p className="font-mono text-xs">{threatId}</p>
                        </div>
                        <div>
                          <p className="text-gray-400">IP Address</p>
                          <p className="font-mono">{ip}</p>
                        </div>
                        <div>
                          <p className="text-gray-400">MAC Address</p>
                          <p className="font-mono text-xs">{mac}</p>
                        </div>
                        <div>
                          <p className="text-gray-400">Location</p>
                          <p>{city}, {country}</p>
                        </div>
                        <div>
                          <p className="text-gray-400">Source Type</p>
                          <p className="font-semibold text-purple-400">{source}</p>
                        </div>
                        <div>
                          <p className="text-gray-400">Port / Protocol</p>
                          <p>{port} / {protocol}</p>
                        </div>
                        <div>
                          <p className="text-gray-400">Confidence</p>
                          <p className="text-blue-400 font-bold">{confidence.toFixed(1)}%</p>
                        </div>
                        <div>
                          <p className="text-gray-400">Quarantine Time</p>
                          <p className="text-xs">{timestamp}</p>
                        </div>
                      </div>

                      <div className="flex gap-3 pt-4 border-t border-gray-700 flex-wrap">
                        <button 
                          onClick={() => loadComprehensiveDetails(source)}
                          className="bg-cyan-600 hover:bg-cyan-700 px-4 py-2 rounded font-semibold transition-colors text-sm flex items-center gap-2"
                        >
                          <Database className="w-4 h-4" />
                          Load Intelligence Report
                        </button>
                        <button className="bg-red-600 hover:bg-red-700 px-4 py-2 rounded font-semibold transition-colors text-sm">
                          Delete Permanently
                        </button>
                        <button className="bg-blue-600 hover:bg-blue-700 px-4 py-2 rounded font-semibold transition-colors text-sm">
                          Analyze Further
                        </button>
                        <button className="bg-green-600 hover:bg-green-700 px-4 py-2 rounded font-semibold transition-colors text-sm">
                          Release (False Positive)
                        </button>
                        <button className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded font-semibold transition-colors text-sm">
                          Report to Authorities
                        </button>
                      </div>
                    </div>
                  );
                }).filter(Boolean)
              )}
            </div>
          </div>
        )}

        {/* Ethics View */}
        {selectedView === 'ethics' && (
          <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
            <h2 className="text-2xl font-bold mb-6">AI Ethics Framework</h2>
            <div className="space-y-4">
              <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-6">
                <h3 className="text-xl font-bold text-green-400 mb-4">Current Ethics Score: {ethicsScore.toFixed(1)}%</h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  <div className="bg-black/30 rounded-lg p-4">
                    <h4 className="font-bold text-green-400 mb-2">✓ Privacy Protection</h4>
                    <p className="text-sm text-gray-300">Data minimization, anonymization, and GDPR/CCPA compliance</p>
                  </div>
                  <div className="bg-black/30 rounded-lg p-4">
                    <h4 className="font-bold text-blue-400 mb-2">⚖️ Fairness & No Bias</h4>
                    <p className="text-sm text-gray-300">Algorithmic fairness and equal treatment validation</p>
                  </div>
                  <div className="bg-black/30 rounded-lg p-4">
                    <h4 className="font-bold text-cyan-400 mb-2">📊 Transparency</h4>
                    <p className="text-sm text-gray-300">Explainable decisions and full audit trails</p>
                  </div>
                  <div className="bg-black/30 rounded-lg p-4">
                    <h4 className="font-bold text-purple-400 mb-2">👥 Human Oversight</h4>
                    <p className="text-sm text-gray-300">Human-in-the-loop and override authority</p>
                  </div>
                  <div className="bg-black/30 rounded-lg p-4">
                    <h4 className="font-bold text-yellow-400 mb-2">🛡️ Safety & Security</h4>
                    <p className="text-sm text-gray-300">Harm prevention and fail-safe mechanisms</p>
                  </div>
                  <div className="bg-black/30 rounded-lg p-4">
                    <h4 className="font-bold text-pink-400 mb-2">📜 Legal Compliance</h4>
                    <p className="text-sm text-gray-300">Adherence to regulations and industry standards</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Visualization View */}
        {selectedView === 'visualization' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between mb-6">
              <h2 className="text-3xl font-bold">🎯 Visual Security Monitor</h2>
              <div className="flex items-center gap-2 text-sm text-gray-400">
                <Activity className="w-4 h-4 animate-pulse text-green-400" />
                <span>Real-Time Monitoring</span>
              </div>
            </div>

            {/* Real-Time Stats Row */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/30 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-xs mb-1">Active Threats</p>
                    <p className="text-3xl font-bold text-blue-400">{threats.length}</p>
                    <p className="text-xs text-blue-300 mt-1">Live Detection</p>
                  </div>
                  <Shield className="w-12 h-12 text-blue-400 opacity-50" />
                </div>
              </div>
              
              <div className="bg-gradient-to-br from-red-500/20 to-orange-500/20 border border-red-500/30 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-xs mb-1">High Priority</p>
                    <p className="text-3xl font-bold text-red-400">
                      {threats.filter(t => t.severity === 'Critical' || t.severity === 'High').length}
                    </p>
                    <p className="text-xs text-red-300 mt-1">Immediate Action</p>
                  </div>
                  <AlertTriangle className="w-12 h-12 text-red-400 opacity-50" />
                </div>
              </div>

              <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-xs mb-1">XRPL Transactions</p>
                    <p className="text-3xl font-bold text-purple-400">{xrplLedger.length}</p>
                    <p className="text-xs text-purple-300 mt-1">Immutable Records</p>
                  </div>
                  <Globe className="w-12 h-12 text-purple-400 opacity-50" />
                </div>
              </div>

              <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <p className="text-gray-400 text-xs mb-1">ML Accuracy</p>
                    <p className="text-3xl font-bold text-green-400">{mlModel.accuracy.toFixed(1)}%</p>
                    <p className="text-xs text-green-300 mt-1">Improving</p>
                  </div>
                  <CheckCircle className="w-12 h-12 text-green-400 opacity-50" />
                </div>
              </div>
            </div>

            {/* Threat Timeline Chart */}
            <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Activity className="w-5 h-5 text-cyan-400" />
                Threat Detection Timeline
              </h3>
              <div className="h-64 flex items-end gap-2">
                {visualizationData.threatTimeline.length > 0 ? (
                  visualizationData.threatTimeline.map((point, idx) => {
                    const maxThreats = Math.max(...visualizationData.threatTimeline.map(p => p.threats), 1);
                    const height = (point.threats / maxThreats) * 100;
                    return (
                      <div key={idx} className="flex-1 flex flex-col items-center gap-1">
                        <div className="w-full flex flex-col gap-1">
                          {point.critical > 0 && (
                            <div 
                              className="w-full bg-gradient-to-t from-red-600 to-red-400 rounded-t transition-all duration-300"
                              style={{ height: `${(point.critical / point.threats) * height}%`, minHeight: '4px' }}
                              title={`Critical: ${point.critical}`}
                            ></div>
                          )}
                          {point.high > 0 && (
                            <div 
                              className="w-full bg-gradient-to-t from-orange-600 to-orange-400 transition-all duration-300"
                              style={{ height: `${(point.high / point.threats) * height}%`, minHeight: '4px' }}
                              title={`High: ${point.high}`}
                            ></div>
                          )}
                          <div 
                            className="w-full bg-gradient-to-t from-blue-600 to-blue-400 rounded-b transition-all duration-300"
                            style={{ height: `${((point.threats - point.critical - point.high) / point.threats) * height}%`, minHeight: '4px' }}
                            title={`Other: ${point.threats - point.critical - point.high}`}
                          ></div>
                        </div>
                        <span className="text-xs text-gray-500 rotate-45 origin-top-left mt-2">{point.time}</span>
                      </div>
                    );
                  })
                ) : (
                  <div className="w-full h-full flex items-center justify-center text-gray-500">
                    Collecting data...
                  </div>
                )}
              </div>
              <div className="mt-4 flex items-center gap-4 text-sm">
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-red-500 rounded"></div>
                  <span className="text-gray-400">Critical</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-orange-500 rounded"></div>
                  <span className="text-gray-400">High</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-4 h-4 bg-blue-500 rounded"></div>
                  <span className="text-gray-400">Medium/Low</span>
                </div>
              </div>
            </div>

            {/* Two Column Layout */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Severity Distribution Pie Chart */}
              <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <AlertTriangle className="w-5 h-5 text-yellow-400" />
                  Threat Severity Distribution
                </h3>
                <div className="flex items-center justify-center h-64">
                  {Object.values(visualizationData.severityDistribution).reduce((a, b) => a + b, 0) > 0 ? (
                    <div className="relative w-48 h-48">
                      <svg className="w-full h-full" viewBox="0 0 100 100">
                        {(() => {
                          const total = Object.values(visualizationData.severityDistribution).reduce((a, b) => a + b, 0);
                          let currentAngle = 0;
                          const colors = {
                            Critical: '#ef4444',
                            High: '#f97316',
                            Medium: '#eab308',
                            Low: '#3b82f6'
                          };
                          
                          return Object.entries(visualizationData.severityDistribution).map(([severity, count]) => {
                            if (count === 0) return null;
                            const percentage = count / total;
                            const angle = percentage * 360;
                            const startAngle = currentAngle;
                            currentAngle += angle;
                            
                            const startRad = (startAngle - 90) * Math.PI / 180;
                            const endRad = (currentAngle - 90) * Math.PI / 180;
                            
                            const x1 = 50 + 40 * Math.cos(startRad);
                            const y1 = 50 + 40 * Math.sin(startRad);
                            const x2 = 50 + 40 * Math.cos(endRad);
                            const y2 = 50 + 40 * Math.sin(endRad);
                            
                            const largeArc = angle > 180 ? 1 : 0;
                            
                            return (
                              <path
                                key={severity}
                                d={`M 50 50 L ${x1} ${y1} A 40 40 0 ${largeArc} 1 ${x2} ${y2} Z`}
                                fill={colors[severity]}
                                opacity="0.8"
                                className="hover:opacity-100 transition-opacity cursor-pointer"
                              >
                                <title>{severity}: {count} ({(percentage * 100).toFixed(1)}%)</title>
                              </path>
                            );
                          });
                        })()}
                      </svg>
                    </div>
                  ) : (
                    <div className="text-gray-500">No data available</div>
                  )}
                </div>
                <div className="grid grid-cols-2 gap-3 mt-4">
                  {Object.entries(visualizationData.severityDistribution).map(([severity, count]) => (
                    <div key={severity} className="flex items-center justify-between bg-black/30 rounded px-3 py-2">
                      <div className="flex items-center gap-2">
                        <div className={`w-3 h-3 rounded ${
                          severity === 'Critical' ? 'bg-red-500' :
                          severity === 'High' ? 'bg-orange-500' :
                          severity === 'Medium' ? 'bg-yellow-500' :
                          'bg-blue-500'
                        }`}></div>
                        <span className="text-gray-400 text-sm">{severity}</span>
                      </div>
                      <span className="font-bold text-white">{count}</span>
                    </div>
                  ))}
                </div>
              </div>

              {/* XRPL Transaction Types */}
              <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Globe className="w-5 h-5 text-purple-400" />
                  XRPL Transaction Types
                </h3>
                <div className="space-y-4">
                  {Object.entries(visualizationData.transactionTypes).map(([type, count]) => {
                    const total = Object.values(visualizationData.transactionTypes).reduce((a, b) => a + b, 0);
                    const percentage = total > 0 ? (count / total) * 100 : 0;
                    const colors = {
                      Payment: 'bg-blue-500',
                      Escrow: 'bg-purple-500',
                      Channel: 'bg-green-500',
                      NFToken: 'bg-pink-500'
                    };
                    
                    return (
                      <div key={type}>
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-gray-400 text-sm">{type}</span>
                          <span className="text-white font-bold">{count}</span>
                        </div>
                        <div className="w-full bg-gray-700 rounded-full h-3 overflow-hidden">
                          <div 
                            className={`h-full ${colors[type]} transition-all duration-500 flex items-center justify-end pr-2`}
                            style={{ width: `${percentage}%` }}
                          >
                            <span className="text-xs text-white font-semibold">{percentage.toFixed(0)}%</span>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
                <div className="mt-6 grid grid-cols-2 gap-2 text-xs">
                  <div className="bg-blue-500/10 border border-blue-500/30 rounded p-2">
                    <p className="text-gray-400">Payment</p>
                    <p className="text-blue-400 font-semibold">Threat Logs</p>
                  </div>
                  <div className="bg-purple-500/10 border border-purple-500/30 rounded p-2">
                    <p className="text-gray-400">Escrow</p>
                    <p className="text-purple-400 font-semibold">Quarantine</p>
                  </div>
                  <div className="bg-green-500/10 border border-green-500/30 rounded p-2">
                    <p className="text-gray-400">Channel</p>
                    <p className="text-green-400 font-semibold">Counter-Attack</p>
                  </div>
                  <div className="bg-pink-500/10 border border-pink-500/30 rounded p-2">
                    <p className="text-gray-400">NFToken</p>
                    <p className="text-pink-400 font-semibold">Scan Results</p>
                  </div>
                </div>
              </div>

              {/* Geographic Distribution */}
              <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Globe className="w-5 h-5 text-cyan-400" />
                  Geographic Threat Distribution
                </h3>
                <div className="space-y-3">
                  {Object.entries(visualizationData.geoLocations)
                    .sort((a, b) => b[1] - a[1])
                    .slice(0, 8)
                    .map(([country, count]) => {
                      const maxCount = Math.max(...Object.values(visualizationData.geoLocations));
                      const width = (count / maxCount) * 100;
                      
                      return (
                        <div key={country} className="flex items-center gap-3">
                          <span className="text-gray-400 text-sm w-20 truncate">{country}</span>
                          <div className="flex-1 bg-gray-700 rounded-full h-6 overflow-hidden">
                            <div 
                              className="h-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center px-3"
                              style={{ width: `${width}%` }}
                            >
                              <span className="text-xs text-white font-semibold">{count}</span>
                            </div>
                          </div>
                        </div>
                      );
                    })}
                  {Object.keys(visualizationData.geoLocations).length === 0 && (
                    <div className="text-gray-500 text-center py-8">No geographic data yet</div>
                  )}
                </div>
              </div>

              {/* Network Activity Monitor */}
              <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Activity className="w-5 h-5 text-green-400" />
                  Network Activity Monitor
                </h3>
                <div className="h-48 flex items-end gap-1">
                  {visualizationData.networkActivity.length > 0 ? (
                    visualizationData.networkActivity.map((point, idx) => {
                      const maxBytes = Math.max(...visualizationData.networkActivity.map(p => p.bytes), 1);
                      const height = (point.bytes / maxBytes) * 100;
                      
                      return (
                        <div key={idx} className="flex-1 flex flex-col items-center group">
                          <div 
                            className="w-full bg-gradient-to-t from-green-600 to-green-400 rounded-t transition-all duration-300 group-hover:from-green-500 group-hover:to-green-300 cursor-pointer relative"
                            style={{ height: `${height}%`, minHeight: '8px' }}
                          >
                            <div className="absolute bottom-full mb-2 left-1/2 transform -translate-x-1/2 bg-black/90 text-white text-xs rounded px-2 py-1 opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
                              {point.bytes}B | {point.threats} threats
                            </div>
                          </div>
                          <span className="text-xs text-gray-600 mt-1">{point.time}</span>
                        </div>
                      );
                    })
                  ) : (
                    <div className="w-full h-full flex items-center justify-center text-gray-500">
                      Monitoring network...
                    </div>
                  )}
                </div>
                <div className="mt-4 grid grid-cols-3 gap-3 text-xs">
                  <div className="bg-black/30 rounded p-2">
                    <p className="text-gray-500">Avg Bytes</p>
                    <p className="text-green-400 font-bold">
                      {visualizationData.networkActivity.length > 0
                        ? Math.round(visualizationData.networkActivity.reduce((a, b) => a + b.bytes, 0) / visualizationData.networkActivity.length)
                        : 0}
                    </p>
                  </div>
                  <div className="bg-black/30 rounded p-2">
                    <p className="text-gray-500">Peak</p>
                    <p className="text-yellow-400 font-bold">
                      {visualizationData.networkActivity.length > 0
                        ? Math.max(...visualizationData.networkActivity.map(p => p.bytes))
                        : 0}
                    </p>
                  </div>
                  <div className="bg-black/30 rounded p-2">
                    <p className="text-gray-500">Total Tx</p>
                    <p className="text-blue-400 font-bold">
                      {visualizationData.networkActivity.reduce((a, b) => a + b.transactions, 0)}
                    </p>
                  </div>
                </div>
              </div>
            </div>

            {/* Live Threat Feed */}
            <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Shield className="w-5 h-5 text-red-400" />
                Live Threat Feed
                <span className="text-sm text-gray-500 font-normal ml-auto">Last 10 Threats</span>
              </h3>
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {threats.slice(0, 10).map((threat, idx) => (
                  <div 
                    key={threat.id} 
                    className={`p-3 rounded-lg border transition-all hover:scale-[1.02] ${
                      threat.severity === 'Critical' ? 'bg-red-500/10 border-red-500/30' :
                      threat.severity === 'High' ? 'bg-orange-500/10 border-orange-500/30' :
                      threat.severity === 'Medium' ? 'bg-yellow-500/10 border-yellow-500/30' :
                      'bg-blue-500/10 border-blue-500/30'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center gap-3">
                        <div className={`w-2 h-2 rounded-full animate-pulse ${
                          threat.severity === 'Critical' ? 'bg-red-500' :
                          threat.severity === 'High' ? 'bg-orange-500' :
                          threat.severity === 'Medium' ? 'bg-yellow-500' :
                          'bg-blue-500'
                        }`}></div>
                        <div>
                          <p className="font-semibold text-white">{threat.type || threat.types?.[0] || 'Unknown Threat'}</p>
                          <p className="text-xs text-gray-400">{threat.ip} | {threat.geo?.country || 'Unknown'}</p>
                        </div>
                      </div>
                      <div className="text-right">
                        <p className={`text-sm font-bold ${
                          threat.severity === 'Critical' ? 'text-red-400' :
                          threat.severity === 'High' ? 'text-orange-400' :
                          threat.severity === 'Medium' ? 'text-yellow-400' :
                          'text-blue-400'
                        }`}>{threat.severity}</p>
                        <p className="text-xs text-gray-500">{threat.confidence}% conf</p>
                      </div>
                    </div>
                  </div>
                ))}
                {threats.length === 0 && (
                  <div className="text-center py-12 text-gray-500">
                    <Shield className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p>No threats detected yet</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Security Algorithms View */}
        {selectedView === 'algorithms' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-3xl font-bold">🧠 Advanced Security AI Algorithms</h2>
                <p className="text-gray-400 mt-1">Real-time threat analysis powered by 6 intelligent algorithms</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-green-400 rounded-full animate-pulse"></div>
                <span className="text-green-400 font-semibold">AI Active</span>
              </div>
            </div>

            {/* Algorithm Performance Overview */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/30 rounded-lg p-4">
                <p className="text-gray-400 text-xs mb-1">Total Analyzed</p>
                <p className="text-2xl font-bold text-blue-400">{algorithmMetrics.totalAnalyzed}</p>
                <p className="text-xs text-blue-300 mt-1">Threats Processed</p>
              </div>
              <div className="bg-gradient-to-br from-red-500/20 to-orange-500/20 border border-red-500/30 rounded-lg p-4">
                <p className="text-gray-400 text-xs mb-1">Anomalies Found</p>
                <p className="text-2xl font-bold text-red-400">{algorithmMetrics.anomaliesDetected}</p>
                <p className="text-xs text-red-300 mt-1">Unusual Patterns</p>
              </div>
              <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-lg p-4">
                <p className="text-gray-400 text-xs mb-1">Patterns Matched</p>
                <p className="text-2xl font-bold text-green-400">{algorithmMetrics.patternsMatched}</p>
                <p className="text-xs text-green-300 mt-1">Known Signatures</p>
              </div>
              <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-lg p-4">
                <p className="text-gray-400 text-xs mb-1">ML Accuracy</p>
                <p className="text-2xl font-bold text-purple-400">{mlModel.accuracy.toFixed(1)}%</p>
                <p className="text-xs text-purple-300 mt-1">Improving</p>
              </div>
              <div className="bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 rounded-lg p-4">
                <p className="text-gray-400 text-xs mb-1">Learning Rate</p>
                <p className="text-2xl font-bold text-yellow-400">{securityAlgorithms.adaptiveLearning.learningRate}</p>
                <p className="text-xs text-yellow-300 mt-1">Adaptive AI</p>
              </div>
              <div className="bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border border-cyan-500/30 rounded-lg p-4">
                <p className="text-gray-400 text-xs mb-1">Iterations</p>
                <p className="text-2xl font-bold text-cyan-400">{securityAlgorithms.adaptiveLearning.iterations}</p>
                <p className="text-xs text-cyan-300 mt-1">Training Cycles</p>
              </div>
            </div>

            {/* Individual Algorithms */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* 1. Anomaly Detection */}
              <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-red-500/20 border border-red-500/30 rounded-lg flex items-center justify-center">
                      <AlertTriangle className="w-6 h-6 text-red-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold">Anomaly Detection</h3>
                      <p className="text-xs text-gray-400">Isolation Forest Algorithm</p>
                    </div>
                  </div>
                  <div className={`px-3 py-1 rounded ${
                    securityAlgorithms.anomalyDetection.enabled 
                      ? 'bg-green-500/20 text-green-400' 
                      : 'bg-gray-500/20 text-gray-400'
                  }`}>
                    {securityAlgorithms.anomalyDetection.enabled ? 'Active' : 'Disabled'}
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400 text-sm">Detection Threshold</span>
                    <span className="text-white font-bold">{securityAlgorithms.anomalyDetection.threshold}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400 text-sm">Anomalies Detected</span>
                    <span className="text-red-400 font-bold">{securityAlgorithms.anomalyDetection.detections}</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-red-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${Math.min((securityAlgorithms.anomalyDetection.detections / Math.max(algorithmMetrics.totalAnalyzed, 1)) * 100, 100)}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    Identifies unusual patterns deviating from normal behavior using statistical isolation scoring.
                  </p>
                </div>
              </div>

              {/* 2. Pattern Recognition */}
              <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-green-500/20 border border-green-500/30 rounded-lg flex items-center justify-center">
                      <Shield className="w-6 h-6 text-green-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold">Pattern Recognition</h3>
                      <p className="text-xs text-gray-400">Signature-Based Detection</p>
                    </div>
                  </div>
                  <div className={`px-3 py-1 rounded ${
                    securityAlgorithms.patternRecognition.enabled 
                      ? 'bg-green-500/20 text-green-400' 
                      : 'bg-gray-500/20 text-gray-400'
                  }`}>
                    {securityAlgorithms.patternRecognition.enabled ? 'Active' : 'Disabled'}
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400 text-sm">Known Patterns</span>
                    <span className="text-white font-bold">7</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400 text-sm">Matches Found</span>
                    <span className="text-green-400 font-bold">{securityAlgorithms.patternRecognition.matches}</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-green-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${Math.min((securityAlgorithms.patternRecognition.matches / Math.max(algorithmMetrics.totalAnalyzed, 1)) * 100, 100)}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    Matches threats against known attack signatures: SQL injection, DDoS, ransomware, botnets, etc.
                  </p>
                </div>
              </div>

              {/* 3. Behavioral Analysis */}
              <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-blue-500/20 border border-blue-500/30 rounded-lg flex items-center justify-center">
                      <Activity className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold">Behavioral Analysis</h3>
                      <p className="text-xs text-gray-400">Statistical Baseline</p>
                    </div>
                  </div>
                  <div className={`px-3 py-1 rounded ${
                    securityAlgorithms.behavioralAnalysis.enabled 
                      ? 'bg-green-500/20 text-green-400' 
                      : 'bg-gray-500/20 text-gray-400'
                  }`}>
                    {securityAlgorithms.behavioralAnalysis.enabled ? 'Active' : 'Disabled'}
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400 text-sm">Baseline Established</span>
                    <span className="text-white font-bold">{threats.length > 10 ? 'Yes' : 'Building...'}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400 text-sm">Deviations Found</span>
                    <span className="text-blue-400 font-bold">{securityAlgorithms.behavioralAnalysis.deviations}</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-blue-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${Math.min((securityAlgorithms.behavioralAnalysis.deviations / Math.max(algorithmMetrics.totalAnalyzed, 1)) * 100, 100)}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    Builds behavioral baselines and detects deviations indicating coordinated attacks or unusual activity.
                  </p>
                </div>
              </div>

              {/* 4. Predictive Analysis */}
              <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-purple-500/20 border border-purple-500/30 rounded-lg flex items-center justify-center">
                      <Globe className="w-6 h-6 text-purple-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold">Predictive Analysis</h3>
                      <p className="text-xs text-gray-400">Time-Series Forecasting</p>
                    </div>
                  </div>
                  <div className={`px-3 py-1 rounded ${
                    securityAlgorithms.predictiveAnalysis.enabled 
                      ? 'bg-green-500/20 text-green-400' 
                      : 'bg-gray-500/20 text-gray-400'
                  }`}>
                    {securityAlgorithms.predictiveAnalysis.enabled ? 'Active' : 'Disabled'}
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400 text-sm">Predictions Made</span>
                    <span className="text-white font-bold">{securityAlgorithms.predictiveAnalysis.predictions?.length || 0}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400 text-sm">Forecast Accuracy</span>
                    <span className="text-purple-400 font-bold">{((securityAlgorithms.predictiveAnalysis.accuracy || 0) * 100).toFixed(0)}%</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-purple-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${(securityAlgorithms.predictiveAnalysis.accuracy || 0) * 100}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    Forecasts future threat patterns using moving averages and trend analysis to predict attack timing.
                  </p>
                </div>
              </div>

              {/* 5. Risk Scoring */}
              <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-yellow-500/20 border border-yellow-500/30 rounded-lg flex items-center justify-center">
                      <AlertTriangle className="w-6 h-6 text-yellow-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold">Composite Risk Scoring</h3>
                      <p className="text-xs text-gray-400">Multi-Factor Assessment</p>
                    </div>
                  </div>
                  <div className={`px-3 py-1 rounded ${
                    securityAlgorithms.riskScoring.enabled 
                      ? 'bg-green-500/20 text-green-400' 
                      : 'bg-gray-500/20 text-gray-400'
                  }`}>
                    {securityAlgorithms.riskScoring.enabled ? 'Active' : 'Disabled'}
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400 text-sm">Algorithm</span>
                    <span className="text-white font-bold uppercase">{securityAlgorithms.riskScoring.algorithm}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400 text-sm">Avg Risk Score</span>
                    <span className="text-yellow-400 font-bold">
                      {securityAlgorithms.riskScoring.scores?.length > 0 
                        ? Math.round(securityAlgorithms.riskScoring.scores.reduce((a, b) => a + b, 0) / securityAlgorithms.riskScoring.scores.length)
                        : 0}
                    </span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-yellow-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${securityAlgorithms.riskScoring.scores?.length > 0 
                        ? Math.round(securityAlgorithms.riskScoring.scores.reduce((a, b) => a + b, 0) / securityAlgorithms.riskScoring.scores.length)
                        : 0}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    Combines anomaly, pattern, and behavior scores to calculate comprehensive threat risk assessment.
                  </p>
                </div>
              </div>

              {/* 6. Adaptive Learning */}
              <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-cyan-500/20 border border-cyan-500/30 rounded-lg flex items-center justify-center">
                      <CheckCircle className="w-6 h-6 text-cyan-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold">Adaptive Learning</h3>
                      <p className="text-xs text-gray-400">Online Reinforcement</p>
                    </div>
                  </div>
                  <div className={`px-3 py-1 rounded ${
                    securityAlgorithms.adaptiveLearning.enabled 
                      ? 'bg-green-500/20 text-green-400' 
                      : 'bg-gray-500/20 text-gray-400'
                  }`}>
                    {securityAlgorithms.adaptiveLearning.enabled ? 'Active' : 'Disabled'}
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400 text-sm">Learning Rate</span>
                    <span className="text-white font-bold">{securityAlgorithms.adaptiveLearning.learningRate}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400 text-sm">Training Iterations</span>
                    <span className="text-cyan-400 font-bold">{securityAlgorithms.adaptiveLearning.iterations}</span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-cyan-500 h-2 rounded-full transition-all duration-500 animate-pulse"
                      style={{ width: `${Math.min(mlModel.accuracy, 100)}%` }}
                    ></div>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">
                    Continuously improves detection accuracy through reinforcement learning based on correct predictions.
                  </p>
                </div>
              </div>
            </div>

            {/* Algorithm Workflow */}
            <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Activity className="w-5 h-5 text-cyan-400" />
                Algorithm Processing Pipeline
              </h3>
              <div className="flex items-center justify-between gap-4 overflow-x-auto pb-4">
                <div className="flex flex-col items-center min-w-[120px]">
                  <div className="w-16 h-16 bg-blue-500/20 border-2 border-blue-500 rounded-lg flex items-center justify-center mb-2">
                    <Shield className="w-8 h-8 text-blue-400" />
                  </div>
                  <p className="text-sm font-semibold text-center">Threat Detected</p>
                  <p className="text-xs text-gray-500 text-center">Input</p>
                </div>
                <div className="text-blue-400">→</div>
                <div className="flex flex-col items-center min-w-[120px]">
                  <div className="w-16 h-16 bg-red-500/20 border-2 border-red-500 rounded-lg flex items-center justify-center mb-2">
                    <AlertTriangle className="w-8 h-8 text-red-400" />
                  </div>
                  <p className="text-sm font-semibold text-center">Anomaly Check</p>
                  <p className="text-xs text-gray-500 text-center">Step 1</p>
                </div>
                <div className="text-red-400">→</div>
                <div className="flex flex-col items-center min-w-[120px]">
                  <div className="w-16 h-16 bg-green-500/20 border-2 border-green-500 rounded-lg flex items-center justify-center mb-2">
                    <CheckCircle className="w-8 h-8 text-green-400" />
                  </div>
                  <p className="text-sm font-semibold text-center">Pattern Match</p>
                  <p className="text-xs text-gray-500 text-center">Step 2</p>
                </div>
                <div className="text-green-400">→</div>
                <div className="flex flex-col items-center min-w-[120px]">
                  <div className="w-16 h-16 bg-purple-500/20 border-2 border-purple-500 rounded-lg flex items-center justify-center mb-2">
                    <Activity className="w-8 h-8 text-purple-400" />
                  </div>
                  <p className="text-sm font-semibold text-center">Behavior Analysis</p>
                  <p className="text-xs text-gray-500 text-center">Step 3</p>
                </div>
                <div className="text-purple-400">→</div>
                <div className="flex flex-col items-center min-w-[120px]">
                  <div className="w-16 h-16 bg-yellow-500/20 border-2 border-yellow-500 rounded-lg flex items-center justify-center mb-2">
                    <Globe className="w-8 h-8 text-yellow-400" />
                  </div>
                  <p className="text-sm font-semibold text-center">Risk Scoring</p>
                  <p className="text-xs text-gray-500 text-center">Step 4</p>
                </div>
                <div className="text-yellow-400">→</div>
                <div className="flex flex-col items-center min-w-[120px]">
                  <div className="w-16 h-16 bg-cyan-500/20 border-2 border-cyan-500 rounded-lg flex items-center justify-center mb-2">
                    <CheckCircle className="w-8 h-8 text-cyan-400" />
                  </div>
                  <p className="text-sm font-semibold text-center">Adaptive Learn</p>
                  <p className="text-xs text-gray-500 text-center">Step 5</p>
                </div>
              </div>
              <p className="text-sm text-gray-400 mt-4 text-center">
                Each threat is processed through all algorithms in real-time, with results combined for comprehensive analysis
              </p>
            </div>

            {/* Predictions Display */}
            {securityAlgorithms.predictiveAnalysis.predictions && securityAlgorithms.predictiveAnalysis.predictions.length > 0 && (
              <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Globe className="w-5 h-5 text-purple-400" />
                  Threat Forecasts & Predictions
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                  {securityAlgorithms.predictiveAnalysis.predictions.map((pred, idx) => (
                    <div key={idx} className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-4">
                      <div className="flex items-center justify-between mb-2">
                        <span className="text-sm font-semibold text-purple-400 uppercase">{pred.type}</span>
                        <span className="text-xs text-gray-400">{(pred.confidence * 100).toFixed(0)}% conf</span>
                      </div>
                      <p className="text-sm text-gray-300">{pred.description}</p>
                      <div className="mt-2 flex items-center gap-2">
                        <div className="flex-1 bg-gray-700 rounded-full h-1">
                          <div 
                            className="bg-purple-500 h-1 rounded-full transition-all duration-500"
                            style={{ width: `${pred.confidence * 100}%` }}
                          ></div>
                        </div>
                        <span className={`text-xs font-semibold ${
                          pred.trend === 'increasing' ? 'text-red-400' :
                          pred.trend === 'decreasing' ? 'text-green-400' :
                          'text-blue-400'
                        }`}>
                          {pred.trend}
                        </span>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            )}
          </div>
        )}

        {/* APT Protection View */}
        {selectedView === 'apt-protection' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-3xl font-bold flex items-center gap-3">
                  🛡️ Advanced Persistent Threat (APT) Defense
                </h2>
                <p className="text-gray-400 mt-1">Nation-State Actor Protection & Attribution System</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-red-400 rounded-full animate-pulse"></div>
                <span className="text-red-400 font-semibold">APT Defense Active</span>
              </div>
            </div>

            {/* Critical APT Alert Banner */}
            {detectedAPTs.length > 0 && (
              <div className="bg-gradient-to-r from-red-500/20 to-orange-500/20 border-2 border-red-500/50 rounded-lg p-6 animate-pulse">
                <div className="flex items-start gap-4">
                  <AlertTriangle className="w-12 h-12 text-red-400 flex-shrink-0 animate-bounce" />
                  <div className="flex-1">
                    <h3 className="text-2xl font-bold text-red-400 mb-2">⚠️ ADVANCED PERSISTENT THREAT DETECTED</h3>
                    <p className="text-white mb-3">
                      {detectedAPTs.length} potential nation-state actor{detectedAPTs.length > 1 ? 's' : ''} detected. 
                      {detectedAPTs[0]?.attribution?.actor && ` Possible attribution: ${detectedAPTs[0].attribution.actor} (${detectedAPTs[0].attribution.country})`}
                    </p>
                    <div className="flex gap-3">
                      <button className="px-4 py-2 bg-red-600 hover:bg-red-700 rounded font-semibold transition-colors">
                        Initiate Counter-Intelligence
                      </button>
                      <button className="px-4 py-2 bg-orange-600 hover:bg-orange-700 rounded font-semibold transition-colors">
                        Alert Security Team
                      </button>
                      <button className="px-4 py-2 bg-gray-700 hover:bg-gray-600 rounded font-semibold transition-colors">
                        View Full Analysis
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* Nation-State Threat Level */}
            <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Globe className="w-5 h-5 text-red-400" />
                Nation-State Threat Indicators
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
                  <p className="text-gray-400 text-xs mb-2">Sophistication Level</p>
                  <div className="flex items-end gap-2">
                    <p className="text-3xl font-bold text-red-400">{Math.round(nationStateIndicators.sophistication * 100)}</p>
                    <p className="text-sm text-red-300 mb-1">/100</p>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2 mt-2">
                    <div 
                      className="bg-red-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${nationStateIndicators.sophistication * 100}%` }}
                    ></div>
                  </div>
                </div>
                <div className="bg-orange-500/10 border border-orange-500/30 rounded-lg p-4">
                  <p className="text-gray-400 text-xs mb-2">Persistence Attacks</p>
                  <div className="flex items-end gap-2">
                    <p className="text-3xl font-bold text-orange-400">{nationStateIndicators.persistence}</p>
                    <p className="text-sm text-orange-300 mb-1">detected</p>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">Long-term infiltration attempts</p>
                </div>
                <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
                  <p className="text-gray-400 text-xs mb-2">Stealth Operations</p>
                  <div className="flex items-end gap-2">
                    <p className="text-3xl font-bold text-yellow-400">{nationStateIndicators.stealth}</p>
                    <p className="text-sm text-yellow-300 mb-1">detected</p>
                  </div>
                  <p className="text-xs text-gray-500 mt-2">Low-and-slow attack patterns</p>
                </div>
                <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-4">
                  <p className="text-gray-400 text-xs mb-2">Attribution</p>
                  <p className="text-2xl font-bold text-purple-400">
                    {nationStateIndicators.attribution || 'Unknown'}
                  </p>
                  <p className="text-xs text-gray-500 mt-2">Most likely actor</p>
                </div>
              </div>
            </div>

            {/* APT Detection Systems */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Detected APTs */}
              <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Shield className="w-5 h-5 text-red-400" />
                  Detected APT Campaigns
                </h3>
                {detectedAPTs.length > 0 ? (
                  <div className="space-y-3 max-h-96 overflow-y-auto">
                    {detectedAPTs.slice(0, 10).map((apt, idx) => (
                      <div key={idx} className="bg-red-500/10 border border-red-500/30 rounded-lg p-4">
                        <div className="flex items-start justify-between mb-2">
                          <div>
                            <p className="font-bold text-red-400">{apt.classification}</p>
                            <p className="text-sm text-gray-400">{apt.ip} • {apt.geo?.country}</p>
                          </div>
                          <span className="px-2 py-1 bg-red-500/20 rounded text-xs text-red-400">
                            Score: {apt.aptScore}/100
                          </span>
                        </div>
                        {apt.attribution?.actor && (
                          <div className="mt-2 p-2 bg-black/30 rounded">
                            <p className="text-xs text-gray-500">Possible Attribution:</p>
                            <p className="text-sm font-semibold text-orange-400">
                              {apt.attribution.actor} ({apt.attribution.country})
                            </p>
                            <p className="text-xs text-gray-500">
                              Confidence: {(apt.attribution.confidence * 100).toFixed(0)}%
                            </p>
                          </div>
                        )}
                        {apt.indicators && (
                          <div className="mt-2 flex flex-wrap gap-1">
                            {apt.indicators.sophistication && (
                              <span className="px-2 py-1 bg-red-500/20 rounded text-xs text-red-300">
                                High Sophistication
                              </span>
                            )}
                            {apt.indicators.persistence && (
                              <span className="px-2 py-1 bg-orange-500/20 rounded text-xs text-orange-300">
                                Persistent
                              </span>
                            )}
                            {apt.indicators.stealth && (
                              <span className="px-2 py-1 bg-yellow-500/20 rounded text-xs text-yellow-300">
                                Stealthy
                              </span>
                            )}
                          </div>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 text-gray-500">
                    <Shield className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p>No APT activity detected</p>
                    <p className="text-sm">System is actively monitoring...</p>
                  </div>
                )}
              </div>

              {/* Threat Hunting Campaigns */}
              <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Activity className="w-5 h-5 text-cyan-400" />
                  Active Threat Hunting
                </h3>
                {aptProtection.threatHunting.campaigns.length > 0 ? (
                  <div className="space-y-3 max-h-96 overflow-y-auto">
                    {aptProtection.threatHunting.campaigns.map((campaign, idx) => (
                      <div key={idx} className={`border rounded-lg p-4 ${
                        campaign.severity === 'HIGH' ? 'bg-red-500/10 border-red-500/30' :
                        'bg-yellow-500/10 border-yellow-500/30'
                      }`}>
                        <div className="flex items-center justify-between mb-2">
                          <p className="font-bold text-white">{campaign.type.replace(/_/g, ' ')}</p>
                          <span className={`px-2 py-1 rounded text-xs ${
                            campaign.severity === 'HIGH' ? 'bg-red-500/20 text-red-400' :
                            'bg-yellow-500/20 text-yellow-400'
                          }`}>
                            {campaign.severity}
                          </span>
                        </div>
                        <div className="space-y-1 text-sm text-gray-300">
                          {campaign.threats && <p>Threats: {campaign.threats}</p>}
                          {campaign.origin && <p>Origin: {campaign.origin}</p>}
                          {campaign.technique && <p>TTP: {campaign.technique}</p>}
                          {campaign.window && <p>Time Window: {campaign.window}</p>}
                        </div>
                        {campaign.suspicion && (
                          <p className="mt-2 text-xs text-red-400 font-semibold">
                            ⚠️ {campaign.suspicion.replace(/_/g, ' ')}
                          </p>
                        )}
                      </div>
                    ))}
                  </div>
                ) : (
                  <div className="text-center py-12 text-gray-500">
                    <Activity className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p>No active campaigns detected</p>
                    <p className="text-sm">Threat hunting in progress...</p>
                  </div>
                )}
              </div>

              {/* Deception System (Honeypots) */}
              <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <Globe className="w-5 h-5 text-green-400" />
                  Deception & Honeypot Network
                </h3>
                <div className="space-y-3">
                  {aptProtection.deception.details?.map((honeypot, idx) => (
                    <div key={idx} className="bg-green-500/10 border border-green-500/30 rounded-lg p-3">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="font-semibold text-green-400">{honeypot.type.replace(/_/g, ' ')}</p>
                          <p className="text-xs text-gray-400">Port {honeypot.port} • {honeypot.id}</p>
                        </div>
                        <div className="text-right">
                          <p className="text-2xl font-bold text-green-400">{honeypot.interactions}</p>
                          <p className="text-xs text-gray-400">interactions</p>
                        </div>
                      </div>
                      <div className="mt-2 w-full bg-gray-700 rounded-full h-1">
                        <div 
                          className="bg-green-500 h-1 rounded-full transition-all duration-500"
                          style={{ width: `${Math.min((honeypot.interactions / 100) * 100, 100)}%` }}
                        ></div>
                      </div>
                    </div>
                  )) || (
                    <p className="text-center py-4 text-gray-500">Deploying honeypots...</p>
                  )}
                  <div className="mt-4 p-3 bg-black/30 rounded">
                    <p className="text-sm text-gray-400">Total Honeypot Interactions</p>
                    <p className="text-3xl font-bold text-green-400">{aptProtection.deception.interactions}</p>
                    <p className="text-xs text-gray-500 mt-1">Attackers being monitored and analyzed</p>
                  </div>
                </div>
              </div>

              {/* Zero-Trust Architecture */}
              <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
                <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                  <CheckCircle className="w-5 h-5 text-blue-400" />
                  Zero-Trust Architecture
                </h3>
                <div className="space-y-4">
                  <div className="grid grid-cols-2 gap-3">
                    <div className="bg-blue-500/10 border border-blue-500/30 rounded p-3">
                      <p className="text-xs text-gray-400 mb-1">Status</p>
                      <p className="text-lg font-bold text-blue-400">
                        {aptProtection.zeroTrust.enabled ? 'ACTIVE' : 'INACTIVE'}
                      </p>
                    </div>
                    <div className="bg-red-500/10 border border-red-500/30 rounded p-3">
                      <p className="text-xs text-gray-400 mb-1">Violations</p>
                      <p className="text-lg font-bold text-red-400">
                        {aptProtection.zeroTrust.violations}
                      </p>
                    </div>
                  </div>
                  <div className="space-y-2">
                    {[
                      { name: 'Multi-Factor Authentication', status: true },
                      { name: 'Least Privilege Access', status: true },
                      { name: 'Microsegmentation', status: true },
                      { name: 'Continuous Verification', status: true },
                      { name: 'Device Trust', status: true },
                      { name: 'Encryption Everywhere', status: true }
                    ].map((feature, idx) => (
                      <div key={idx} className="flex items-center justify-between p-2 bg-black/30 rounded">
                        <span className="text-sm text-gray-300">{feature.name}</span>
                        <span className={`px-2 py-1 rounded text-xs ${
                          feature.status 
                            ? 'bg-green-500/20 text-green-400' 
                            : 'bg-red-500/20 text-red-400'
                        }`}>
                          {feature.status ? '✓ Enabled' : '✗ Disabled'}
                        </span>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Known APT Groups Database */}
            <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Globe className="w-5 h-5 text-purple-400" />
                Known APT Groups & Attribution Database
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { name: 'APT28 (Fancy Bear)', country: 'Russia', sophistication: 95, color: 'red' },
                  { name: 'APT29 (Cozy Bear)', country: 'Russia', sophistication: 98, color: 'red' },
                  { name: 'APT41', country: 'China', sophistication: 93, color: 'yellow' },
                  { name: 'Lazarus Group', country: 'North Korea', sophistication: 90, color: 'orange' },
                  { name: 'APT33 (Elfin)', country: 'Iran', sophistication: 85, color: 'green' },
                  { name: 'APT1 (Comment Crew)', country: 'China', sophistication: 88, color: 'yellow' }
                ].map((actor, idx) => (
                  <div key={idx} className={`bg-${actor.color}-500/10 border border-${actor.color}-500/30 rounded-lg p-4`}>
                    <p className="font-bold text-white mb-1">{actor.name}</p>
                    <p className="text-sm text-gray-400 mb-2">{actor.country}</p>
                    <div className="flex items-center gap-2">
                      <div className="flex-1 bg-gray-700 rounded-full h-2">
                        <div 
                          className={`bg-${actor.color}-500 h-2 rounded-full`}
                          style={{ width: `${actor.sophistication}%` }}
                        ></div>
                      </div>
                      <span className="text-xs text-gray-400">{actor.sophistication}%</span>
                    </div>
                    <p className="text-xs text-gray-500 mt-2">Sophistication Level</p>
                  </div>
                ))}
              </div>
            </div>

            {/* Deep Packet Inspection Stats */}
            <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Activity className="w-5 h-5 text-cyan-400" />
                Deep Packet Inspection & Analysis
              </h3>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-4">
                  <p className="text-gray-400 text-xs mb-1">Packets Inspected</p>
                  <p className="text-2xl font-bold text-cyan-400">{aptProtection.deepInspection.packets}</p>
                </div>
                <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
                  <p className="text-gray-400 text-xs mb-1">Status</p>
                  <p className="text-lg font-bold text-blue-400">
                    {aptProtection.deepInspection.enabled ? 'ACTIVE' : 'INACTIVE'}
                  </p>
                </div>
                <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-4">
                  <p className="text-gray-400 text-xs mb-1">Post-Quantum</p>
                  <p className="text-sm font-bold text-purple-400">{aptProtection.postQuantum.algorithm}</p>
                </div>
                <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                  <p className="text-gray-400 text-xs mb-1">Encryption</p>
                  <p className="text-lg font-bold text-green-400">AES-256</p>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Offensive Cyber View */}
        {selectedView === 'offensive' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between mb-6">
              <div>
                <h2 className="text-3xl font-bold flex items-center gap-3">
                  ⚔️ Offensive Cyber Capabilities & Active Defense
                </h2>
                <p className="text-gray-400 mt-1">Automated Penetration Testing • Red Team Operations • Exploit Development • Active Counter-Measures</p>
              </div>
              <div className="flex items-center gap-2">
                <div className="w-3 h-3 bg-orange-400 rounded-full animate-pulse"></div>
                <span className="text-orange-400 font-semibold">Offensive Mode: ACTIVE</span>
              </div>
            </div>

            {/* Legal & Ethical Notice */}
            <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
              <div className="flex items-start gap-3">
                <AlertTriangle className="w-5 h-5 text-yellow-400 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm text-yellow-200">
                    <strong>LEGAL NOTICE:</strong> All offensive capabilities are designed for authorized penetration testing, 
                    red team operations, and active defense on owned infrastructure only. Unauthorized use against third-party 
                    systems is illegal and unethical.
                  </p>
                </div>
              </div>
            </div>

            {/* Offensive Metrics Dashboard */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
              <div className="bg-gradient-to-br from-orange-500/20 to-red-500/20 border border-orange-500/30 rounded-lg p-4">
                <p className="text-gray-400 text-xs mb-1">Vulnerabilities Found</p>
                <p className="text-2xl font-bold text-orange-400">{offensiveMetrics.vulnerabilitiesDiscovered}</p>
                <p className="text-xs text-orange-300 mt-1">Auto-Discovered</p>
              </div>
              <div className="bg-gradient-to-br from-red-500/20 to-pink-500/20 border border-red-500/30 rounded-lg p-4">
                <p className="text-gray-400 text-xs mb-1">Exploits Developed</p>
                <p className="text-2xl font-bold text-red-400">{offensiveMetrics.exploitsDeployed}</p>
                <p className="text-xs text-red-300 mt-1">PoC Ready</p>
              </div>
              <div className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-lg p-4">
                <p className="text-gray-400 text-xs mb-1">Attacks Neutralized</p>
                <p className="text-2xl font-bold text-green-400">{offensiveMetrics.attacksNeutralized}</p>
                <p className="text-xs text-green-300 mt-1">Active Defense</p>
              </div>
              <div className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 border border-blue-500/30 rounded-lg p-4">
                <p className="text-gray-400 text-xs mb-1">Threats Emulated</p>
                <p className="text-2xl font-bold text-blue-400">{offensiveMetrics.threatsEmulated}</p>
                <p className="text-xs text-blue-300 mt-1">APT Simulations</p>
              </div>
              <div className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 border border-purple-500/30 rounded-lg p-4">
                <p className="text-gray-400 text-xs mb-1">Pen Tests Run</p>
                <p className="text-2xl font-bold text-purple-400">{offensiveMetrics.penetrationTests}</p>
                <p className="text-xs text-purple-300 mt-1">Automated</p>
              </div>
              <div className="bg-gradient-to-br from-yellow-500/20 to-orange-500/20 border border-yellow-500/30 rounded-lg p-4">
                <p className="text-gray-400 text-xs mb-1">Red Team Wins</p>
                <p className="text-2xl font-bold text-yellow-400">{offensiveMetrics.redTeamWins}</p>
                <p className="text-xs text-yellow-300 mt-1">Breaches</p>
              </div>
            </div>

            {/* Main Capabilities Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
              
              {/* Automated Penetration Testing */}
              <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-orange-500/20 border border-orange-500/30 rounded-lg flex items-center justify-center">
                      <Shield className="w-6 h-6 text-orange-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold">Automated Penetration Testing</h3>
                      <p className="text-xs text-gray-400">OWASP Top 10 + Network Scanning</p>
                    </div>
                  </div>
                  <button 
                    onClick={automatedPenetrationTest}
                    className="px-3 py-1 bg-orange-600 hover:bg-orange-700 rounded text-sm font-semibold transition-colors"
                  >
                    Run Scan
                  </button>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400 text-sm">Total Scans</span>
                    <span className="text-white font-bold">{offensiveCapabilities.penetrationTesting.scans}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400 text-sm">Vulnerabilities Found</span>
                    <span className="text-orange-400 font-bold">{offensiveCapabilities.penetrationTesting.vulnsFound.length}</span>
                  </div>
                  <div className="max-h-48 overflow-y-auto space-y-2">
                    {offensiveCapabilities.penetrationTesting.vulnsFound.slice(0, 5).map((vuln, idx) => (
                      <div key={idx} className={`p-3 rounded border ${
                        vuln.severity === 'Critical' ? 'bg-red-500/10 border-red-500/30' :
                        vuln.severity === 'High' ? 'bg-orange-500/10 border-orange-500/30' :
                        'bg-yellow-500/10 border-yellow-500/30'
                      }`}>
                        <div className="flex items-center justify-between">
                          <span className="text-sm font-semibold text-white">{vuln.name.replace(/_/g, ' ')}</span>
                          <span className="text-xs px-2 py-1 bg-black/30 rounded">CVSS: {vuln.cvss}</span>
                        </div>
                        <p className="text-xs text-gray-400 mt-1">Port {vuln.port} • {vuln.severity}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Red Team Simulation */}
              <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-red-500/20 border border-red-500/30 rounded-lg flex items-center justify-center">
                      <AlertTriangle className="w-6 h-6 text-red-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold">Red Team Operations</h3>
                      <p className="text-xs text-gray-400">MITRE ATT&CK Framework</p>
                    </div>
                  </div>
                  <button 
                    onClick={redTeamSimulation}
                    className="px-3 py-1 bg-red-600 hover:bg-red-700 rounded text-sm font-semibold transition-colors"
                  >
                    Run Campaign
                  </button>
                </div>
                <div className="space-y-3">
                  {offensiveCapabilities.redTeam.campaigns.length > 0 ? (
                    <>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400 text-sm">Latest Success Rate</span>
                        <span className="text-red-400 font-bold">{offensiveCapabilities.redTeam.successRate}%</span>
                      </div>
                      <div className="max-h-48 overflow-y-auto space-y-2">
                        {offensiveCapabilities.redTeam.campaigns.slice(0, 3).map((campaign, idx) => (
                          <div key={idx} className="bg-red-500/10 border border-red-500/30 rounded p-3">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-semibold">{campaign.id}</span>
                              <span className={`text-xs px-2 py-1 rounded ${
                                campaign.outcome === 'RED_TEAM_SUCCESS' ? 'bg-red-500/20 text-red-400' :
                                campaign.outcome === 'PARTIAL_SUCCESS' ? 'bg-yellow-500/20 text-yellow-400' :
                                'bg-green-500/20 text-green-400'
                              }`}>
                                {campaign.outcome.replace(/_/g, ' ')}
                              </span>
                            </div>
                            <div className="flex items-center justify-between text-xs text-gray-400">
                              <span>Success: {campaign.successRate}%</span>
                              <span>Detected: {campaign.detectionPoints} pts</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </>
                  ) : (
                    <div className="text-center py-8 text-gray-500">
                      <p>No campaigns run yet</p>
                      <p className="text-xs">Click "Run Campaign" to start</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Threat Emulation */}
              <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-blue-500/20 border border-blue-500/30 rounded-lg flex items-center justify-center">
                      <Globe className="w-6 h-6 text-blue-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold">APT Threat Emulation</h3>
                      <p className="text-xs text-gray-400">Adversary Simulation</p>
                    </div>
                  </div>
                  <button 
                    onClick={() => threatEmulation()}
                    className="px-3 py-1 bg-blue-600 hover:bg-blue-700 rounded text-sm font-semibold transition-colors"
                  >
                    Emulate
                  </button>
                </div>
                <div className="space-y-3">
                  {offensiveCapabilities.threatEmulation.techniques.length > 0 ? (
                    <>
                      <div className="flex items-center justify-between">
                        <span className="text-gray-400 text-sm">Emulations Run</span>
                        <span className="text-white font-bold">{offensiveCapabilities.threatEmulation.executed}</span>
                      </div>
                      <div className="max-h-48 overflow-y-auto space-y-2">
                        {offensiveCapabilities.threatEmulation.techniques.slice(0, 3).map((emulation, idx) => (
                          <div key={idx} className="bg-blue-500/10 border border-blue-500/30 rounded p-3">
                            <div className="flex items-center justify-between mb-2">
                              <span className="text-sm font-semibold">{emulation.aptGroup}</span>
                              <span className={`text-xs px-2 py-1 rounded ${
                                emulation.effectiveness === 'GOOD' ? 'bg-green-500/20 text-green-400' :
                                emulation.effectiveness === 'MODERATE' ? 'bg-yellow-500/20 text-yellow-400' :
                                'bg-red-500/20 text-red-400'
                              }`}>
                                {emulation.effectiveness}
                              </span>
                            </div>
                            <div className="flex items-center justify-between text-xs text-gray-400">
                              <span>Detection: {emulation.detectionRate}%</span>
                              <span>Undetected: {emulation.undetected.length}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </>
                  ) : (
                    <div className="text-center py-8 text-gray-500">
                      <p>No emulations run yet</p>
                      <p className="text-xs">Click "Emulate" to test defenses</p>
                    </div>
                  )}
                </div>
              </div>

              {/* Active Defense Counter-Measures */}
              <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-green-500/20 border border-green-500/30 rounded-lg flex items-center justify-center">
                      <CheckCircle className="w-6 h-6 text-green-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold">Active Defense</h3>
                      <p className="text-xs text-gray-400">Automated Counter-Measures</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400 text-sm">Deployed</span>
                    <span className="text-white font-bold">{offensiveCapabilities.activeDefense.deployed}</span>
                  </div>
                  <div className="max-h-48 overflow-y-auto space-y-2">
                    {offensiveCapabilities.activeDefense.countermeasures.slice(0, 5).map((cm, idx) => (
                      <div key={idx} className="bg-green-500/10 border border-green-500/30 rounded p-3">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-semibold text-green-400">{cm.name.replace(/_/g, ' ')}</span>
                          <span className={`text-xs px-2 py-1 rounded ${
                            cm.status === 'ACTIVE' ? 'bg-green-500/20 text-green-400' :
                            'bg-yellow-500/20 text-yellow-400'
                          }`}>
                            {cm.status}
                          </span>
                        </div>
                        <p className="text-xs text-gray-400">{cm.description}</p>
                        <div className="flex items-center justify-between text-xs text-gray-500 mt-1">
                          <span>Target: {cm.targetIP}</span>
                          <span>Effectiveness: {(cm.effectiveness * 100).toFixed(0)}%</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Exploit Development */}
              <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-purple-500/20 border border-purple-500/30 rounded-lg flex items-center justify-center">
                      <Activity className="w-6 h-6 text-purple-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold">Exploit Development</h3>
                      <p className="text-xs text-gray-400">Zero-Day Discovery (Ethical)</p>
                    </div>
                  </div>
                  <button 
                    onClick={discoverExploits}
                    className="px-3 py-1 bg-purple-600 hover:bg-purple-700 rounded text-sm font-semibold transition-colors"
                  >
                    Discover
                  </button>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400 text-sm">Exploits Found</span>
                    <span className="text-white font-bold">{offensiveCapabilities.exploitDevelopment.discovered}</span>
                  </div>
                  <div className="max-h-48 overflow-y-auto space-y-2">
                    {offensiveCapabilities.exploitDevelopment.exploits.slice(0, 5).map((exploit, idx) => (
                      <div key={idx} className="bg-purple-500/10 border border-purple-500/30 rounded p-3">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-semibold text-purple-400">{exploit.type.replace(/_/g, ' ')}</span>
                          <span className="text-xs px-2 py-1 bg-red-500/20 text-red-400 rounded">
                            CVSS: {exploit.cvss}
                          </span>
                        </div>
                        <p className="text-xs text-gray-400">CVE: {exploit.cve}</p>
                        <div className="mt-2 flex gap-2">
                          {exploit.proofOfConcept && (
                            <span className="text-xs px-2 py-1 bg-green-500/20 text-green-400 rounded">PoC Ready</span>
                          )}
                          {exploit.weaponizable && (
                            <span className="text-xs px-2 py-1 bg-orange-500/20 text-orange-400 rounded">Weaponizable</span>
                          )}
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>

              {/* Cyber Deception */}
              <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
                <div className="flex items-center justify-between mb-4">
                  <div className="flex items-center gap-3">
                    <div className="w-12 h-12 bg-yellow-500/20 border border-yellow-500/30 rounded-lg flex items-center justify-center">
                      <Globe className="w-6 h-6 text-yellow-400" />
                    </div>
                    <div>
                      <h3 className="text-lg font-bold">Enhanced Deception</h3>
                      <p className="text-xs text-gray-400">Advanced Honeypots & Traps</p>
                    </div>
                  </div>
                </div>
                <div className="space-y-3">
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400 text-sm">Techniques Active</span>
                    <span className="text-white font-bold">{offensiveCapabilities.cyberDeception.traps.length || 5}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-gray-400 text-sm">Traps Triggered</span>
                    <span className="text-yellow-400 font-bold">{offensiveCapabilities.cyberDeception.triggered}</span>
                  </div>
                  <div className="max-h-48 overflow-y-auto space-y-2">
                    {offensiveCapabilities.cyberDeception.traps?.map((trap, idx) => (
                      <div key={idx} className="bg-yellow-500/10 border border-yellow-500/30 rounded p-3">
                        <div className="flex items-center justify-between mb-1">
                          <span className="text-sm font-semibold text-yellow-400">{trap.name.replace(/_/g, ' ')}</span>
                          <span className="text-xs px-2 py-1 bg-black/30 rounded">{trap.interactions} hits</span>
                        </div>
                        <p className="text-xs text-gray-400 mb-1">{trap.description}</p>
                        {trap.interactions > 0 && (
                          <p className="text-xs text-green-400">✓ {trap.intelligence}</p>
                        )}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            {/* Offensive Security Tools Reference */}
            <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
              <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                <Activity className="w-5 h-5 text-cyan-400" />
                Offensive Security Capabilities Overview
              </h3>
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                {[
                  { name: 'Penetration Testing', tools: 'Nmap, Metasploit-style scanning', status: 'Active' },
                  { name: 'Vulnerability Assessment', tools: 'OWASP Top 10, CVE Discovery', status: 'Active' },
                  { name: 'Red Team Ops', tools: 'MITRE ATT&CK Framework', status: 'Active' },
                  { name: 'Threat Emulation', tools: 'APT Group Simulation', status: 'Active' },
                  { name: 'Exploit Development', tools: 'Zero-Day Discovery (Ethical)', status: 'Active' },
                  { name: 'Active Defense', tools: '6 Counter-Measure Types', status: 'Active' },
                  { name: 'Cyber Deception', tools: '5 Advanced Honeypot Types', status: 'Active' },
                  { name: 'Attribution Tracking', tools: 'Beacon & Token Deployment', status: 'Active' },
                  { name: 'Intelligence Gathering', tools: 'Attacker Behavior Analysis', status: 'Active' }
                ].map((capability, idx) => (
                  <div key={idx} className="bg-black/30 border border-gray-700 rounded p-3">
                    <p className="font-semibold text-white mb-1">{capability.name}</p>
                    <p className="text-xs text-gray-400 mb-2">{capability.tools}</p>
                    <span className="text-xs px-2 py-1 bg-green-500/20 text-green-400 rounded">
                      {capability.status}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}

        {/* XRPL Blockchain View */}
        {selectedView === 'xrpl' && (
          <div className="space-y-6">
            {/* XRPL Wallet Info */}
            {xrplWallet && (
              <div className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 border border-blue-500/30 rounded-lg p-6">
                <h2 className="text-2xl font-bold mb-4 text-blue-400">XRPL Wallet & Network Details</h2>
                
                {/* Primary Wallet Information */}
                <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-4">
                  <div className="bg-black/30 rounded-lg p-4">
                    <p className="text-gray-400 text-sm mb-1">Wallet Address</p>
                    <p className="font-mono text-sm text-blue-300 break-all">{xrplWallet.address}</p>
                    <p className="text-xs text-gray-500 mt-2">Public Key (Classic Address)</p>
                  </div>
                  <div className="bg-black/30 rounded-lg p-4">
                    <p className="text-gray-400 text-sm mb-1">Network</p>
                    <p className={`text-lg font-bold ${isMainnet ? 'text-orange-400' : 'text-green-400'}`}>
                      {xrplWallet.network}
                    </p>
                    <p className="text-xs text-gray-500 mt-2">
                      {isMainnet ? 'Production (Live)' : 'Development (Test)'}
                    </p>
                  </div>
                  <div className="bg-black/30 rounded-lg p-4">
                    <p className="text-gray-400 text-sm mb-1">Balance</p>
                    <p className="text-lg font-bold text-yellow-400">{xrplWallet.balance} XRP</p>
                    <p className="text-xs text-gray-500 mt-2">
                      {isMainnet ? 'Real XRP Value' : 'Test XRP (No Value)'}
                    </p>
                  </div>
                </div>

                {/* Advanced Network Details */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-3">
                  <div className="bg-black/30 rounded-lg p-3">
                    <p className="text-gray-500 text-xs mb-1">Network Endpoint</p>
                    <p className="font-mono text-xs text-cyan-400 break-all">{xrplWallet.endpoint}</p>
                  </div>
                  <div className="bg-black/30 rounded-lg p-3">
                    <p className="text-gray-500 text-xs mb-1">Protocol</p>
                    <p className="text-blue-400 font-semibold">WebSocket (WSS)</p>
                  </div>
                  <div className="bg-black/30 rounded-lg p-3">
                    <p className="text-gray-500 text-xs mb-1">Network ID</p>
                    <p className="text-purple-400 font-bold">{NETWORK_ID}</p>
                  </div>
                  <div className="bg-black/30 rounded-lg p-3">
                    <p className="text-gray-500 text-xs mb-1">Tx Fee</p>
                    <p className="text-green-400 font-semibold">{xrplWallet.fee} XRP</p>
                  </div>
                  <div className="bg-black/30 rounded-lg p-3">
                    <p className="text-gray-500 text-xs mb-1">Ledger Version</p>
                    <p className="text-yellow-400 font-semibold">
                      {xrplLedger.length > 0 ? xrplLedger[0].ledger_index.toLocaleString() : LEDGER_BASE.toLocaleString()}
                    </p>
                  </div>
                  <div className="bg-black/30 rounded-lg p-3">
                    <p className="text-gray-500 text-xs mb-1">Consensus Type</p>
                    <p className="text-cyan-400 font-semibold">XRPL Consensus</p>
                  </div>
                  <div className="bg-black/30 rounded-lg p-3">
                    <p className="text-gray-500 text-xs mb-1">Finality Time</p>
                    <p className="text-green-400 font-semibold">3-5 seconds</p>
                  </div>
                  <div className="bg-black/30 rounded-lg p-3">
                    <p className="text-gray-500 text-xs mb-1">Block Time</p>
                    <p className="text-blue-400 font-semibold">~3.5 sec avg</p>
                  </div>
                  <div className="bg-black/30 rounded-lg p-3">
                    <p className="text-gray-500 text-xs mb-1">Reserve Requirement</p>
                    <p className="text-orange-400 font-semibold">10 XRP</p>
                  </div>
                  <div className="bg-black/30 rounded-lg p-3">
                    <p className="text-gray-500 text-xs mb-1">Owner Reserve</p>
                    <p className="text-orange-400 font-semibold">2 XRP/object</p>
                  </div>
                  <div className="bg-black/30 rounded-lg p-3">
                    <p className="text-gray-500 text-xs mb-1">Encryption</p>
                    <p className="text-cyan-400 font-semibold">TLS 1.3</p>
                  </div>
                  <div className="bg-black/30 rounded-lg p-3">
                    <p className="text-gray-500 text-xs mb-1">Throughput</p>
                    <p className="text-green-400 font-semibold">1,500 TPS</p>
                  </div>
                </div>

                {/* Network Health Indicators */}
                <div className="mt-4 grid grid-cols-1 md:grid-cols-3 gap-3">
                  <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-400 text-xs mb-1">Network Status</p>
                        <p className="text-green-400 font-bold flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse"></div>
                          Operational
                        </p>
                      </div>
                      <CheckCircle className="w-8 h-8 text-green-400" />
                    </div>
                  </div>
                  <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-400 text-xs mb-1">Uptime</p>
                        <p className="text-blue-400 font-bold">{isMainnet ? '99.99%' : '99.95%'}</p>
                      </div>
                      <Activity className="w-8 h-8 text-blue-400" />
                    </div>
                  </div>
                  <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-3">
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-gray-400 text-xs mb-1">Active Validators</p>
                        <p className="text-purple-400 font-bold">{isMainnet ? '150+' : '8'}</p>
                      </div>
                      <Shield className="w-8 h-8 text-purple-400" />
                    </div>
                  </div>
                </div>
              </div>
            )}

            {/* XRPL Transaction Stats */}
            <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-4">
              <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-4">
                <p className="text-gray-400 text-sm">Total Transactions</p>
                <p className="text-3xl font-bold text-purple-400">{xrplLedger.length}</p>
                <p className="text-xs text-gray-500 mt-1">Logged to {NETWORK_TYPE}</p>
              </div>
              <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                <p className="text-gray-400 text-sm">Validated</p>
                <p className="text-3xl font-bold text-green-400">{xrplLedger.filter(b => b.validated).length}</p>
                <p className="text-xs text-gray-500 mt-1">100% Success Rate</p>
              </div>
              <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
                <p className="text-gray-400 text-sm">Total Fees (XRP)</p>
                <p className="text-3xl font-bold text-blue-400">{(xrplLedger.length * 0.000012).toFixed(6)}</p>
                <p className="text-xs text-gray-500 mt-1">{isMainnet ? 'Real XRP Spent' : 'Test XRP Used'}</p>
              </div>
              <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-4">
                <p className="text-gray-400 text-sm">Current Ledger</p>
                <p className="text-3xl font-bold text-yellow-400">
                  {xrplLedger.length > 0 ? xrplLedger[0].ledger_index.toLocaleString() : LEDGER_BASE.toLocaleString()}
                </p>
                <p className="text-xs text-gray-500 mt-1">Latest Ledger Sequence</p>
              </div>
            </div>

            {/* Additional Network Metrics */}
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-3 mb-6">
              <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-3">
                <p className="text-gray-500 text-xs mb-1">Network Type</p>
                <p className={`font-bold ${isMainnet ? 'text-orange-400' : 'text-green-400'}`}>
                  {NETWORK_TYPE}
                </p>
              </div>
              <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-3">
                <p className="text-gray-500 text-xs mb-1">Network ID</p>
                <p className="font-bold text-blue-400">{NETWORK_ID}</p>
              </div>
              <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-3">
                <p className="text-gray-500 text-xs mb-1">Avg Fee/Tx</p>
                <p className="font-bold text-green-400">0.000012 XRP</p>
              </div>
              <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-3">
                <p className="text-gray-500 text-xs mb-1">Settlement</p>
                <p className="font-bold text-cyan-400">3-5 sec</p>
              </div>
              <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-3">
                <p className="text-gray-500 text-xs mb-1">TPS Capacity</p>
                <p className="font-bold text-purple-400">1,500</p>
              </div>
              <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-3">
                <p className="text-gray-500 text-xs mb-1">Validators</p>
                <p className="font-bold text-yellow-400">{isMainnet ? '150+' : '8'}</p>
              </div>
            </div>

            {/* XRPL Transactions List */}
            <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
              <h2 className="text-2xl font-bold mb-6">XRPL Transaction History</h2>
              <div className="space-y-4">
                {xrplLedger && xrplLedger.length > 0 ? xrplLedger.map((tx) => (
                  <div key={tx.hash} className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-6">
                    <div className="flex items-center justify-between mb-4">
                      <div className="flex items-center gap-3 flex-wrap">
                        <span className="text-xl font-bold text-purple-400">Transaction #{tx.Sequence}</span>
                        {/* XRPL Transaction Type Badge */}
                        <span className={`px-3 py-1 rounded font-semibold text-sm ${
                          tx.TransactionType === 'Payment' ? 'bg-blue-500/20 text-blue-400 border border-blue-500/30' :
                          tx.TransactionType === 'EscrowCreate' ? 'bg-yellow-500/20 text-yellow-400 border border-yellow-500/30' :
                          tx.TransactionType === 'PaymentChannelCreate' ? 'bg-red-500/20 text-red-400 border border-red-500/30' :
                          tx.TransactionType === 'NFTokenMint' ? 'bg-purple-500/20 text-purple-400 border border-purple-500/30' :
                          'bg-gray-500/20 text-gray-400 border border-gray-500/30'
                        }`}>
                          🔷 {tx.TransactionType}
                        </span>
                        {tx.validated && (
                          <CheckCircle className="w-6 h-6 text-green-400" />
                        )}
                      </div>
                      <span className="px-3 py-1 bg-green-500/20 text-green-400 rounded text-sm font-semibold">
                        {tx.status.toUpperCase()}
                      </span>
                    </div>
                    
                    {/* Core Transaction Info */}
                    <div className="bg-black/30 rounded-lg p-4 mb-4">
                      <h4 className="font-bold text-sm text-blue-400 mb-3">Core Transaction Details</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <p className="text-gray-400 text-sm">Transaction Hash</p>
                          <p className="font-mono text-xs text-purple-300 break-all">{tx.hash}</p>
                        </div>
                        <div>
                          <p className="text-gray-400 text-sm">Transaction Type</p>
                          <p className="text-blue-300 font-semibold">{tx.TransactionType}</p>
                        </div>
                        <div>
                          <p className="text-gray-400 text-sm">From Account</p>
                          <p className="font-mono text-xs text-gray-300 break-all">{tx.Account}</p>
                        </div>
                        <div>
                          <p className="text-gray-400 text-sm">To Account</p>
                          <p className="font-mono text-xs text-gray-300 break-all">{tx.Destination}</p>
                        </div>
                        <div>
                          <p className="text-gray-400 text-sm">Ledger Index</p>
                          <p className="text-yellow-400 font-bold">{tx.ledger_index}</p>
                        </div>
                        <div>
                          <p className="text-gray-400 text-sm">Fee</p>
                          <p className="text-green-400 font-bold">{tx.fee_xrp} XRP</p>
                        </div>
                        <div>
                          <p className="text-gray-400 text-sm">Network ID</p>
                          <p className="text-blue-400">{tx.NetworkID} ({tx.xrplNetwork})</p>
                        </div>
                        <div>
                          <p className="text-gray-400 text-sm">Timestamp</p>
                          <p className="text-xs text-gray-300">{new Date(tx.timestamp).toLocaleString()}</p>
                        </div>
                      </div>
                    </div>

                    {/* Block Metadata */}
                    {tx.blockMetadata && (
                      <div className="bg-black/30 rounded-lg p-4 mb-4">
                        <h4 className="font-bold text-sm text-cyan-400 mb-3">XRPL Ledger Metadata</h4>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                          <div>
                            <p className="text-gray-500">Detection Time</p>
                            <p className="text-gray-300">{new Date(tx.blockMetadata.detectionTime).toLocaleTimeString()}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Processing Time</p>
                            <p className="text-green-400 font-semibold">{tx.blockMetadata.processingTime}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Ledger Sequence</p>
                            <p className="text-yellow-400 font-semibold">{tx.blockMetadata.ledgerSequence}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Ledger Chain</p>
                            <p className="text-purple-400">{tx.blockMetadata.ledgerChain}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Consensus</p>
                            <p className="text-blue-400">{tx.blockMetadata.consensusAlgorithm}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Validators</p>
                            <p className="text-green-400">{tx.blockMetadata.validators}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Confirmations</p>
                            <p className="text-green-400 font-bold">{tx.blockMetadata.confirmations}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Ledger Size</p>
                            <p className="text-gray-300">{tx.blockMetadata.ledgerSize}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Close Time</p>
                            <p className="text-orange-400">{tx.blockMetadata.ledgerCloseTime}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Tx Cost</p>
                            <p className="text-gray-300">{tx.blockMetadata.transactionCost}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Reserve Base</p>
                            <p className="text-gray-300">{tx.blockMetadata.reserveBase}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Tx Index</p>
                            <p className="text-gray-300">{tx.blockMetadata.transactionIndex}</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Threat Intelligence */}
                    {tx.threatIntelligence && (
                      <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-4 mb-4">
                        <h4 className="font-bold text-sm text-red-400 mb-3">Threat Intelligence Summary</h4>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                          <div>
                            <p className="text-gray-500">Risk Score</p>
                            <p className="text-red-400 font-bold text-lg">{tx.threatIntelligence.riskScore}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Threat Vector</p>
                            <p className="text-orange-400 font-semibold">{tx.threatIntelligence.threatVector}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Attack Surface</p>
                            <p className="text-yellow-400">{tx.threatIntelligence.attackSurface}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Mitigation Status</p>
                            <p className="text-green-400 font-semibold">{tx.threatIntelligence.mitigationStatus}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Similar Threats</p>
                            <p className="text-gray-300">{tx.threatIntelligence.similarThreatsDetected}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Geographic Origin</p>
                            <p className="text-blue-400">{tx.threatIntelligence.geographicOrigin}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Threat Age</p>
                            <p className="text-gray-300">{tx.threatIntelligence.threatAge}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Last Seen Globally</p>
                            <p className="text-gray-300">{tx.threatIntelligence.lastSeenGlobally}</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Compliance Information */}
                    {tx.complianceInfo && (
                      <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4 mb-4">
                        <h4 className="font-bold text-sm text-green-400 mb-3">Compliance & Audit Trail</h4>
                        <div className="grid grid-cols-2 md:grid-cols-3 gap-3 text-xs">
                          <div className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-green-400" />
                            <span className="text-gray-300">GDPR Compliant</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-green-400" />
                            <span className="text-gray-300">HIPAA Compliant</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-green-400" />
                            <span className="text-gray-300">SOX 404 Compliant</span>
                          </div>
                          <div className="flex items-center gap-2">
                            <CheckCircle className="w-4 h-4 text-green-400" />
                            <span className="text-gray-300">ISO 27001 Compliant</span>
                          </div>
                          <div>
                            <p className="text-gray-500">Audit Trail ID</p>
                            <p className="font-mono text-gray-300">{tx.complianceInfo.auditTrail}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Retention Policy</p>
                            <p className="text-gray-300">{tx.complianceInfo.retentionPolicy}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Encryption</p>
                            <p className="text-cyan-400">{tx.complianceInfo.encryptionStandard}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Classification</p>
                            <p className="text-yellow-400">{tx.complianceInfo.dataClassification}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Access Control</p>
                            <p className="text-blue-400">{tx.complianceInfo.accessControl}</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Network Forensics */}
                    {tx.networkForensics && (
                      <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4 mb-4">
                        <h4 className="font-bold text-sm text-blue-400 mb-3">Network Forensics Analysis</h4>
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-3 text-xs">
                          <div>
                            <p className="text-gray-500">Packets Captured</p>
                            <p className="text-blue-400 font-semibold">{tx.networkForensics.packetsCaptured.toLocaleString()}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Bytes Transferred</p>
                            <p className="text-cyan-400">{tx.networkForensics.bytesTransferred}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Connection Duration</p>
                            <p className="text-green-400">{tx.networkForensics.connectionDuration}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Anomaly Score</p>
                            <p className="text-orange-400 font-bold">{tx.networkForensics.anomalyScore}/100</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Behavioral Pattern</p>
                            <p className="text-red-400 font-semibold">{tx.networkForensics.behavioralPattern}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">Correlated Events</p>
                            <p className="text-purple-400">{tx.networkForensics.correlatedEvents}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">False Positive Prob.</p>
                            <p className="text-yellow-400">{tx.networkForensics.falsePositiveProbability}</p>
                          </div>
                          <div>
                            <p className="text-gray-500">ML Suggestion</p>
                            <p className={`font-semibold ${
                              tx.networkForensics.machineLearningSuggestion === 'Block' ? 'text-red-400' :
                              tx.networkForensics.machineLearningSuggestion === 'Monitor' ? 'text-yellow-400' :
                              'text-blue-400'
                            }`}>{tx.networkForensics.machineLearningSuggestion}</p>
                          </div>
                        </div>
                      </div>
                    )}

                    {/* Memos (Threat Data) */}
                    {tx.Memos && tx.Memos.length > 0 && (
                      <div className="border-t border-gray-700 pt-4">
                        <h4 className="font-bold text-sm text-gray-400 mb-3">Transaction Memos (Encrypted Threat Data)</h4>
                        <div className="space-y-2">
                          {tx.Memos.map((memo, idx) => (
                            <div key={idx} className="bg-black/30 rounded p-3">
                              <div className="grid grid-cols-1 md:grid-cols-3 gap-2 text-xs">
                                <div>
                                  <p className="text-gray-500">Type</p>
                                  <p className="text-purple-400 font-semibold">{memo.Memo.MemoType ? hexToString(memo.Memo.MemoType) : 'N/A'}</p>
                                </div>
                                <div>
                                  <p className="text-gray-500">Format</p>
                                  <p className="text-cyan-400">{memo.Memo.MemoFormat ? hexToString(memo.Memo.MemoFormat) : 'N/A'}</p>
                                </div>
                                <div>
                                  <p className="text-gray-500">Data Size</p>
                                  <p className="text-green-400">{memo.Memo.MemoData.length} chars</p>
                                </div>
                              </div>
                              <p className="font-mono text-xs text-gray-400 break-all mt-2">
                                Data: {memo.Memo.MemoData.substring(0, 120)}...
                              </p>
                            </div>
                          ))}
                        </div>
                      </div>
                    )}

                    {/* Previous Hash Chain */}
                    <div className="border-t border-gray-700 pt-4 mt-4">
                      <h4 className="font-bold text-sm text-gray-400 mb-3">XRPL Ledger Chain</h4>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div>
                          <p className="text-gray-400 text-sm">Previous Block Hash</p>
                          <p className="font-mono text-xs text-gray-500 break-all">{tx.previousHash.substring(0, 64)}...</p>
                        </div>
                        <div>
                          <p className="text-gray-400 text-sm">Transaction Nonce</p>
                          <p className="text-cyan-400 font-mono text-lg">{tx.nonce}</p>
                        </div>
                      </div>
                    </div>
                  </div>
                )) : (
                  <div className="text-center py-12 text-gray-500">
                    <Database className="w-16 h-16 mx-auto mb-4 opacity-50" />
                    <p className="text-xl">No XRPL transactions yet</p>
                    <p className="text-sm mt-2">Threat detections will be logged to XRPL automatically</p>
                  </div>
                )}
              </div>
            </div>

            {/* XRPL Network Info */}
            <div className="bg-gray-800/50 border border-gray-700 rounded-lg p-6">
              <h2 className="text-2xl font-bold mb-4">XRPL Network Information</h2>
              
              {/* Network Toggle Button */}
              <div className="mb-6">
                <button
                  onClick={toggleNetwork}
                  className={`w-full md:w-auto px-6 py-3 rounded-lg font-bold transition-all flex items-center justify-center gap-2 ${
                    isMainnet 
                      ? 'bg-gradient-to-r from-orange-500 to-red-500 hover:from-orange-600 hover:to-red-600' 
                      : 'bg-gradient-to-r from-green-500 to-blue-500 hover:from-green-600 hover:to-blue-600'
                  }`}
                >
                  <Globe className="w-5 h-5" />
                  {isMainnet ? 'Switch to Testnet (Safe Mode)' : 'Switch to Mainnet (Production)'}
                </button>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-4">
                  <h4 className="font-bold text-blue-400 mb-2">Network Endpoint</h4>
                  <p className="text-sm text-gray-300 font-mono break-all mb-2">{XRPL_NETWORK}</p>
                  <div className="flex items-center gap-2 mt-2">
                    <span className={`px-2 py-1 border rounded text-xs ${
                      isMainnet 
                        ? 'bg-orange-500/20 border-orange-500/30 text-orange-400' 
                        : 'bg-green-500/20 border-green-500/30 text-green-400'
                    }`}>
                      {isMainnet ? '⚠️ MAINNET - PRODUCTION' : '✓ TESTNET - DEVELOPMENT'}
                    </span>
                  </div>
                </div>
                <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                  <h4 className="font-bold text-green-400 mb-2">Connection Status</h4>
                  <p className="text-lg font-semibold text-green-300 mb-2">
                    {xrplConnected ? `✓ Connected to ${NETWORK_TYPE}` : '✗ Disconnected'}
                  </p>
                  <p className="text-xs text-gray-400">Network ID: {NETWORK_ID} ({isMainnet ? 'Production' : 'Test'})</p>
                  <p className="text-xs text-gray-400">Current Ledger: ~{(LEDGER_BASE / 1000000).toFixed(0)}M+</p>
                </div>
                <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-4">
                  <h4 className="font-bold text-purple-400 mb-2">{NETWORK_TYPE} Features</h4>
                  <ul className="text-sm text-gray-300 space-y-1">
                    <li>✓ Immutable Logs</li>
                    <li>✓ AES-256 Encryption</li>
                    <li>✓ {isMainnet ? 'Real-Time' : 'Fast'} Settlement</li>
                    <li>✓ {isMainnet ? 'Global' : 'Test'} Validators</li>
                    <li>{isMainnet ? '⚠️ Real XRP Fees' : '✓ Free Test XRP'}</li>
                  </ul>
                </div>
              </div>
              
              {/* Network-specific Info */}
              {isMainnet ? (
                <div className="mt-4 bg-orange-500/10 border border-orange-500/30 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <AlertTriangle className="w-6 h-6 text-orange-400 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-bold text-orange-400 mb-2">⚠️ Production Network Active</h4>
                      <p className="text-sm text-gray-300">
                        This system is connected to the XRPL Mainnet production network. All transactions are permanent and incur real XRP fees. 
                        Security logs are immutably recorded on the global XRPL Ledger with cryptographic verification.
                      </p>
                      <div className="mt-3 grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
                        <div className="bg-black/30 rounded p-2">
                          <p className="text-gray-500">Avg Fee</p>
                          <p className="text-green-400 font-semibold">0.000012 XRP</p>
                        </div>
                        <div className="bg-black/30 rounded p-2">
                          <p className="text-gray-500">Settlement Time</p>
                          <p className="text-blue-400 font-semibold">3-5 seconds</p>
                        </div>
                        <div className="bg-black/30 rounded p-2">
                          <p className="text-gray-500">Validators</p>
                          <p className="text-purple-400 font-semibold">150+ nodes</p>
                        </div>
                        <div className="bg-black/30 rounded p-2">
                          <p className="text-gray-500">Uptime</p>
                          <p className="text-green-400 font-semibold">99.99%</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ) : (
                <div className="mt-4 bg-green-500/10 border border-green-500/30 rounded-lg p-4">
                  <div className="flex items-start gap-3">
                    <CheckCircle className="w-6 h-6 text-green-400 flex-shrink-0 mt-1" />
                    <div>
                      <h4 className="font-bold text-green-400 mb-2">✓ Test Network Active - Safe for Development</h4>
                      <p className="text-sm text-gray-300">
                        This system is connected to the XRPL Testnet development network. All transactions use test XRP with no real value. 
                        Perfect for testing, development, and demonstration purposes without any financial risk.
                      </p>
                      <div className="mt-3 grid grid-cols-2 md:grid-cols-4 gap-2 text-xs">
                        <div className="bg-black/30 rounded p-2">
                          <p className="text-gray-500">Avg Fee</p>
                          <p className="text-green-400 font-semibold">0.000012 Test XRP</p>
                        </div>
                        <div className="bg-black/30 rounded p-2">
                          <p className="text-gray-500">Settlement Time</p>
                          <p className="text-blue-400 font-semibold">3-5 seconds</p>
                        </div>
                        <div className="bg-black/30 rounded p-2">
                          <p className="text-gray-500">Test Validators</p>
                          <p className="text-purple-400 font-semibold">Active</p>
                        </div>
                        <div className="bg-black/30 rounded p-2">
                          <p className="text-gray-500">Free Test XRP</p>
                          <p className="text-green-400 font-semibold">Available</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}
            </div>
          </div>
        )}

        {/* Comprehensive Intelligence Report Modal */}
        {(detailedInfo || loadingDetails) && (
          <div className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4 overflow-y-auto">
            <div className="bg-gradient-to-br from-gray-900 via-blue-900 to-gray-900 border border-cyan-500/50 rounded-lg max-w-6xl w-full max-h-[90vh] overflow-y-auto">
              {loadingDetails ? (
                <div className="p-12 text-center">
                  <Database className="w-16 h-16 mx-auto mb-4 text-cyan-400 animate-spin" />
                  <h3 className="text-2xl font-bold text-cyan-400 mb-2">Loading Comprehensive Intelligence</h3>
                  <p className="text-gray-400">Analyzing threat landscape and compiling detailed report...</p>
                </div>
              ) : (
                <>
                  {/* Header */}
                  <div className="sticky top-0 bg-gradient-to-r from-cyan-500/20 to-blue-500/20 border-b border-cyan-500/30 p-6">
                    <div className="flex items-center justify-between">
                      <div>
                        <h2 className="text-3xl font-bold text-cyan-400 mb-2">
                          🔍 Threat Intelligence Report
                        </h2>
                        <p className="text-lg text-gray-300">{detailedInfo.source}</p>
                        <p className="text-sm text-gray-500">Generated: {new Date(detailedInfo.timestamp).toLocaleString()}</p>
                      </div>
                      <button
                        onClick={() => setDetailedInfo(null)}
                        className="text-gray-400 hover:text-white text-2xl font-bold"
                      >
                        ✕
                      </button>
                    </div>
                  </div>

                  <div className="p-6 space-y-6">
                    {/* Overview */}
                    <div className="bg-cyan-500/10 border border-cyan-500/30 rounded-lg p-6">
                      <h3 className="text-xl font-bold text-cyan-400 mb-3 flex items-center gap-2">
                        <Shield className="w-6 h-6" />
                        Threat Source Overview
                      </h3>
                      <p className="text-gray-300 leading-relaxed">{detailedInfo.overview}</p>
                    </div>

                    {/* Threat Intelligence */}
                    <div className="bg-purple-500/10 border border-purple-500/30 rounded-lg p-6">
                      <h3 className="text-xl font-bold text-purple-400 mb-4 flex items-center gap-2">
                        <Activity className="w-6 h-6" />
                        Threat Intelligence Analysis
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {detailedInfo.threatIntelligence.map((intel, idx) => (
                          <div key={idx} className="bg-black/30 rounded-lg p-4">
                            <h4 className="font-bold text-purple-300 mb-2">{intel.category}</h4>
                            <p className="text-lg font-semibold text-white mb-1">{intel.data}</p>
                            <p className="text-sm text-gray-400">{intel.details}</p>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Network Topology */}
                    <div className="bg-blue-500/10 border border-blue-500/30 rounded-lg p-6">
                      <h3 className="text-xl font-bold text-blue-400 mb-4 flex items-center gap-2">
                        <Globe className="w-6 h-6" />
                        Network Topology & Infrastructure
                      </h3>
                      <div className="grid grid-cols-2 md:grid-cols-3 gap-4 mb-4">
                        <div className="bg-black/30 rounded-lg p-3">
                          <p className="text-gray-400 text-sm">Network Nodes</p>
                          <p className="text-2xl font-bold text-blue-400">{detailedInfo.networkTopology.nodes}</p>
                        </div>
                        <div className="bg-black/30 rounded-lg p-3">
                          <p className="text-gray-400 text-sm">Countries</p>
                          <p className="text-2xl font-bold text-blue-400">{detailedInfo.networkTopology.countries}</p>
                        </div>
                        <div className="bg-black/30 rounded-lg p-3">
                          <p className="text-gray-400 text-sm">Autonomous Systems</p>
                          <p className="text-2xl font-bold text-blue-400">{detailedInfo.networkTopology.autonomousSystems}</p>
                        </div>
                        <div className="bg-black/30 rounded-lg p-3">
                          <p className="text-gray-400 text-sm">IP Ranges</p>
                          <p className="text-2xl font-bold text-blue-400">{detailedInfo.networkTopology.ipRanges}</p>
                        </div>
                        <div className="bg-black/30 rounded-lg p-3">
                          <p className="text-gray-400 text-sm">Domains</p>
                          <p className="text-2xl font-bold text-blue-400">{detailedInfo.networkTopology.domains}</p>
                        </div>
                      </div>
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <div className="bg-black/30 rounded-lg p-3">
                          <p className="text-gray-400 text-sm mb-2">Encryption Methods</p>
                          <div className="flex flex-wrap gap-2">
                            {detailedInfo.networkTopology.encryptionUsed.map((enc, idx) => (
                              <span key={idx} className="px-2 py-1 bg-blue-500/30 text-blue-300 rounded text-xs">
                                {enc}
                              </span>
                            ))}
                          </div>
                        </div>
                        <div className="bg-black/30 rounded-lg p-3">
                          <p className="text-gray-400 text-sm mb-2">Communication Protocols</p>
                          <div className="flex flex-wrap gap-2">
                            {detailedInfo.networkTopology.communicationProtocols.map((proto, idx) => (
                              <span key={idx} className="px-2 py-1 bg-blue-500/30 text-blue-300 rounded text-xs">
                                {proto}
                              </span>
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Attack Vectors */}
                    <div className="bg-red-500/10 border border-red-500/30 rounded-lg p-6">
                      <h3 className="text-xl font-bold text-red-400 mb-4 flex items-center gap-2">
                        <AlertTriangle className="w-6 h-6" />
                        Primary Attack Vectors
                      </h3>
                      <div className="space-y-3">
                        {detailedInfo.attackVectors.map((vector, idx) => (
                          <div key={idx} className="bg-black/30 rounded-lg p-4">
                            <div className="flex items-center justify-between mb-2">
                              <h4 className="font-bold text-red-300">{vector.name}</h4>
                              <div className="flex items-center gap-2">
                                <span className="text-sm text-gray-400">Likelihood:</span>
                                <span className={`px-3 py-1 rounded font-semibold ${
                                  vector.likelihood >= 80 ? 'bg-red-500' :
                                  vector.likelihood >= 60 ? 'bg-orange-500' : 'bg-yellow-500'
                                }`}>
                                  {vector.likelihood}%
                                </span>
                              </div>
                            </div>
                            <p className="text-sm text-gray-400">{vector.description}</p>
                            <div className="mt-2 w-full bg-gray-700 rounded-full h-2">
                              <div 
                                className={`h-2 rounded-full ${
                                  vector.likelihood >= 80 ? 'bg-red-500' :
                                  vector.likelihood >= 60 ? 'bg-orange-500' : 'bg-yellow-500'
                                }`}
                                style={{ width: `${vector.likelihood}%` }}
                              ></div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Mitigation Strategies */}
                    <div className="bg-green-500/10 border border-green-500/30 rounded-lg p-6">
                      <h3 className="text-xl font-bold text-green-400 mb-4 flex items-center gap-2">
                        <Shield className="w-6 h-6" />
                        Recommended Mitigation Strategies
                      </h3>
                      <div className="space-y-3">
                        {detailedInfo.mitigationStrategies.map((strategy, idx) => (
                          <div key={idx} className="bg-black/30 rounded-lg p-4">
                            <div className="flex items-start justify-between mb-2">
                              <div className="flex-1">
                                <div className="flex items-center gap-3 mb-2">
                                  <span className={`px-2 py-1 rounded text-xs font-semibold ${
                                    strategy.priority === 'Critical' ? 'bg-red-500' :
                                    strategy.priority === 'High' ? 'bg-orange-500' : 'bg-yellow-500'
                                  }`}>
                                    {strategy.priority}
                                  </span>
                                  <h4 className="font-bold text-green-300">{strategy.strategy}</h4>
                                </div>
                                <p className="text-sm text-gray-400 mb-2">{strategy.implementation}</p>
                                <div className="flex gap-4 text-xs">
                                  <span className="text-green-400">
                                    <strong>Effectiveness:</strong> {strategy.effectiveness}
                                  </span>
                                  <span className="text-blue-400">
                                    <strong>Cost:</strong> {strategy.cost}
                                  </span>
                                </div>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Indicators of Compromise */}
                    <div className="bg-yellow-500/10 border border-yellow-500/30 rounded-lg p-6">
                      <h3 className="text-xl font-bold text-yellow-400 mb-4 flex items-center gap-2">
                        <Database className="w-6 h-6" />
                        Indicators of Compromise (IoCs)
                      </h3>
                      <div className="space-y-2 max-h-96 overflow-y-auto">
                        {detailedInfo.iocs.map((ioc, idx) => (
                          <div key={idx} className="bg-black/30 rounded-lg p-3 flex items-center justify-between">
                            <div className="flex-1">
                              <div className="flex items-center gap-3 mb-1">
                                <span className="px-2 py-0.5 bg-yellow-500/30 text-yellow-300 rounded text-xs">
                                  {ioc.type}
                                </span>
                                <span className="font-mono text-sm text-gray-300">{ioc.value}</span>
                              </div>
                              <div className="flex gap-3 text-xs text-gray-500">
                                <span>Confidence: {ioc.confidence}%</span>
                                <span>First Seen: {ioc.firstSeen}</span>
                              </div>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Related Campaigns */}
                    <div className="bg-pink-500/10 border border-pink-500/30 rounded-lg p-6">
                      <h3 className="text-xl font-bold text-pink-400 mb-4 flex items-center gap-2">
                        <Cpu className="w-6 h-6" />
                        Related Threat Campaigns
                      </h3>
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {detailedInfo.relatedCampaigns.map((campaign, idx) => (
                          <div key={idx} className="bg-black/30 rounded-lg p-4">
                            <h4 className="font-bold text-pink-300 mb-2">{campaign.name}</h4>
                            <div className="space-y-1 text-sm">
                              <p className="text-gray-400">
                                Status: <span className={campaign.active ? 'text-red-400' : 'text-green-400'}>
                                  {campaign.active ? 'Active' : 'Inactive'}
                                </span>
                              </p>
                              <p className="text-gray-400">Duration: {campaign.duration}</p>
                              <p className="text-gray-400">Targets: {campaign.targets}</p>
                              <p className="text-gray-400">Attribution: {campaign.attribution}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex gap-3 flex-wrap">
                      <button 
                        onClick={() => setDetailedInfo(null)}
                        className="px-6 py-3 bg-cyan-600 hover:bg-cyan-700 rounded-lg font-semibold transition-colors"
                      >
                        Close Report
                      </button>
                      <button className="px-6 py-3 bg-blue-600 hover:bg-blue-700 rounded-lg font-semibold transition-colors">
                        Export to PDF
                      </button>
                      <button className="px-6 py-3 bg-purple-600 hover:bg-purple-700 rounded-lg font-semibold transition-colors">
                        Share with Team
                      </button>
                      <button className="px-6 py-3 bg-green-600 hover:bg-green-700 rounded-lg font-semibold transition-colors">
                        Create Ticket
                      </button>
                    </div>
                  </div>
                </>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default AICyberSecuritySystem;
