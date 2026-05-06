import React, { useState, useEffect, useRef } from 'react';
import { api } from './api';
import {
  Package, Truck, ShoppingCart, User, Search, ArrowRight, Plus, Box,
  CheckCircle, LogOut, MapPin, X, Lock, Wallet, Bike, Factory, Map,
  CheckSquare, Activity, BarChart3, Database, ScanBarcode, ClipboardCheck,
  CreditCard, Star, TrendingUp, ArrowUpRight, MessageSquare, HelpCircle,
  Phone, Users, Network, Fingerprint, Check, ShieldCheck, Clock, Edit2, Send, Store, RefreshCcw, Zap
} from 'lucide-react';

// --- CUSTOM DOODLE STYLES & ANIMATIONS ---
const GlobalStyles = () => (
    <style>{`
        @keyframes slide-left { 0% { transform: translateX(0); } 100% { transform: translateX(-50%); } }
        @keyframes slide-right { 0% { transform: translateX(-50%); } 100% { transform: translateX(0); } }
       
        @keyframes float-doodle {
            0%, 100% { transform: translateY(0) rotate(0deg); }
            50% { transform: translateY(-12px) rotate(4deg); }
        }
        @keyframes float-doodle-reverse {
            0%, 100% { transform: translateY(0) rotate(0deg); }
            50% { transform: translateY(12px) rotate(-4deg); }
        }
        @keyframes wiggle {
            0%, 100% { transform: rotate(-3deg); }
            50% { transform: rotate(3deg); }
        }
        @keyframes fade-in-up {
            from { opacity: 0; transform: translateY(20px); }
            to { opacity: 1; transform: translateY(0); }
        }
        @keyframes block-pulse {
            0% { box-shadow: 0 0 0 0 rgba(0,194,255,0.8), 4px 4px 0px rgba(0,194,255,0.2); transform: scale(1); }
            30% { box-shadow: 0 0 0 16px rgba(0,194,255,0), 4px 4px 0px rgba(0,194,255,0.2); transform: scale(1.03); }
            100% { box-shadow: 0 0 0 0 rgba(0,194,255,0), 4px 4px 0px rgba(0,194,255,0.2); transform: scale(1); }
        }
        @keyframes hash-glow {
            0%, 100% { background-color: rgba(0,194,255,0.15); }
            50% { background-color: rgba(0,194,255,0.45); }
        }
       
        .animate-float-doodle { animation: float-doodle 4s ease-in-out infinite; }
        .animate-float-reverse { animation: float-doodle-reverse 5s ease-in-out infinite; }
        .animate-wiggle { animation: wiggle 2s ease-in-out infinite; }
        .animate-fade-in-up { animation: fade-in-up 0.5s cubic-bezier(0.34, 1.56, 0.64, 1) forwards; opacity: 0; }
        .animate-block-pulse { animation: block-pulse 1.8s ease-out; }
        .hash-match-glow { animation: hash-glow 1.5s ease-in-out infinite; }

        .minimal-card {
            background: #ffffff;
            border: 3px solid #0f172a;
            border-radius: 20px;
            box-shadow: 6px 6px 0px #0f172a;
            transition: all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .minimal-card:hover {
            transform: translate(-4px, -4px);
            box-shadow: 10px 10px 0px #0f172a;
        }

        .doodle-button {
            border: 2px solid #0f172a;
            box-shadow: 4px 4px 0px #0f172a;
            transition: all 0.2s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
        .doodle-button:hover:not(:disabled) {
            transform: translate(-2px, -2px);
            box-shadow: 6px 6px 0px #0f172a;
        }
        .doodle-button:active:not(:disabled) {
            transform: translate(2px, 2px);
            box-shadow: 0px 0px 0px #0f172a;
        }
        .doodle-button:disabled {
            box-shadow: 2px 2px 0px rgba(15,23,42,0.4);
            border-color: rgba(15,23,42,0.4);
            transform: none;
        }

        .doodle-input {
            border: 2px solid #0f172a;
            box-shadow: 3px 3px 0px rgba(15, 23, 42, 0.15);
            transition: all 0.2s;
        }
        .doodle-input:focus {
            box-shadow: 4px 4px 0px #8b31ff;
            outline: none;
            transform: translate(-1px, -1px);
        }

        .shape-sphere {
            border-radius: 50%;
            background: radial-gradient(circle at 30% 30%, #ff6b6b, #c92a2a);
            box-shadow: inset -12px -12px 20px rgba(0,0,0,0.3), inset 8px 8px 15px rgba(255,255,255,0.4), 6px 6px 0px #0f172a;
            border: 3px solid #0f172a;
        }
        .shape-pill {
            border-radius: 50px;
            background: linear-gradient(135deg, #00c2ff, #007aff);
            box-shadow: inset -8px -8px 15px rgba(0,0,0,0.25), inset 6px 6px 12px rgba(255,255,255,0.4), 6px 6px 0px #0f172a;
            border: 3px solid #0f172a;
        }
        .glass-panel {
            background: rgba(255, 255, 255, 0.85);
            backdrop-filter: blur(12px);
            border: 3px solid #0f172a;
            box-shadow: 8px 8px 0px #0f172a;
            border-radius: 24px;
        }

        .zenvy-gradient-text {
            background: linear-gradient(135deg, #8b31ff 0%, #f9348e 100%);
            -webkit-background-clip: text;
            -webkit-text-fill-color: transparent;
        }
        .zenvy-bg-primary { background: #8b31ff; }
        .zenvy-bg-cyan { background: #00c2ff; }
        .zenvy-bg-yellow { background: #ffcc00; }

        .custom-scrollbar::-webkit-scrollbar { width: 8px; }
        .custom-scrollbar::-webkit-scrollbar-track { background: transparent; }
        .custom-scrollbar::-webkit-scrollbar-thumb { background: #0f172a; border-radius: 10px; border: 2px solid #fff; }

        /* Chain link line between sidebar blocks */
        .chain-link-line {
            position: absolute;
            left: 50%;
            top: -16px;
            width: 3px;
            height: 16px;
            background: #00c2ff;
            transform: translateX(-50%);
            z-index: 0;
        }
    `}</style>
);

const DoodleBackground = () => (
    <div className="fixed inset-0 w-full h-full overflow-hidden pointer-events-none z-[-1] bg-[#faf9f6]">
        <div className="absolute inset-0 opacity-[0.4]" style={{backgroundImage: 'radial-gradient(#0f172a 1px, transparent 1px)', backgroundSize: '24px 24px'}}></div>
       
        <svg className="absolute top-[10%] left-[5%] w-16 h-16 animate-float-doodle opacity-30 text-[#f9348e]" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round">
            <path d="M50 10 L60 40 L90 50 L60 60 L50 90 L40 60 L10 50 L40 40 Z" />
        </svg>

        <svg className="absolute top-[20%] right-[10%] w-20 h-20 animate-float-reverse opacity-40 text-[#00c2ff]" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="8" strokeLinecap="round">
            <path d="M20 50 Q 40 10, 60 50 T 100 50" />
            <path d="M20 70 Q 40 30, 60 70 T 100 70" />
        </svg>

        <svg className="absolute bottom-[15%] left-[15%] w-24 h-24 animate-wiggle opacity-30 text-[#ffcc00]" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round">
            <circle cx="50" cy="50" r="40" strokeDasharray="20 10" />
            <circle cx="35" cy="40" r="5" fill="currentColor"/>
            <circle cx="65" cy="40" r="5" fill="currentColor"/>
            <path d="M 40 65 Q 50 75 60 65" />
        </svg>

        <svg className="absolute bottom-[25%] right-[5%] w-12 h-12 animate-float-doodle opacity-40 text-[#8b31ff]" viewBox="0 0 100 100" fill="currentColor">
            <polygon points="50,15 61,35 82,35 65,50 71,71 50,60 29,71 35,50 18,35 39,35" stroke="#0f172a" strokeWidth="4" strokeLinejoin="round"/>
        </svg>
    </div>
);

// --- SHARED COMPONENTS ---
const StatusBadge = ({ status }) => {
  const styles = {
      'Pending': 'text-slate-800 bg-slate-100',
      'Payment Locked': 'text-amber-900 bg-[#ffcc00]',
      'Packed': 'text-orange-900 bg-orange-300',
      'Picked Up': 'text-slate-900 bg-[#00c2ff]',
      'In Transit': 'text-white bg-[#8b31ff]',
      'Out for Delivery': 'text-white bg-[#f9348e]',
      'Delivered': 'text-emerald-900 bg-emerald-400',
      'Funds Released': 'text-emerald-900 bg-emerald-400',
      'Return Requested': 'text-white bg-rose-500',
      'Return Picked Up': 'text-white bg-orange-500',
      'Return in Transit': 'text-white bg-amber-600',
      'Refunded': 'text-slate-900 bg-slate-300'
  };
  return (
    <span className={`px-3 py-1.5 rounded-lg text-xs font-black border-2 border-[#0f172a] shadow-[2px_2px_0px_#0f172a] ${styles[status] || 'bg-slate-100 text-slate-800'}`}>
        {status}
    </span>
  );
};

// --- BLOCKCHAIN UTILITIES ---
// Gas estimate: roughly 21k base + ~16 gas/byte of calldata + SSTORE overhead
const estimateGas = (size) => {
    if (!size) return 0;
    return 21000 + (size * 16) + 20000; // baseline + calldata + one SSTORE
};

// Contract info banner — appears above every ledger view
const ContractHeader = ({ fullLedger, userLedger }) => {
    const contractAddress = "0xC674a0e5fa76509e8A1F56adAdB83f7a361d1fF6"; // replace with your deployed address
    const globalLatest = fullLedger.length > 0 ? fullLedger[fullLedger.length - 1].index : 0;
    const myCount = userLedger.length;
    const totalGas = userLedger.reduce((sum, b) => sum + estimateGas(b.size || 200), 0);
   
    return (
        <div className="bg-slate-900 text-white rounded-xl p-4 mb-4 border-2 border-[#00c2ff] shadow-[0px_0px_20px_rgba(0,194,255,0.25)]">
            <div className="flex items-center gap-2 mb-3 border-b border-slate-700 pb-2">
                <ShieldCheck size={16} className="text-[#00c2ff]" strokeWidth={3}/>
                <span className="text-[10px] font-black uppercase tracking-wider text-[#00c2ff]">Smart Contract</span>
                <div className="ml-auto flex items-center gap-1 text-[10px] font-black px-2 py-0.5 rounded border bg-emerald-500/20 text-emerald-300 border-emerald-500/50">
                    <Check size={10} strokeWidth={4}/> ON-CHAIN
                </div>
            </div>
            <div className="space-y-1.5 text-[10px] font-mono">
                <div className="flex justify-between items-center">
                    <span className="text-slate-400 font-black">Address</span>
                    <span className="text-[#00c2ff] truncate ml-2 max-w-[180px]" title={contractAddress}>{contractAddress.slice(0,8)}…{contractAddress.slice(-6)}</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-slate-400 font-black">Chain ID</span>
                    <span className="text-white">31337 (Hardhat)</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-slate-400 font-black">Global Latest</span>
                    <span className="text-slate-300 font-black">G#{globalLatest}</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-slate-400 font-black">Your Blocks</span>
                    <span className="text-[#ffcc00] font-black">{myCount} (Y#1 – Y#{myCount})</span>
                </div>
                <div className="flex justify-between items-center">
                    <span className="text-slate-400 font-black">Total Gas Used</span>
                    <span className="text-[#f9348e] font-black">{totalGas.toLocaleString()} ⛽</span>
                </div>
            </div>
        </div>
    );
};

const BlockInspector = ({ block, onClose, localPosition }) => {
    if (!block) return null;
    const gasUsed = estimateGas(block.size);
   
    return (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-[150] flex items-center justify-center p-4">
            <div className="minimal-card w-full max-w-lg overflow-hidden animate-fade-in-up max-h-[90vh] flex flex-col">
                <div className="p-5 text-slate-900 flex justify-between items-center border-b-3 border-slate-900 bg-slate-100 shrink-0">
                    <h3 className="font-black flex items-center gap-2 text-sm flex-1">
                        <Database size={20} className="text-[#8b31ff]"/> Block #{block.index}
                        {block.size && (
                            <span className="ml-auto text-[10px] font-mono bg-[#00c2ff] text-slate-900 border-2 border-slate-900 px-2 py-0.5 rounded-md shadow-[2px_2px_0px_#0f172a]">
                                {block.size} B
                            </span>
                        )}
                    </h3>
                    <button onClick={onClose} className="text-slate-900 hover:text-rose-500 transition-colors doodle-button bg-white rounded-full p-1.5 ml-2"><X size={18} strokeWidth={3}/></button>
                </div>
                <div className="p-6 space-y-4 text-xs font-mono bg-white overflow-y-auto custom-scrollbar">
                    <div className="grid grid-cols-2 gap-3">
                        <div className="bg-[#f9348e]/10 border-2 border-[#f9348e] rounded-lg p-3">
                            <div className="text-[9px] text-[#f9348e] font-black uppercase mb-1 flex items-center gap-1">⛽ Gas</div>
                            <div className="text-slate-900 font-black text-sm">{gasUsed.toLocaleString()}</div>
                        </div>
                        <div className="bg-[#00c2ff]/10 border-2 border-[#00c2ff] rounded-lg p-3">
                            <div className="text-[9px] text-[#00c2ff] font-black uppercase mb-1 flex items-center gap-1">
                                <Database size={10} strokeWidth={3}/> Position
                            </div>
                            <div className="text-slate-900 font-black text-sm flex items-baseline gap-2">
                                {localPosition && <span className="text-[#ffcc00] bg-slate-900 px-1.5 py-0.5 rounded text-xs">Y#{localPosition}</span>}
                                <span className="text-slate-500 text-xs">G#{block.index}</span>
                            </div>
                        </div>
                    </div>
                   
                    <div>
                        <span className="text-slate-900 font-black block mb-1">Timestamp</span>
                        <div className="doodle-input bg-slate-50 p-3 rounded-lg text-slate-800 font-bold">{new Date(block.timestamp).toLocaleString()}</div>
                    </div>
                    <div>
                        <span className="text-slate-900 font-black block mb-1">Action Type</span>
                        <div className="doodle-input bg-[#8b31ff] text-white p-3 rounded-lg font-black">{block.data.action}</div>
                    </div>
                    <div>
                        <span className="text-slate-900 font-black block mb-1">Details</span>
                        <div className="doodle-input bg-slate-50 p-3 rounded-lg text-slate-800 leading-relaxed font-medium">
                            {block.data.details}
                            {block.data.location && <div className="mt-2 text-[#00c2ff] font-black flex items-center gap-1 bg-white border-2 border-slate-900 p-1 rounded-md w-fit"><MapPin size={14} strokeWidth={3}/> {block.data.location}</div>}
                            {block.data.relatedId && <div className="mt-2 text-slate-600 flex items-center gap-1 font-bold"><Package size={14}/> Order ID: {block.data.relatedId}</div>}
                        </div>
                    </div>
                    <div>
                        <span className="text-slate-900 font-black block mb-1">Previous Hash</span>
                        <div className="doodle-input bg-slate-100 p-3 rounded-lg break-all font-bold text-[11px] text-slate-700">
                            {block.previousHash || '0x0000...0000 (Genesis)'}
                        </div>
                    </div>
                    <div className="flex justify-center -my-1">
                        <div className="text-[#8b31ff] font-black text-xl">↓</div>
                    </div>
                    <div>
                        <span className="text-slate-900 font-black block mb-1">Block Hash</span>
                        <div className="doodle-input bg-[#ffcc00] p-3 rounded-lg break-all text-slate-900 font-black text-[11px]">{block.hash}</div>
                    </div>
                </div>
            </div>
        </div>
    );
};

// --- LEDGER SIDEBAR (shared by Manufacturer + Supplier) ---
// Hash-match highlighting, link lines between blocks, new-block pulse, contract header
const LedgerSidebar = ({ ledger, fullLedger, onInspect, accentColor = '#8b31ff' }) => {
    const [hoveredHashSuffix, setHoveredHashSuffix] = useState(null);
    const [newBlockIndex, setNewBlockIndex] = useState(null);
    const prevLengthRef = useRef(ledger.length);

    useEffect(() => {
        if (ledger.length > prevLengthRef.current && prevLengthRef.current > 0) {
            const latest = ledger[ledger.length - 1];
            setNewBlockIndex(latest.index);
            const t = setTimeout(() => setNewBlockIndex(null), 2000);
            return () => clearTimeout(t);
        }
        prevLengthRef.current = ledger.length;
    }, [ledger.length]);

    const reversed = ledger.slice().reverse();

    return (
        <div className="minimal-card p-5 h-[calc(100vh-8rem)] sticky top-28 flex flex-col bg-[#0f172a] text-white animate-fade-in-up" style={{animationDelay: "0.2s"}}>
            <div className="flex justify-between items-center mb-4 border-b-2 border-slate-700 pb-3 shrink-0">
                <h2 className="font-black text-lg flex items-center gap-2 tracking-tight">
                    <Activity size={20} className="text-[#00c2ff]" strokeWidth={3}/> On-Chain Ledger
                </h2>
            </div>
            <ContractHeader fullLedger={fullLedger || ledger} userLedger={ledger} />
            <div className="flex flex-col gap-3 overflow-y-auto pr-2 custom-scrollbar relative pt-2">
                {reversed.map((block, idx) => {
                    // Local position = its place in the filtered ledger (1-based, chronological)
                    const localPosition = ledger.length - idx;
                    const hashSuffix = block.hash ? block.hash.slice(-8) : '';
                    const prevSuffix = block.previousHash ? block.previousHash.slice(-8) : '';
                    const isHashMatching = hoveredHashSuffix && (hashSuffix === hoveredHashSuffix || prevSuffix === hoveredHashSuffix);
                    const isNew = newBlockIndex === block.index;
                    const gasUsed = estimateGas(block.size);

                    return (
                        <div key={block.index} className="relative">
                            {/* Connecting link line between this card and the one above */}
                            {idx > 0 && <div className="chain-link-line"></div>}
                            <div
                                onClick={() => onInspect(block)}
                                className={`bg-slate-800 border-2 border-slate-700 hover:border-[#00c2ff] rounded-xl p-3.5 transition-all cursor-pointer animate-fade-in-up hover:-translate-y-1 relative ${isNew ? 'animate-block-pulse border-[#00c2ff]' : ''}`}
                                style={{animationDelay: `${idx * 0.05}s`, boxShadow: '4px 4px 0px rgba(0,194,255,0.2)'}}
                            >
                                <div className="flex justify-between items-center mb-2">
                                    <div className="font-black text-xs text-white flex items-center gap-2">
                                        <div className="w-2 h-2 rounded-full bg-[#00c2ff]"></div>
                                        {block.data.action}
                                        {isNew && <span className="text-[8px] font-black bg-[#00c2ff] text-slate-900 px-1.5 py-0.5 rounded uppercase tracking-wider animate-pulse">NEW</span>}
                                    </div>
                                    <div className="flex items-center gap-1">
                                        {block.size && <div className="text-[9px] text-[#00c2ff] font-black font-mono bg-slate-900 px-1.5 py-0.5 rounded border border-[#00c2ff]/30">{block.size}B</div>}
                                        <div className="text-[9px] text-[#ffcc00] font-black font-mono bg-slate-900 px-1.5 py-0.5 rounded-md border border-[#ffcc00]/30" title="Your block sequence">
                                            Y#{localPosition}
                                        </div>
                                        <div className="text-[9px] text-slate-400 font-black font-mono bg-slate-900 px-1.5 py-0.5 rounded-md" title="Global on-chain position">
                                            G#{block.index}
                                        </div>
                                    </div>
                                </div>
                               
                                <div className="text-[11px] text-slate-300 line-clamp-2 leading-snug mb-2 font-medium">{block.data.details}</div>
                               
                                {/* Gas badge */}
                                <div className="flex items-center gap-1 mb-2">
                                    <div className="text-[8px] text-[#f9348e] font-black font-mono bg-[#f9348e]/10 px-1.5 py-0.5 rounded border border-[#f9348e]/30">
                                        ⛽ {gasUsed.toLocaleString()}
                                    </div>
                                </div>

                                {/* Previous Hash — highlight matching suffix on hover */}
                                <div
                                    className="text-[9px] text-slate-400 font-bold font-mono truncate bg-slate-900 p-1 rounded border border-slate-700 mb-1 cursor-help"
                                    onMouseEnter={() => setHoveredHashSuffix(prevSuffix)}
                                    onMouseLeave={() => setHoveredHashSuffix(null)}
                                    title={block.previousHash || 'Genesis'}
                                >
                                    ← Prev: …
                                    <span className={`px-0.5 rounded transition-colors ${isHashMatching && hashSuffix !== hoveredHashSuffix ? 'hash-match-glow text-[#00c2ff]' : ''}`}>
                                        {prevSuffix ? prevSuffix.slice(0,4) : 'GEN'}
                                    </span>
                                    <span className={`px-0.5 rounded transition-colors ${isHashMatching ? 'hash-match-glow text-[#00c2ff]' : ''}`}>
                                        {prevSuffix ? prevSuffix.slice(4) : 'ESIS'}
                                    </span>
                                </div>
                               
                                {/* This Hash — also highlights on hover */}
                                <div
                                    className="text-[9px] font-bold font-mono truncate p-1 rounded border cursor-help"
                                    style={{
                                        color: accentColor,
                                        backgroundColor: `${accentColor}1a`,
                                        borderColor: `${accentColor}33`,
                                    }}
                                    onMouseEnter={() => setHoveredHashSuffix(hashSuffix)}
                                    onMouseLeave={() => setHoveredHashSuffix(null)}
                                    title={block.hash}
                                >
                                    Hash: {block.hash ? block.hash.slice(0, 22) : ''}…
                                    <span className={`px-0.5 rounded transition-colors ${isHashMatching ? 'hash-match-glow' : ''}`} style={isHashMatching ? {color: '#00c2ff'} : {}}>
                                        {hashSuffix}
                                    </span>
                                </div>
                            </div>
                        </div>
                    );
                })}
                {reversed.length === 0 && (
                    <div className="text-center py-8 text-slate-500 font-bold text-xs">No blocks yet.</div>
                )}
            </div>
        </div>
    );
};

const TrackingTimeline = ({ history }) => {
    return (
        <div className="relative pl-4 mt-6 space-y-6 before:absolute before:inset-0 before:ml-[23px] before:-translate-x-px before:h-full before:w-1 before:bg-slate-900">
            {history.map((step, idx) => (
                <div key={idx} className="relative flex items-center justify-between animate-fade-in-up" style={{animationDelay: `${idx * 0.1}s`}}>
                    <div className="flex items-center justify-center w-7 h-7 rounded-full border-3 border-slate-900 bg-[#8b31ff] text-white shadow-[2px_2px_0px_#0f172a] shrink-0 z-10">
                        {idx === history.length - 1 ? <Check size={14} strokeWidth={4}/> : <div className="w-2 h-2 bg-white rounded-full"></div>}
                    </div>
                    <div className="w-[calc(100%-3rem)] bg-white p-4 rounded-xl border-3 border-slate-900 shadow-[4px_4px_0px_rgba(15,23,42,0.1)] ml-4 transition-transform hover:-translate-y-1">
                        <div className="flex justify-between items-start mb-1">
                            <h4 className="font-black text-slate-900 text-sm">{step.status}</h4>
                            <span className="text-xs font-bold text-slate-500 bg-slate-100 px-2 py-0.5 rounded-md border border-slate-300">{new Date(step.time).toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'})}</span>
                        </div>
                        <div className="text-xs font-bold text-slate-600 mb-2">{new Date(step.time).toLocaleDateString()}</div>
                        {step.location && (
                            <div className="flex items-center text-xs font-black text-[#00c2ff] mt-1 bg-slate-50 w-fit p-1 px-2 rounded-md border-2 border-slate-900">
                                <MapPin size={12} strokeWidth={3} className="mr-1"/> {step.location}
                            </div>
                        )}
                    </div>
                </div>
            ))}
        </div>
    );
};

const AppHeader = ({ user, setView, logout, walletBalance, cartCount, searchQuery, setSearchQuery, activeCategory, setActiveCategory, currentView }) => (
    <div className="flex flex-col w-full sticky top-0 z-50 font-sans bg-[#faf9f6]/90 backdrop-blur-xl border-b-3 border-slate-900 shadow-[0px_4px_0px_rgba(15,23,42,0.1)]">
        <div className="max-w-7xl mx-auto w-full h-[80px] flex items-center justify-between px-4 md:px-8 gap-4">
            <div onClick={() => { setView('home'); setActiveCategory('All'); setSearchQuery(''); }} className="flex items-center gap-2 cursor-pointer group">
                <div className="text-3xl font-black text-slate-900 tracking-tighter group-hover:animate-wiggle relative">
                    <img src="1.png" alt="Logo" className="h-20 md:h-29 object-contain group-hover:animate-wiggle  transition-transform" />
                </div>
            </div>

            <div className="flex-1 max-w-xl hidden md:flex items-center px-2">
                <div className="flex w-full relative">
                    <Search size={20} strokeWidth={3} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-900" />
                    <input
                        className="doodle-input w-full bg-white rounded-full py-3 pl-12 pr-10 text-sm text-slate-900 placeholder-slate-500 font-bold"
                        placeholder="Search for products..."
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                    />
                    {searchQuery && <button onClick={() => setSearchQuery('')} className="absolute right-4 top-1/2 -translate-y-1/2 text-slate-900 hover:text-rose-500"><X size={18} strokeWidth={3}/></button>}
                </div>
            </div>

            <div className="flex items-center gap-3 sm:gap-5">
                {user && (
                    <div className="hidden lg:flex items-center gap-2 bg-emerald-400 px-4 py-2 rounded-xl border-3 border-slate-900 shadow-[3px_3px_0px_#0f172a]">
                        <Wallet size={18} strokeWidth={3} className="text-slate-900"/>
                        <span className="font-black text-sm text-slate-900">₹{(walletBalance || 0).toLocaleString()}</span>
                    </div>
                )}

                {user ? (
                    <div className="flex items-center gap-3">
                        <div className="flex flex-col text-right hidden sm:flex mr-2">
                            <span className="text-[10px] text-slate-600 font-black uppercase tracking-wider">{user.role}</span>
                            <span className="font-black text-sm text-slate-900">{user.name?.split(' ')[0]}</span>
                        </div>
                       
                        {user.role === 'customer' && (
                            <div onClick={() => setView('orders')} className="doodle-button cursor-pointer flex items-center justify-center w-11 h-11 rounded-xl bg-[#00c2ff] text-slate-900" title="Orders">
                                <Package size={20} strokeWidth={2.5}/>
                            </div>
                        )}

                        {user.role === 'customer' && (
                            <div onClick={() => setView('cart')} className="doodle-button cursor-pointer relative flex items-center justify-center w-11 h-11 rounded-xl bg-[#ffcc00] text-slate-900" title="Cart">
                                <ShoppingCart size={20} strokeWidth={2.5}/>
                                {cartCount > 0 && <span className="absolute -top-2 -right-2 bg-rose-500 text-white text-[11px] font-black w-6 h-6 rounded-full flex items-center justify-center border-2 border-slate-900 shadow-[2px_2px_0px_#0f172a]">{cartCount}</span>}
                            </div>
                        )}

                        <button onClick={logout} className="doodle-button flex items-center justify-center w-11 h-11 rounded-xl bg-white text-slate-900 hover:bg-rose-400 ml-1">
                            <LogOut size={20} strokeWidth={2.5}/>
                        </button>
                    </div>
                ) : (
                    <div className="doodle-button text-sm font-black text-slate-900 bg-[#00c2ff] px-6 py-2.5 rounded-xl cursor-pointer">Sign In</div>
                )}
            </div>
        </div>
       
        <div className="flex items-center px-4 md:px-8 gap-6 text-slate-600 text-sm font-black overflow-x-auto whitespace-nowrap custom-scrollbar pb-3 pt-2">
            {['All', 'New Arrivals', 'Best Sellers', 'Electronics', 'Home & Kitchen', 'Fashion', 'Customer Support'].map(item => (
                <div
                    key={item}
                    onClick={() => {
                        if(item === 'Customer Support') { setView('support'); return; }
                        setActiveCategory(item); setSearchQuery(''); setView('home');
                    }}
                    className={`cursor-pointer transition-all relative group py-1 px-3 rounded-lg border-2 ${((activeCategory === item && currentView === 'home') || (item === 'Customer Support' && currentView === 'support')) ? 'bg-slate-900 text-white border-slate-900 shadow-[3px_3px_0px_#8b31ff] transform -translate-y-1' : 'border-transparent hover:border-slate-900 hover:shadow-[3px_3px_0px_rgba(15,23,42,0.1)]'}`}
                >
                    <span>{item}</span>
                </div>
            ))}
        </div>
    </div>
);

// --- MAIN APPLICATION ---

const WAREHOUSES = [
    "Agra", "Ahmedabad", "Amta", "Bengaluru (Devanahalli)", "Bengaluru (Hoskote)",
    "Bhiwandi (Thane)", "Bhopal", "Bhubaneswar", "Chennai (Sriperumbudur)",
    "Coimbatore", "Cuttack", "Dehradun", "Delhi NCR", "Ghaziabad",
    "Gurgaon (Tauru)", "Hosur", "Hubli", "Hyderabad (Shamshabad)", "Indore",
    "Jaipur", "Jamshedpur", "Jodhpur", "Kochi", "Kolar / Malur", "Kolkata",
    "Kundli (Sonipat)", "Ludhiana", "Madurai", "Mumbai", "Nagpur",
    "Navi Mumbai", "Noida (NSEZ)", "Patna", "Pune (Chakan)", "Ranchi",
    "Surat", "Thiruvananthapuram", "Varanasi", "Vijayawada", "Visakhapatnam"
].sort();

export default function App() {
  const [user, setUser] = useState(() => {
      const savedUser = localStorage.getItem('zenvy_user');
      return savedUser ? JSON.parse(savedUser) : null;
  });

  const [authMode, setAuthMode] = useState('login');
  const [loginForm, setLoginForm] = useState({ id: '', pass: '' });
  // Make sure email field is included here so it is collected on registration
  const [regForm, setRegForm] = useState({ id: '', email: '', pass: '', name: '', role: 'customer' });
  const [error, setError] = useState('');
 
  const [products, setProducts] = useState([]);
  const [orders, setOrders] = useState([]);
  const [ledger, setLedger] = useState([]);
  const [allUsers, setAllUsers] = useState([]);
  const [tickets, setTickets] = useState([]);
 
  const [view, setView] = useState('home');
  const [newProduct, setNewProduct] = useState({ name: '', wholesale: '', retail: '', mrp: '', category: 'Electronics', stock: 100, authorizedSuppliers: [] });
  const [procureQty, setProcureQty] = useState({});
 
  const [cart, setCart] = useState([]);
 
  const [checkoutModal, setCheckoutModal] = useState(null);
  const [checkoutQuantity, setCheckoutQuantity] = useState(1);
  const [inspectBlock, setInspectBlock] = useState(null);
  const [analyticsProduct, setAnalyticsProduct] = useState(null);
 
  const [locationInput, setLocationInput] = useState({});
  const [deliveryVerification, setDeliveryVerification] = useState({});
  const [otpInput, setOtpInput] = useState({});
  const [deliveryAssign, setDeliveryAssign] = useState({});
  const [searchQuery, setSearchQuery] = useState('');
  const [activeCategory, setActiveCategory] = useState('All');
 
  const [orderLogistics, setOrderLogistics] = useState({});
  const [editingProduct, setEditingProduct] = useState(null);
  const [editForm, setEditForm] = useState({ name: '', retail: '' });

  const [ticketForm, setTicketForm] = useState({ orderId: '', message: '' });
  const [replyForm, setReplyForm] = useState({});
  const [supLogistics, setSupLogistics] = useState({});

  const refreshData = async () => {
    try {
        const usersList = await api.getUsers() || [];
        setAllUsers(usersList);
        setProducts(await api.getProducts() || []);
        setOrders(await api.getOrders() || []);
        setLedger(await api.getLedger() || []);

        const logisticsMap = {};
        usersList.filter(u => u.role === 'supplier').forEach(u => {
            if (u.assignedLogistics) logisticsMap[u.id] = u.assignedLogistics;
        });
        setSupLogistics(logisticsMap);
    } catch (e) {
        console.error("Failed to fetch data", e);
    }
  };

  useEffect(() => {
    refreshData();
    const interval = setInterval(refreshData, 3000);
    return () => clearInterval(interval);
  }, []);

  const liveUser = user ? (allUsers.find(u => u.id === user.id) || user) : null;

  const handleLogin = async (e) => {
    e.preventDefault();
    try {
        const userData = await api.login(loginForm.id, loginForm.pass);
        setUser(userData);
        localStorage.setItem('zenvy_user', JSON.stringify(userData));
        setError('');
        setView('home');
    } catch {
        setError('Invalid User ID or Password');
    }
  };

  const handleRegister = async (e) => {
    e.preventDefault();
    try {
        const userData = await api.register(regForm);
        setUser(userData);
        localStorage.setItem('zenvy_user', JSON.stringify(userData));
        setError('');
        setView('home');
    } catch {
        setError('User ID already exists or invalid data');
    }
  };

  const logout = () => {
    setUser(null);
    localStorage.removeItem('zenvy_user');
    setView('home');
    setInspectBlock(null);
    setAnalyticsProduct(null);
    setCart([]);
    setLoginForm({id: '', pass: ''});
  };

  const handleAddProduct = async () => {
    if (!newProduct.name || !newProduct.wholesale || !newProduct.retail || !newProduct.mrp || !newProduct.stock) return;
    const baseId = `PRD-${Math.floor(Math.random() * 900) + 100}`;
    const productData = {
      id: `${baseId}-${user.id}`, baseId: baseId, ...newProduct,
      owner: user.id, creatorId: user.id, image: "📦",
      category: [newProduct.category, 'New Arrivals']
    };
    try {
        await api.addProduct(productData);
        setNewProduct({ name: '', wholesale: '', retail: '', mrp: '', category: 'Electronics', stock: 100, authorizedSuppliers: [] });
        refreshData();
    } catch (e) {
        alert("Failed to add product");
    }
  };

  const buyWholesale = async (mfgProduct) => {
      const qty = procureQty[mfgProduct.id] || 1;
      try {
          await api.procureProduct({ mfgProductId: mfgProduct.id, supplierId: user.id, quantity: qty });
          setProcureQty({...procureQty, [mfgProduct.id]: 1});
          refreshData();
          alert(`Successfully procured ${qty} units!`);
      } catch (e) {
          alert(e.error || "Procurement failed");
      }
  };

  const addToCart = (product) => {
      if (!user || user.role !== 'customer') return alert("Please log in as a customer to add items to cart.");
      setCart(prev => {
          const existing = prev.find(item => item.id === product.id);
          if (existing) {
              if (existing.cartQuantity >= product.stock) {
                  alert("Not enough stock available to add more.");
                  return prev;
              }
              return prev.map(item => item.id === product.id ? { ...item, cartQuantity: item.cartQuantity + 1 } : item);
          }
          return [...prev, { ...product, cartQuantity: 1 }];
      });
  };

  const updateCartQty = (productId, delta) => {
      setCart(prev => prev.map(item => {
          if (item.id === productId) {
              const newQ = item.cartQuantity + delta;
              if (newQ < 1) return item;
              if (newQ > item.stock) return item;
              return { ...item, cartQuantity: newQ };
          }
          return item;
      }));
  };

  const removeFromCart = (productId) => setCart(prev => prev.filter(item => item.id !== productId));

  const confirmCartPayment = async () => {
      const totalCost = cart.reduce((sum, item) => sum + (item.retail * item.cartQuantity), 0);
      if ((liveUser?.walletBalance || 0) < totalCost) return alert(`Not enough balance! Needed: ₹${totalCost.toLocaleString()}`);

      try {
          for (const item of cart) {
              await api.createOrder({
                  orderId: `ORD-${Math.floor(Math.random() * 90000) + 10000}`,
                  customerId: user.id,
                  supplierId: item.owner,
                  productId: item.id,
                  productName: item.name,
                  quantity: item.cartQuantity,
                  unitPrice: item.retail,
                  price: item.retail * item.cartQuantity,
                  status: "Payment Locked",
                  history: [{ status: "Payment Locked", location: "Smart Escrow", time: new Date().toISOString() }]
              });
          }
          setCart([]);
          setView('orders');
          refreshData();
      } catch (e) {
          alert("Payment failed");
      }
  };

  const openCheckout = (product) => {
      if (!user || user.role !== 'customer') return alert("Please log in as a customer to purchase items.");
      setCheckoutQuantity(1);
      setCheckoutModal(product);
  };

  const confirmPayment = async () => {
      const product = checkoutModal;
      try {
          await api.createOrder({
            orderId: `ORD-${Math.floor(Math.random() * 90000) + 10000}`, customerId: user.id,
            supplierId: product.owner, productId: product.id, productName: product.name,
            quantity: checkoutQuantity, unitPrice: product.retail, price: product.retail * checkoutQuantity,
            status: "Payment Locked", history: [{ status: "Payment Locked", location: "Smart Escrow", time: new Date().toISOString() }]
          });
          setCheckoutModal(null);
          setView('orders');
          refreshData();
      } catch (e) {
          alert("Payment failed or insufficient funds");
      }
  };

  const updateOrderStatus = async (orderId, newStatus, customLocation = null, logisticsId = null, deliveryPersonId = null) => {
      try {
          setOrders(prev => prev.map(o => {
              if(o.orderId === orderId) {
                  return { ...o, status: newStatus, logisticsId: logisticsId || o.logisticsId, deliveryPersonId: deliveryPersonId || o.deliveryPersonId, history: [...o.history, {status: newStatus, location: customLocation, time: new Date().toISOString()}]};
              }
              return o;
          }));
          await api.updateOrderStatus(orderId, newStatus, customLocation, logisticsId, deliveryPersonId);
          if (newStatus === 'In Transit' || newStatus === 'Return in Transit') setLocationInput(prev => ({ ...prev, [orderId]: '' }));
          refreshData();
      } catch(e) {
          alert("Failed to update status on server, updated locally.");
      }
  };

  const saveProductEdit = async () => {
      try {
          await api.updateProduct(editingProduct.id, editForm.name, Number(editForm.retail));
          setProducts(prev => prev.map(p => p.id === editingProduct.id ? { ...p, name: editForm.name, retail: Number(editForm.retail) } : p));
          setEditingProduct(null);
          refreshData();
      } catch (e) {
          console.error(e);
          alert("Backend Route Missing! Please add PUT /api/products/:id to your Node server.");
      }
  };

  const submitTicket = () => {
      if(!ticketForm.message) return alert("Message is required");
      const relatedOrder = orders.find(o => o.orderId === ticketForm.orderId);
      const supplierId = relatedOrder ? relatedOrder.supplierId : 'System';

      const newTicket = {
          id: `TKT-${Math.floor(Math.random()*9000)+1000}`,
          customerId: user.id, supplierId: supplierId, orderId: ticketForm.orderId,
          message: ticketForm.message, reply: '', status: 'Open', date: new Date().toLocaleDateString()
      };
     
      setTickets([newTicket, ...tickets]);
      setTicketForm({ orderId: '', message: '' });
      alert("Message sent successfully!");
  };

  const submitReply = (ticketId) => {
      setTickets(prev => prev.map(t => t.id === ticketId ? { ...t, reply: replyForm[ticketId], status: 'Answered' } : t));
      alert("Reply sent to customer!");
  };

  const AnalyticsModal = () => {
    if (!analyticsProduct) return null;
    const p = products.find(prod => prod.id === analyticsProduct.id) || analyticsProduct;
   
    let productOrders = [];
    if (user?.role === 'manufacturer') {
        const cloneIds = products.filter(prod => prod.baseId === p.baseId).map(prod => prod.id);
        productOrders = orders.filter(o => cloneIds.includes(o.productId));
    } else {
        productOrders = orders.filter(o => o.productId === p.id);
    }

    const retailSales = productOrders.reduce((sum, o) => sum + o.price, 0);
    const unitsSold = productOrders.reduce((sum, o) => sum + o.quantity, 0);
   
    const relatedBlocks = ledger.filter(b =>
        b.data.relatedId === p.baseId || b.data.relatedId === p.id || productOrders.some(o => b.data.relatedId === o.orderId)
    );

    return (
        <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-[100] flex items-center justify-center p-4">
            <div className="glass-panel w-full max-w-4xl h-[85vh] flex flex-col overflow-hidden animate-fade-in-up">
                <div className="p-6 border-b-3 border-slate-900 flex justify-between items-center shrink-0 bg-white rounded-t-[20px]">
                    <div className="flex items-center gap-5">
                        <div className="text-4xl bg-[#ffcc00] p-4 rounded-xl border-3 border-slate-900 shadow-[4px_4px_0px_#0f172a] transform -rotate-3 hover:rotate-0 transition-transform">{p.image}</div>
                        <div>
                            <h2 className="text-3xl font-black text-slate-900">{p.name}</h2>
                            <div className="text-sm font-bold text-slate-600 flex items-center gap-3 mt-1 bg-slate-100 p-1.5 px-3 rounded-lg border-2 border-slate-900 w-fit shadow-[2px_2px_0px_#0f172a]">
                                <span>ID: {p.id}</span>
                                <span className="w-1.5 h-1.5 rounded-full bg-slate-900"></span>
                                <span>Wholesale: ₹{p.wholesale}</span>
                                <span className="w-1.5 h-1.5 rounded-full bg-slate-900"></span>
                                <span>Retail: ₹{p.retail}</span>
                                <span className="w-1.5 h-1.5 rounded-full bg-slate-900"></span>
                                <span className="text-[#8b31ff]">Stock: {p.stock}</span>
                            </div>
                        </div>
                    </div>
                    <button onClick={() => setAnalyticsProduct(null)} className="doodle-button text-slate-900 bg-white p-2 rounded-xl hover:bg-rose-400 hover:text-white"><X size={24} strokeWidth={3}/></button>
                </div>
               
                <div className="flex-1 overflow-y-auto p-6 md:p-8 space-y-8 custom-scrollbar bg-[#faf9f6]/90 rounded-b-[20px]">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                        <div className="minimal-card p-6 bg-white flex items-center gap-5">
                            <div className="bg-emerald-400 text-slate-900 p-3 rounded-xl border-2 border-slate-900 shadow-[3px_3px_0px_#0f172a] transform rotate-3"><Wallet size={24} strokeWidth={2.5}/></div>
                            <div>
                                <div className="text-slate-500 text-xs font-black uppercase">Revenue</div>
                                <div className="text-2xl font-black text-slate-900">₹{retailSales.toLocaleString()}</div>
                            </div>
                        </div>
                        <div className="minimal-card p-6 bg-white flex items-center gap-5">
                            <div className="bg-[#00c2ff] text-slate-900 p-3 rounded-xl border-2 border-slate-900 shadow-[3px_3px_0px_#0f172a] transform -rotate-2"><ShoppingCart size={24} strokeWidth={2.5}/></div>
                            <div>
                                <div className="text-slate-500 text-xs font-black uppercase">Units Sold</div>
                                <div className="text-2xl font-black text-slate-900">{unitsSold}</div>
                            </div>
                        </div>
                        <div className="minimal-card p-6 bg-white flex items-center gap-5">
                            <div className="bg-orange-400 text-slate-900 p-3 rounded-xl border-2 border-slate-900 shadow-[3px_3px_0px_#0f172a] transform rotate-1"><Clock size={24} strokeWidth={2.5}/></div>
                            <div>
                                <div className="text-slate-500 text-xs font-black uppercase">Pending</div>
                                <div className="text-2xl font-black text-slate-900">{productOrders.filter(o => !['Funds Released', 'Refunded'].includes(o.status)).length}</div>
                            </div>
                        </div>
                    </div>

                    {user?.role === 'manufacturer' && p.creatorId === user.id && (
                        <div className="minimal-card p-6 bg-white">
                            <h3 className="font-black text-xl text-slate-900 mb-4 flex items-center gap-2"><Network size={24} className="text-[#8b31ff]" strokeWidth={3}/> Authorized Suppliers</h3>
                            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
                                {allUsers.filter(u => u.role === 'supplier').map(sup => (
                                    <label key={sup.id} className={`flex items-center gap-3 p-3 rounded-xl border-3 cursor-pointer transition-all ${p.authorizedSuppliers?.includes(sup.id) ? 'border-slate-900 bg-[#ffcc00] shadow-[4px_4px_0px_#0f172a] transform -translate-y-1' : 'border-slate-200 bg-slate-50 hover:border-slate-400'}`}>
                                        <input type="checkbox"
                                            className="w-5 h-5 text-[#8b31ff] rounded border-2 border-slate-900 focus:ring-[#8b31ff]"
                                            checked={p.authorizedSuppliers?.includes(sup.id) || false}
                                            onChange={async (e) => {
                                                const checked = e.target.checked;
                                                const newAuth = checked ? [...(p.authorizedSuppliers||[]), sup.id] : p.authorizedSuppliers.filter(id => id !== sup.id);
                                                await api.updateProductAuth(p.id, newAuth);
                                                refreshData();
                                            }}
                                        />
                                        <div>
                                            <div className="text-sm font-black text-slate-900">{sup.name}</div>
                                            <div className="text-[10px] text-slate-600 font-bold font-mono">ID: {sup.id}</div>
                                        </div>
                                    </label>
                                ))}
                            </div>
                        </div>
                    )}

                    <div className="minimal-card overflow-hidden bg-white">
                        <div className="bg-[#8b31ff] border-b-3 border-slate-900 text-white p-5 font-black text-base flex justify-between items-center">
                            <span className="flex items-center gap-2"><Database size={20} strokeWidth={3}/> Blockchain History</span>
                            <span className="text-xs bg-white border-2 border-slate-900 text-slate-900 font-black px-3 py-1 rounded-xl shadow-[2px_2px_0px_#0f172a]">{relatedBlocks.length} Records</span>
                        </div>
                        <div className="max-h-[300px] overflow-y-auto custom-scrollbar">
                            <table className="w-full text-sm text-left font-bold">
                                <thead className="bg-slate-100 text-slate-900 uppercase text-[10px] sticky top-0 border-b-3 border-slate-900 z-10">
                                    <tr>
                                        <th className="p-4 pl-6 border-r-2 border-slate-900">Block</th>
                                        <th className="p-4 border-r-2 border-slate-900">Size</th>
                                        <th className="p-4 border-r-2 border-slate-900">⛽ Gas</th>
                                        <th className="p-4 border-r-2 border-slate-900">Prev Hash</th>
                                        <th className="p-4 border-r-2 border-slate-900">Time</th>
                                        <th className="p-4 border-r-2 border-slate-900">Action</th>
                                        <th className="p-4 pr-6">Details</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y-2 divide-slate-100">
                                    {relatedBlocks.slice().reverse().map((block, i) => {
                                        const localPos = relatedBlocks.length - i;
                                        return (
                                        <tr
                                            key={block.index}
                                            onClick={() => setInspectBlock(block)}
                                            className="hover:bg-slate-100 cursor-pointer transition-colors group"
                                        >
                                            <td className="p-4 pl-6 font-mono text-xs border-r-2 border-slate-100">
                                                <div className="flex flex-col gap-0.5">
                                                    <span className="text-[#8b31ff] font-black">Y#{localPos}</span>
                                                    <span className="text-slate-400 text-[10px]">G#{block.index}</span>
                                                </div>
                                            </td>
                                            <td className="p-4 font-mono text-xs text-slate-600 border-r-2 border-slate-100">{block.size ? `${block.size} B` : '—'}</td>
                                            <td className="p-4 font-mono text-xs text-[#f9348e] border-r-2 border-slate-100">{estimateGas(block.size).toLocaleString()}</td>
                                            <td className="p-4 font-mono text-xs text-slate-500 border-r-2 border-slate-100" title={block.previousHash}>
                                                {block.previousHash ? `…${block.previousHash.slice(-8)}` : '—'}
                                            </td>
                                            <td className="p-4 text-slate-600 border-r-2 border-slate-100">{new Date(block.timestamp).toLocaleString()}</td>
                                            <td className="p-4 text-slate-900 font-black border-r-2 border-slate-100">
                                                <span className={`px-2 py-1 rounded-md border-2 border-slate-900 shadow-[2px_2px_0px_#0f172a] ${i % 2 === 0 ? 'bg-[#00c2ff]' : 'bg-[#ffcc00]'}`}>{block.data.action}</span>
                                            </td>
                                            <td className="p-4 pr-6 text-slate-700">
                                                {block.data.location ? (
                                                    <span className="flex items-center gap-1 text-slate-900 text-xs bg-slate-200 border-2 border-slate-900 w-fit px-2 py-1 rounded-md shadow-[2px_2px_0px_#0f172a]"><MapPin size={12} strokeWidth={3}/> {block.data.location}</span>
                                                ) : block.data.details}
                                            </td>
                                        </tr>
                                        );
                                    })}
                                </tbody>
                            </table>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
  };

  // --- VIEWS ---
  if (!user) {
    return (
        <div className="min-h-screen flex flex-col items-center justify-center p-4 relative z-0 font-sans">
            <GlobalStyles />
            <DoodleBackground />
           
            <div className="w-full max-w-md relative z-10 animate-fade-in-up minimal-card p-8 sm:p-10 bg-white">
                <div className="absolute -top-12 -left-12 w-24 h-24 shape-sphere animate-float-doodle hidden sm:block"></div>
                <div className="absolute -bottom-10 -right-8 w-32 h-12 shape-pill animate-float-reverse hidden sm:block"></div>
               
                <div className="text-center mb-8">
                    <div className="inline-block transform -rotate-3 hover:rotate-0 transition-transform cursor-pointer">
                        <div className="text-5xl font-black text-slate-900 tracking-tighter mb-2 relative inline-block">
                            <img src="1.png" alt="Logo" className="mt-100 h-32 md:h-40 mx-auto object-contain  hover:animate-wiggle transition-transform" />
                        </div>
                    </div>
                    <h2 className="text-2xl font-black text-slate-900 mt-4">Welcome Back</h2>
                    <p className="text-slate-500 font-bold text-sm mt-1">Sign in to access your dashboard.</p>
                </div>
               
                <div className="flex bg-slate-100 border-3 border-slate-900 p-1.5 rounded-xl mb-8 shadow-[4px_4px_0px_#0f172a]">
                    <button onClick={() => { setAuthMode('login'); setError(''); }} className={`flex-1 py-2.5 text-sm font-black rounded-lg transition-all ${authMode === 'login' ? 'bg-[#00c2ff] text-slate-900 border-2 border-slate-900 shadow-[2px_2px_0px_#0f172a]' : 'text-slate-500 hover:text-slate-900'}`}>Sign In</button>
                    <button onClick={() => { setAuthMode('register'); setError(''); }} className={`flex-1 py-2.5 text-sm font-black rounded-lg transition-all ${authMode === 'register' ? 'bg-[#ffcc00] text-slate-900 border-2 border-slate-900 shadow-[2px_2px_0px_#0f172a]' : 'text-slate-500 hover:text-slate-900'}`}>Create Account</button>
                </div>

                {authMode === 'login' ? (
                    <form onSubmit={handleLogin} className="space-y-5 animate-fade-in-up">
                        <div>
                            <label className="block text-xs font-black text-slate-900 mb-2 uppercase tracking-wider">User ID</label>
                            <div className="relative">
                                <User size={20} strokeWidth={2.5} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-900" />
                                <input
                                    type="text"
                                    className="doodle-input w-full bg-slate-50 rounded-xl py-3.5 pl-12 pr-4 text-sm font-bold text-slate-900 placeholder-slate-400"
                                    placeholder="e.g. John Doe"
                                    value={loginForm.id}
                                    onChange={e => setLoginForm({...loginForm, id: e.target.value})}
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-black text-slate-900 mb-2 uppercase tracking-wider">Password</label>
                            <div className="relative">
                                <Lock size={20} strokeWidth={2.5} className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-900" />
                                <input
                                    type="password"
                                    className="doodle-input w-full bg-slate-50 rounded-xl py-3.5 pl-12 pr-4 text-sm font-bold text-slate-900 placeholder-slate-400"
                                    placeholder="Enter password"
                                    value={loginForm.pass}
                                    onChange={e => setLoginForm({...loginForm, pass: e.target.value})}
                                />
                            </div>
                        </div>
                        {error && <div className="text-white text-xs flex items-center gap-1.5 font-bold bg-rose-500 p-3 rounded-xl border-3 border-slate-900 shadow-[3px_3px_0px_#0f172a]"><Activity size={16} strokeWidth={3}/> {error}</div>}
                       
                        <button type="submit" className="doodle-button w-full bg-[#8b31ff] text-white rounded-xl py-4 text-base font-black mt-6">
                            Sign In
                        </button>
                    </form>
                ) : (
                    <form onSubmit={handleRegister} className="space-y-4 animate-fade-in-up">
                        <div>
                            <label className="block text-xs font-black text-slate-900 mb-1.5 uppercase tracking-wider">Full Name</label>
                            <input
                                type="text"
                                className="doodle-input w-full bg-slate-50 rounded-xl py-3 px-4 text-sm font-bold text-slate-900"
                                placeholder="Your business or personal name"
                                value={regForm.name}
                                onChange={e => setRegForm({...regForm, name: e.target.value})}
                            />
                        </div>
                        <div>
                            <label className="block text-xs font-black text-slate-900 mb-1.5 uppercase tracking-wider">Email Address</label>
                            <input
                                type="email"
                                className="doodle-input w-full bg-slate-50 rounded-xl py-3 px-4 text-sm font-bold text-slate-900"
                                placeholder="you@example.com"
                                value={regForm.email}
                                onChange={e => setRegForm({...regForm, email: e.target.value})}
                                required
                            />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                            <div>
                                <label className="block text-xs font-black text-slate-900 mb-1.5 uppercase tracking-wider">User ID</label>
                                <input
                                    type="text"
                                    className="doodle-input w-full bg-slate-50 rounded-xl py-3 px-4 text-sm font-bold text-slate-900"
                                    placeholder="e.g. s3_store"
                                    value={regForm.id}
                                    onChange={e => setRegForm({...regForm, id: e.target.value})}
                                />
                            </div>
                            <div>
                                <label className="block text-xs font-black text-slate-900 mb-1.5 uppercase tracking-wider">Password</label>
                                <input
                                    type="password"
                                    className="doodle-input w-full bg-slate-50 rounded-xl py-3 px-4 text-sm font-bold text-slate-900"
                                    placeholder="Create password"
                                    value={regForm.pass}
                                    onChange={e => setRegForm({...regForm, pass: e.target.value})}
                                />
                            </div>
                        </div>
                        <div>
                            <label className="block text-xs font-black text-slate-900 mb-1.5 uppercase tracking-wider">Account Type</label>
                            <select
                                className="doodle-input w-full bg-slate-50 rounded-xl py-3 px-4 text-sm font-bold text-slate-900 appearance-none cursor-pointer"
                                value={regForm.role}
                                onChange={e => setRegForm({...regForm, role: e.target.value})}
                            >
                                <option value="customer">Customer</option>
                                <option value="supplier">Supplier</option>
                                <option value="logistics">Logistics Partner</option>
                                <option value="delivery">Delivery Agent</option>
                                <option value="manufacturer">Manufacturer</option>
                            </select>
                        </div>
                        {error && <div className="text-white text-xs flex items-center gap-1.5 font-bold bg-rose-500 p-3 rounded-xl border-3 border-slate-900 shadow-[3px_3px_0px_#0f172a]"><Activity size={16} strokeWidth={3}/> {error}</div>}
                        <button type="submit" className="doodle-button w-full bg-[#8b31ff] text-white rounded-xl py-4 text-base font-black mt-4">
                            Create Account ✨
                        </button>
                    </form>
                )}
            </div>
        </div>
    );
  }

  // --- MANUFACTURER DASHBOARD ---
  if (user.role === 'manufacturer') {
      const allSuppliers = allUsers.filter(u => u.role === 'supplier');

      const manufacturerLedger = ledger.filter(block => {
          if (block.index === 0) return true;
          const relatedId = block.data.relatedId || "";
          const details = block.data.details || "";
          const isMyProduct = products.some(p => p.creatorId === user.id && (p.id === relatedId || p.baseId === relatedId));
          return details.includes(user.id) || isMyProduct;
      });

      return (
          <div className="min-h-screen relative font-sans text-slate-800 z-0">
              <GlobalStyles />
              <DoodleBackground />
              <AppHeader user={user} setView={setView} logout={logout} walletBalance={liveUser?.walletBalance || 0} cartCount={0} searchQuery={searchQuery} setSearchQuery={setSearchQuery} activeCategory={activeCategory} setActiveCategory={setActiveCategory} currentView={view} />
              <BlockInspector
                  block={inspectBlock}
                  onClose={() => setInspectBlock(null)}
                  localPosition={inspectBlock ? manufacturerLedger.findIndex(b => b.index === inspectBlock.index) + 1 : null}
              />
              <AnalyticsModal />
             
              <div className="max-w-7xl mx-auto p-4 md:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10">
                  <div className="lg:col-span-2 space-y-8 animate-fade-in-up">
                      <div className="minimal-card p-6 md:p-8">
                          <div className="flex items-center gap-3 mb-6">
                              <div className="p-3 bg-[#00c2ff] text-slate-900 border-2 border-slate-900 shadow-[3px_3px_0px_#0f172a] rounded-xl transform -rotate-3"><Factory size={24} strokeWidth={2.5}/></div>
                              <h2 className="text-2xl font-black text-slate-900 tracking-tight">Add New Product</h2>
                          </div>
                          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
                              <div className="md:col-span-4">
                                  <label className="block text-xs font-black text-slate-900 uppercase tracking-wide mb-1.5">Product Name</label>
                                  <input
                                      className="doodle-input w-full bg-slate-50 rounded-xl p-3.5 text-sm font-bold text-slate-900"
                                      value={newProduct.name}
                                      onChange={e => setNewProduct({...newProduct, name: e.target.value})}
                                      placeholder="e.g. Smart Refrigerator 500L"
                                  />
                              </div>
                              <div>
                                  <label className="block text-xs font-black text-slate-900 uppercase tracking-wide mb-1.5">Stock</label>
                                  <input
                                      type="number" min="1"
                                      className="doodle-input w-full bg-slate-50 rounded-xl p-3.5 text-sm font-bold text-slate-900"
                                      value={newProduct.stock}
                                      onChange={e => setNewProduct({...newProduct, stock: e.target.value})}
                                  />
                              </div>
                              <div>
                                  <label className="block text-xs font-black text-slate-900 uppercase tracking-wide mb-1.5">Wholesale (₹)</label>
                                  <input
                                      type="number"
                                      className="doodle-input w-full bg-slate-50 rounded-xl p-3.5 text-sm font-bold text-slate-900"
                                      value={newProduct.wholesale}
                                      onChange={e => setNewProduct({...newProduct, wholesale: e.target.value})}
                                  />
                              </div>
                              <div>
                                  <label className="block text-xs font-black text-slate-900 uppercase tracking-wide mb-1.5">Retail Price (₹)</label>
                                  <input
                                      type="number"
                                      className="doodle-input w-full bg-slate-50 rounded-xl p-3.5 text-sm font-bold text-slate-900"
                                      value={newProduct.retail}
                                      onChange={e => setNewProduct({...newProduct, retail: e.target.value})}
                                  />
                              </div>
                              <div>
                                  <label className="block text-xs font-black text-slate-900 uppercase tracking-wide mb-1.5">M.R.P (₹)</label>
                                  <input
                                      type="number"
                                      className="doodle-input w-full bg-slate-50 rounded-xl p-3.5 text-sm font-bold text-slate-900"
                                      value={newProduct.mrp}
                                      onChange={e => setNewProduct({...newProduct, mrp: e.target.value})}
                                  />
                              </div>
                              <div className="md:col-span-2">
                                  <label className="block text-xs font-black text-slate-900 uppercase tracking-wide mb-1.5">Category</label>
                                  <select
                                      className="doodle-input w-full bg-slate-50 rounded-xl p-3.5 text-sm font-bold text-slate-900 appearance-none cursor-pointer"
                                      value={newProduct.category}
                                      onChange={e => setNewProduct({...newProduct, category: e.target.value})}
                                  >
                                      <option value="Electronics">Electronics</option>
                                      <option value="Home & Kitchen">Home & Kitchen</option>
                                      <option value="Fashion">Fashion</option>
                                  </select>
                              </div>
                              <div className="md:col-span-4 mt-2">
                                  <label className="block text-xs font-black text-slate-900 uppercase tracking-wide mb-3">Authorized Suppliers</label>
                                  <div className="flex gap-3 flex-wrap">
                                      {allSuppliers.length === 0 && <span className="text-slate-500 text-sm font-bold italic bg-slate-100 p-3 border-2 border-dashed border-slate-900 rounded-xl">No suppliers available.</span>}
                                      {allSuppliers.map(sup => (
                                          <label key={sup.id} className={`flex items-center gap-2 p-2.5 px-4 rounded-xl border-3 cursor-pointer transition-transform ${newProduct.authorizedSuppliers.includes(sup.id) ? 'border-slate-900 bg-[#ffcc00] text-slate-900 font-black shadow-[3px_3px_0px_#0f172a] transform -translate-y-1' : 'border-slate-300 bg-white hover:border-slate-900 text-slate-600 font-bold'}`}>
                                              <input type="checkbox" className="w-5 h-5 text-[#8b31ff] rounded border-2 border-slate-900 focus:ring-[#8b31ff]"
                                                  checked={newProduct.authorizedSuppliers.includes(sup.id)}
                                                  onChange={e => {
                                                      if (e.target.checked) setNewProduct({...newProduct, authorizedSuppliers: [...newProduct.authorizedSuppliers, sup.id]});
                                                      else setNewProduct({...newProduct, authorizedSuppliers: newProduct.authorizedSuppliers.filter(id => id !== sup.id)});
                                                  }}
                                              />
                                              {sup.name}
                                          </label>
                                      ))}
                                  </div>
                              </div>
                              <div className="md:col-span-4 flex justify-end mt-4 pt-6 border-t-3 border-slate-900 border-dashed">
                                  <button onClick={handleAddProduct} className="doodle-button bg-[#8b31ff] text-white py-3.5 px-8 rounded-xl font-black text-base flex items-center gap-2">
                                      <Plus size={20} strokeWidth={3}/> Add Product
                                  </button>
                              </div>
                          </div>
                      </div>

                      <div className="minimal-card p-6 md:p-8 bg-[#faf9f6]">
                          <h2 className="text-2xl font-black text-slate-900 tracking-tight mb-6">Your Products</h2>
                          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                              {products.filter(p => p.creatorId === user.id && p.owner === user.id).map((p, idx) => (
                                  <div
                                      key={p.id}
                                      onClick={() => setAnalyticsProduct(p)}
                                      className="doodle-card p-5 flex items-center gap-4 cursor-pointer bg-white animate-fade-in-up"
                                      style={{animationDelay: `${idx * 0.1}s`}}
                                  >
                                      <div className="absolute -top-3 -right-3 text-xs font-black text-white border-2 border-slate-900 bg-emerald-400 px-3 py-1 rounded-xl shadow-[2px_2px_0px_#0f172a] transform rotate-3">Stock: {p.stock}</div>
                                      <div className="w-20 h-20 flex items-center justify-center bg-[#ffcc00] border-3 border-slate-900 shadow-[3px_3px_0px_#0f172a] rounded-xl text-4xl group-hover:scale-105 transition-transform shrink-0 transform -rotate-2">{p.image}</div>
                                      <div className="pr-2 w-full">
                                          <div className="font-black text-lg text-slate-900 mb-1 leading-tight line-clamp-1 group-hover:text-[#8b31ff] transition-colors">{p.name}</div>
                                          <div className="text-[11px] text-slate-500 font-bold font-mono mb-2 bg-slate-100 w-fit px-1.5 rounded">ID: {p.id}</div>
                                          <div className="flex items-center justify-between mt-2">
                                              <span className="text-xl font-black text-slate-900 bg-[#00c2ff] px-2 py-0.5 border-2 border-slate-900 rounded-lg shadow-[2px_2px_0px_#0f172a]">₹{p.wholesale}</span>
                                              <span className="text-[11px] font-black text-slate-700 flex items-center gap-1 border-2 border-slate-900 bg-white px-2 py-1 rounded-lg"><Users size={14} strokeWidth={3}/> {p.authorizedSuppliers?.length || 0}</span>
                                          </div>
                                      </div>
                                  </div>
                              ))}
                          </div>
                      </div>
                  </div>
                 
                  <LedgerSidebar ledger={manufacturerLedger} fullLedger={ledger} onInspect={setInspectBlock} accentColor="#8b31ff" />
              </div>
          </div>
      );
  }

  // --- SUPPLIER DASHBOARD ---
  if (user.role === 'supplier') {
      const allLogistics = allUsers.filter(u => u.role === 'logistics');
      const procurableProducts = products.filter(p => p.authorizedSuppliers?.includes(user.id) && p.owner !== user.id);

      const supplierLedger = ledger.filter(block => {
          if (block.index === 0) return true;
          const relatedId = block.data.relatedId || "";
          const details = block.data.details || "";
          const isMyOrder = orders.some(o => o.supplierId === user.id && o.orderId === relatedId);
          const isMyProduct = products.some(p => p.owner === user.id && (p.id === relatedId || p.baseId === relatedId));
          return details.includes(user.id) || isMyOrder || isMyProduct;
      });

      return (
          <div className="min-h-screen relative font-sans text-slate-800 z-0 pb-10">
              <GlobalStyles />
              <DoodleBackground />
              <AppHeader user={user} setView={setView} logout={logout} walletBalance={liveUser?.walletBalance || 0} cartCount={0} searchQuery={searchQuery} setSearchQuery={setSearchQuery} activeCategory={activeCategory} setActiveCategory={setActiveCategory} currentView={view} />
              <BlockInspector
                  block={inspectBlock}
                  onClose={() => setInspectBlock(null)}
                  localPosition={inspectBlock ? supplierLedger.findIndex(b => b.index === inspectBlock.index) + 1 : null}
              />
              <AnalyticsModal />
             
              {editingProduct && (
                  <div className="fixed inset-0 bg-slate-900/40 backdrop-blur-md z-[100] flex items-center justify-center p-4">
                      <div className="minimal-card w-full max-w-sm overflow-hidden p-6 animate-fade-in-up">
                          <div className="flex justify-between items-center mb-6">
                              <h3 className="font-black text-slate-900 text-xl flex items-center gap-2"><Edit2 size={24} className="text-[#00c2ff]" strokeWidth={3}/> Edit Product</h3>
                              <button onClick={() => setEditingProduct(null)} className="doodle-button text-slate-900 bg-white p-1.5 rounded-full hover:bg-rose-400 hover:text-white"><X size={20} strokeWidth={3}/></button>
                          </div>
                          <div className="space-y-5">
                              <div>
                                  <label className="block text-xs font-black text-slate-900 uppercase tracking-wide mb-1.5">Product Name</label>
                                  <input type="text" className="doodle-input w-full bg-slate-50 rounded-xl p-3 text-sm font-bold"
                                      value={editForm.name} onChange={e => setEditForm({...editForm, name: e.target.value})}
                                  />
                              </div>
                              <div>
                                  <label className="block text-xs font-black text-slate-900 uppercase tracking-wide mb-1.5">Your Retail Price (₹)</label>
                                  <input type="number" className="doodle-input w-full bg-slate-50 rounded-xl p-3 text-sm font-bold"
                                      value={editForm.retail} onChange={e => setEditForm({...editForm, retail: e.target.value})}
                                  />
                                  <p className="text-[11px] font-black text-slate-500 mt-2 bg-slate-100 p-2 rounded-lg border-2 border-slate-900 w-fit">Cost: ₹{editingProduct.wholesale}</p>
                              </div>
                              <button onClick={saveProductEdit} className="doodle-button w-full bg-[#ffcc00] text-slate-900 font-black py-3.5 rounded-xl mt-4 text-base">
                                  Save Updates ✨
                              </button>
                          </div>
                      </div>
                  </div>
              )}

              <div className="max-w-7xl mx-auto p-4 md:p-8 grid grid-cols-1 lg:grid-cols-3 gap-8 relative z-10">
                  <div className="lg:col-span-2 space-y-8 animate-fade-in-up">

                      <div className="minimal-card p-6 md:p-8 bg-rose-300 relative overflow-hidden">
                          <div className="absolute inset-0 opacity-20 pointer-events-none" style={{backgroundImage: 'repeating-linear-gradient(45deg, #000 0, #000 2px, transparent 2px, transparent 8px)'}}></div>
                         
                          <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3 relative z-10">
                              <div className="bg-rose-500 text-white p-2 border-3 border-slate-900 rounded-xl shadow-[3px_3px_0px_#0f172a] transform rotate-6"><RefreshCcw size={24} strokeWidth={3}/></div>
                              Returns Processing
                          </h2>
                          <div className="space-y-4 relative z-10">
                              {orders.filter(o => o.supplierId === user.id && ['Return Requested', 'Return Picked Up', 'Return in Transit'].includes(o.status)).map(order => (
                                  <div key={order.orderId} className="border-3 border-slate-900 rounded-2xl p-5 bg-white shadow-[4px_4px_0px_#0f172a] flex flex-col sm:flex-row sm:items-center justify-between gap-4 transition-transform hover:-translate-y-1">
                                      <div>
                                          <div className="font-black text-slate-900 text-xl mb-1">
                                              {order.status === 'Return in Transit' ? 'Incoming:' : 'Return:'} <span className="text-[#8b31ff]">{order.quantity}x</span> {order.productName}
                                          </div>
                                          <div className="text-[11px] text-slate-600 mb-2 font-bold font-mono bg-slate-100 w-fit px-2 py-0.5 rounded border border-slate-300">ID: {order.orderId}</div>
                                          <div className={`text-sm font-black w-fit px-2 py-1 rounded border-2 ${order.status === 'Return in Transit' ? 'text-rose-600 bg-rose-100 border-rose-300' : 'text-amber-700 bg-amber-100 border-amber-300'}`}>
                                              {order.status === 'Return Requested' && 'Awaiting Pickup by Logistics'}
                                              {order.status === 'Return Picked Up' && 'Return Picked Up — On Its Way'}
                                              {order.status === 'Return in Transit' && `Needs Refund (₹${order.price.toLocaleString()})`}
                                          </div>
                                      </div>
                                      {order.status === 'Return in Transit' && (
                                          <button
                                              onClick={() => updateOrderStatus(order.orderId, 'Refunded', 'Supplier Warehouse')}
                                              className="doodle-button bg-rose-500 text-white px-6 py-3.5 rounded-xl font-black text-sm flex items-center justify-center gap-2"
                                          >
                                              <CheckCircle size={18} strokeWidth={3}/> Refund Customer
                                          </button>
                                      )}
                                  </div>
                              ))}
                              {orders.filter(o => o.supplierId === user.id && ['Return Requested', 'Return Picked Up', 'Return in Transit'].includes(o.status)).length === 0 && (
                                  <div className="text-center py-8 font-black text-slate-900/50 text-base bg-white/50 border-3 border-dashed border-slate-900/20 rounded-2xl">No returns currently arriving.</div>
                              )}
                          </div>
                      </div>

                      <div className="minimal-card p-6 md:p-8 relative overflow-hidden">
                          <div className="absolute top-0 right-0 w-32 h-32 bg-[#ffcc00] rounded-full filter blur-[60px] opacity-40 mix-blend-multiply"></div>
                          <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3 relative z-10">
                              <div className="bg-[#8b31ff] text-white p-2 border-3 border-slate-900 rounded-xl shadow-[3px_3px_0px_#0f172a] transform -rotate-6"><Box size={24} strokeWidth={3}/></div>
                              Procure Products
                          </h2>
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 relative z-10">
                              {procurableProducts.map((p, idx) => (
                                  <div key={p.id} className="doodle-card p-5 flex flex-col bg-white animate-fade-in-up" style={{animationDelay: `${idx * 0.1}s`}}>
                                      <div className="font-black text-slate-900 text-xl mb-1 truncate leading-tight">{p.name}</div>
                                      <div className="text-[11px] text-slate-500 font-bold font-mono mb-4 bg-slate-100 w-fit px-1.5 rounded">Mfg: {allUsers.find(u => u.id === p.creatorId)?.name || p.creatorId}</div>
                                      <div className="flex justify-between items-center mb-6">
                                          <div className="text-sm font-black text-slate-500">Cost: <span className="text-2xl text-slate-900 bg-[#ffcc00] px-2 py-0.5 border-2 border-slate-900 shadow-[2px_2px_0px_#0f172a] rounded-lg block mt-1">₹{p.wholesale}</span></div>
                                          <div className="text-xs font-black text-white bg-slate-900 px-3 py-1.5 rounded-lg border-2 border-slate-900 transform rotate-3 shadow-[2px_2px_0px_#00c2ff]">Stock: {p.stock}</div>
                                      </div>
                                      <div className="mt-auto flex items-center gap-3">
                                          <input
                                              type="number" min="1" max={p.stock}
                                              className="doodle-input w-20 bg-slate-50 rounded-xl p-3 text-center font-black text-base"
                                              value={procureQty[p.id] || 1}
                                              onChange={e => setProcureQty({...procureQty, [p.id]: parseInt(e.target.value) || ''})}
                                          />
                                          <button
                                              onClick={() => buyWholesale(p)}
                                              disabled={p.stock === 0}
                                              className="doodle-button flex-1 bg-[#8b31ff] disabled:bg-slate-300 text-white py-3 rounded-xl text-base font-black"
                                          >
                                              {p.stock === 0 ? 'Out of Stock' : 'Procure'}
                                          </button>
                                      </div>
                                      <div className="absolute -bottom-6 -right-6 text-7xl opacity-[0.03] pointer-events-none transform rotate-12">{p.image}</div>
                                  </div>
                              ))}
                              {procurableProducts.length === 0 && (
                                  <div className="col-span-2 text-center py-10 font-black text-slate-500 text-base border-3 border-dashed border-slate-300 rounded-2xl bg-slate-50">No products authorized for you yet.</div>
                              )}
                          </div>
                      </div>

                      <div className="minimal-card p-6 md:p-8 bg-[#faf9f6]">
                          <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3">
                              <div className="bg-emerald-400 text-slate-900 p-2 border-3 border-slate-900 rounded-xl shadow-[3px_3px_0px_#0f172a] transform rotate-3"><BarChart3 size={24} strokeWidth={3}/></div>
                              My Store Products
                          </h2>
                          <div className="grid grid-cols-2 sm:grid-cols-3 gap-6">
                              {products.filter(p => p.owner === user.id).map((p, idx) => (
                                  <div key={p.id} className="doodle-card p-5 text-center bg-white relative flex flex-col items-center animate-fade-in-up" style={{animationDelay: `${idx * 0.1}s`}}>
                                      {p.stock === 0 && <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-[2px] rounded-[17px] z-10 flex items-center justify-center border-3 border-rose-500"><span className="bg-rose-500 text-white text-lg font-black px-4 py-2 border-3 border-slate-900 shadow-[4px_4px_0px_#0f172a] transform -rotate-12">EMPTY</span></div>}
                                     
                                      <button
                                          onClick={(e) => { e.stopPropagation(); setEditForm({name: p.name, retail: p.retail}); setEditingProduct(p); }}
                                          className="doodle-button absolute top-3 left-3 p-2 bg-slate-100 hover:bg-[#00c2ff] text-slate-900 rounded-lg transition-colors z-20"
                                      >
                                          <Edit2 size={16} strokeWidth={3}/>
                                      </button>

                                      <div className="absolute top-3 right-3 text-xs font-black text-slate-900 bg-[#ffcc00] border-2 border-slate-900 shadow-[2px_2px_0px_#0f172a] px-2 py-1 rounded-lg">x{p.stock}</div>
                                     
                                      <div onClick={() => setAnalyticsProduct(p)} className="cursor-pointer flex flex-col items-center w-full mt-8">
                                          <div className="text-6xl mb-5 bg-slate-50 w-24 h-24 flex items-center justify-center border-3 border-slate-900 shadow-[4px_4px_0px_#0f172a] rounded-2xl transform rotate-3 hover:-rotate-3 transition-transform">{p.image}</div>
                                          <div className="font-black text-slate-900 text-base mb-2 truncate w-full hover:text-[#8b31ff] transition-colors">{p.name}</div>
                                          <div className="text-white bg-[#8b31ff] font-black text-lg px-4 py-1.5 rounded-xl border-2 border-slate-900 shadow-[3px_3px_0px_#0f172a] transform -rotate-2">₹{Number(p.retail||0).toLocaleString()}</div>
                                      </div>
                                  </div>
                              ))}
                          </div>
                      </div>

                      <div className="minimal-card p-6 md:p-8 bg-orange-100 relative overflow-hidden">
                          <div className="absolute inset-0 opacity-20 pointer-events-none" style={{backgroundImage: 'radial-gradient(#f97316 2px, transparent 2px)', backgroundSize: '20px 20px'}}></div>
                         
                          <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3 relative z-10">
                              <div className="bg-orange-500 text-white p-2 border-3 border-slate-900 rounded-xl shadow-[3px_3px_0px_#0f172a] transform -rotate-3"><Package size={24} strokeWidth={3}/></div>
                              Orders to Pack
                          </h2>
                          <div className="space-y-5 relative z-10">
                              {orders.filter(o => o.supplierId === user.id && o.status === 'Payment Locked').map((order, idx) => (
                                  <div key={order.orderId} className="doodle-card p-6 bg-white flex flex-col gap-5 animate-fade-in-up" style={{animationDelay: `${idx * 0.1}s`}}>
                                      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-5 border-b-3 border-slate-900 border-dashed">
                                          <div>
                                              <div className="font-black text-slate-900 text-2xl"><span className="text-[#8b31ff]">{order.quantity}x</span> {order.productName}</div>
                                              <div className="text-xs font-bold font-mono text-slate-500 mt-2 bg-slate-100 px-2 py-1 rounded w-fit border border-slate-300">ID: {order.orderId}</div>
                                          </div>
                                          <div className="text-sm font-black text-slate-900 bg-emerald-400 border-2 border-slate-900 shadow-[3px_3px_0px_#0f172a] px-3 py-2 rounded-xl flex items-center gap-2 transform rotate-2"><CheckCircle size={18} strokeWidth={3}/> Paid (₹{order.price.toLocaleString()})</div>
                                      </div>
                                     
                                      <div className="flex flex-col sm:flex-row gap-4 items-end">
                                          <div className="flex-1 w-full">
                                              <label className="block text-[11px] font-black text-slate-900 uppercase tracking-wide mb-2">Assign Carrier</label>
                                              <select
                                                  className="doodle-input w-full bg-slate-50 rounded-xl p-3.5 text-base font-bold appearance-none cursor-pointer"
                                                  value={orderLogistics[order.orderId] || ''}
                                                  onChange={e => setOrderLogistics({...orderLogistics, [order.orderId]: e.target.value})}
                                              >
                                                  <option value="" disabled>Select Carrier...</option>
                                                  {allLogistics.map(l => <option key={l.id} value={l.id}>{l.name}</option>)}
                                              </select>
                                          </div>
                                          <button
                                              onClick={() => updateOrderStatus(order.orderId, 'Packed', 'Supplier Warehouse', orderLogistics[order.orderId])}
                                              disabled={!orderLogistics[order.orderId]}
                                              className="doodle-button bg-[#00c2ff] disabled:bg-slate-300 disabled:shadow-none disabled:border-slate-400 text-slate-900 px-8 py-3.5 rounded-xl font-black text-base flex items-center justify-center gap-2 w-full sm:w-auto"
                                          >
                                              <CheckSquare size={20} strokeWidth={3}/> Mark Packed
                                          </button>
                                      </div>
                                  </div>
                              ))}
                              {orders.filter(o => o.supplierId === user.id && o.status === 'Payment Locked').length === 0 && (
                                  <div className="text-center py-8 font-black text-orange-900/60 text-base bg-white/60 border-3 border-dashed border-orange-900/30 rounded-2xl">No orders waiting to be packed.</div>
                              )}
                          </div>
                      </div>

                      <div className="minimal-card p-6 md:p-8">
                          <h2 className="text-2xl font-black text-slate-900 mb-6 flex items-center gap-3">
                              <div className="bg-[#f9348e] text-white p-2 border-3 border-slate-900 rounded-xl shadow-[3px_3px_0px_#0f172a] transform rotate-6"><MessageSquare size={24} strokeWidth={3}/></div>
                              Customer Messages
                          </h2>
                          <div className="space-y-6">
                              {tickets.filter(t => t.supplierId === user.id).length === 0 && (
                                  <div className="text-center py-8 font-black text-slate-400 text-base border-3 border-dashed border-slate-200 rounded-2xl">No messages from customers.</div>
                              )}
                              {tickets.filter(t => t.supplierId === user.id).map((ticket, idx) => (
                                  <div key={ticket.id} className="doodle-card p-6 bg-white relative overflow-hidden animate-fade-in-up" style={{animationDelay: `${idx * 0.1}s`}}>
                                      <div className={`absolute top-0 left-0 w-3 h-full border-r-3 border-slate-900 ${ticket.status==='Open' ? 'bg-[#ffcc00]' : 'bg-emerald-400'}`}></div>
                                      <div className="flex justify-between items-start mb-4 pl-4">
                                          <div>
                                              <div className="text-xs font-black text-slate-900 uppercase tracking-wide bg-slate-100 w-fit px-2 py-1 rounded border-2 border-slate-900 shadow-[2px_2px_0px_#0f172a] transform -rotate-2">Order: {ticket.orderId || 'General'}</div>
                                              <div className="text-[11px] text-slate-500 mt-2 font-bold font-mono">ID: {ticket.id}</div>
                                          </div>
                                          <span className={`text-[11px] font-black px-3 py-1.5 rounded-lg border-2 border-slate-900 shadow-[2px_2px_0px_#0f172a] ${ticket.status === 'Open' ? 'bg-orange-400 text-slate-900' : 'bg-emerald-400 text-slate-900'}`}>{ticket.status}</span>
                                      </div>
                                      <div className="pl-4 mb-5">
                                          <p className="text-base font-bold text-slate-900 bg-slate-50 p-4 rounded-xl border-3 border-slate-900 leading-relaxed shadow-[4px_4px_0px_rgba(15,23,42,0.1)]">"{ticket.message}"</p>
                                      </div>
                                     
                                      {ticket.status === 'Open' ? (
                                          <div className="flex flex-col sm:flex-row gap-3 pl-4">
                                              <input type="text" placeholder="Type reply..." className="doodle-input flex-1 bg-white rounded-xl px-4 py-3 text-sm font-bold"
                                                  value={replyForm[ticket.id] || ''} onChange={e => setReplyForm({...replyForm, [ticket.id]: e.target.value})}
                                              />
                                              <button onClick={() => submitReply(ticket.id)} className="doodle-button bg-[#8b31ff] text-white px-6 py-3 rounded-xl font-black text-sm flex items-center justify-center gap-2 w-full sm:w-auto"><Send size={18} strokeWidth={3}/> Reply</button>
                                          </div>
                                      ) : (
                                          <div className="pl-4">
                                              <div className="text-xs font-black text-emerald-600 mb-2 uppercase tracking-wide flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-emerald-500"></div>Your Reply:</div>
                                              <p className="text-sm font-bold text-slate-900 p-4 bg-emerald-100 border-3 border-slate-900 rounded-xl shadow-[4px_4px_0px_#0f172a]">"{ticket.reply}"</p>
                                          </div>
                                      )}
                                  </div>
                              ))}
                          </div>
                      </div>

                  </div>
                 
                  <LedgerSidebar ledger={supplierLedger} fullLedger={ledger} onInspect={setInspectBlock} accentColor="#ffcc00" />
              </div>
          </div>
      );
  }

  // --- LOGISTICS & DELIVERY DASHBOARD ---
  if (user.role === 'logistics' || user.role === 'delivery') {
      const isLogistics = user.role === 'logistics';
     
      let visibleOrders = isLogistics
          ? orders.filter(o => {
              const supUser = allUsers.find(u => u.id === o.supplierId);
              return ['Packed', 'Picked Up', 'In Transit', 'Return Requested', 'Return Picked Up', 'Return in Transit'].includes(o.status) &&
                     (o.logisticsId === user.id || supUser?.assignedLogistics === user.id);
          })
          : orders.filter(o => o.deliveryPersonId === user.id && ['Out for Delivery'].includes(o.status));

      return (
          <div className="min-h-screen relative font-sans text-slate-800 pb-20 z-0 bg-[#faf9f6]">
              <GlobalStyles />
              <DoodleBackground />
              <AppHeader user={user} setView={setView} logout={logout} walletBalance={liveUser?.walletBalance || 0} cartCount={0} searchQuery={searchQuery} setSearchQuery={setSearchQuery} activeCategory={activeCategory} setActiveCategory={setActiveCategory} currentView={view} />

              <div className="max-w-3xl mx-auto p-4 mt-8 relative z-10 animate-fade-in-up">
                   <div className="minimal-card p-8 md:p-10 relative overflow-hidden">
                        <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{backgroundImage: 'linear-gradient(#0f172a 2px, transparent 2px), linear-gradient(90deg, #0f172a 2px, transparent 2px)', backgroundSize: '40px 40px'}}></div>
                       
                        <div className="flex items-center gap-6 mb-10 border-b-4 border-slate-900 pb-8 relative z-10">
                            <div className={`text-slate-900 border-4 border-slate-900 shadow-[6px_6px_0px_#0f172a] p-5 rounded-2xl transform ${isLogistics ? 'bg-[#8b31ff] rotate-3 text-white' : 'bg-[#00c2ff] -rotate-3'}`}>
                                {isLogistics ? <Truck size={40} strokeWidth={2.5}/> : <Bike size={40} strokeWidth={2.5}/>}
                            </div>
                            <div>
                                <h1 className="text-4xl font-black text-slate-900 tracking-tighter">{isLogistics ? 'Logistics Hub' : 'Delivery App'}</h1>
                                <p className="text-slate-600 font-bold text-base mt-2">Scan, update, and drop off packages.</p>
                            </div>
                        </div>

                        <div className="space-y-8 relative z-10">
                            {visibleOrders.length === 0 ? (
                                <div className="text-center py-16 bg-white border-4 border-dashed border-slate-900 rounded-[2rem] text-slate-500 font-black text-xl shadow-[8px_8px_0px_rgba(15,23,42,0.1)]">
                                    {isLogistics ? 'No packages assigned to your network.' : 'No packages for delivery today.'}
                                </div>
                            ) : (
                                visibleOrders.map((order, idx) => (
                                    <div key={order.orderId} className="doodle-card p-6 md:p-8 bg-white overflow-hidden animate-fade-in-up" style={{animationDelay: `${idx * 0.1}s`}}>
                                        <div className={`absolute top-0 left-0 w-3 h-full border-r-3 border-slate-900 ${order.status.includes('Return') ? 'bg-rose-500' : 'bg-[#ffcc00]'}`}></div>
                                        <div className="flex flex-col sm:flex-row justify-between items-start gap-4 mb-6 pl-5">
                                            <div>
                                                <div className="text-[11px] font-black font-mono text-slate-700 mb-2 bg-[#ffcc00] border-2 border-slate-900 px-3 py-1 rounded-lg w-fit shadow-[2px_2px_0px_#0f172a] transform -rotate-1">ID: {order.orderId}</div>
                                                <div className="font-black text-2xl text-slate-900 leading-tight"><span className="text-[#8b31ff]">{order.quantity}x</span> {order.productName}</div>
                                            </div>
                                            <div className="transform rotate-2"><StatusBadge status={order.status}/></div>
                                        </div>
                                       
                                        <div className="mt-6 pl-5 pt-6 border-t-3 border-slate-900 border-dashed">
                                           
                                            {isLogistics && order.status === 'Return Requested' && (
                                                <button onClick={() => updateOrderStatus(order.orderId, 'Return Picked Up', 'Customer Address')} className="doodle-button w-full bg-rose-500 text-white py-4 rounded-xl font-black text-base flex items-center justify-center gap-3">
                                                    <RefreshCcw size={20} strokeWidth={3}/> Confirm Customer Pickup
                                                </button>
                                            )}

                                            {isLogistics && (order.status === 'Return Picked Up' || order.status === 'Return in Transit') && (
                                                <div className="flex flex-col sm:flex-row gap-4 items-end bg-slate-50 p-5 rounded-2xl border-3 border-slate-900 shadow-[4px_4px_0px_rgba(15,23,42,0.1)]">
                                                    <div className="flex-1 w-full">
                                                        <label className="block text-xs font-black text-slate-900 uppercase tracking-wide mb-2">Scan Location</label>
                                                        <select
                                                            className="doodle-input w-full bg-white rounded-xl py-3.5 px-4 text-base font-bold appearance-none cursor-pointer"
                                                            value={locationInput[order.orderId] || ''}
                                                            onChange={e => setLocationInput({...locationInput, [order.orderId]: e.target.value})}
                                                        >
                                                            <option value="" disabled>Select Hub / Warehouse...</option>
                                                            {WAREHOUSES.map(w => <option key={w} value={w}>{w}</option>)}
                                                        </select>
                                                    </div>
                                                    <button
                                                        onClick={() => updateOrderStatus(order.orderId, 'Return in Transit', locationInput[order.orderId])}
                                                        disabled={!locationInput[order.orderId]}
                                                        className="doodle-button bg-rose-500 disabled:bg-slate-300 text-white w-full sm:w-auto px-8 py-3.5 rounded-xl text-base font-black flex items-center justify-center gap-2"
                                                    >
                                                        <ScanBarcode size={20} strokeWidth={3}/> Update Transit
                                                    </button>
                                                </div>
                                            )}

                                            {isLogistics && order.status === 'Packed' && (
                                                <button onClick={() => updateOrderStatus(order.orderId, 'Picked Up', 'Supplier Dispatch Area')} className="doodle-button w-full bg-slate-900 text-white py-4 rounded-xl font-black text-base flex items-center justify-center gap-3">
                                                    <ClipboardCheck size={24} strokeWidth={3}/> Confirm Supplier Pickup
                                                </button>
                                            )}

                                            {isLogistics && (order.status === 'Picked Up' || order.status === 'In Transit') && (
                                                <div className="flex flex-col gap-5 mt-2">
                                                    <div className="text-sm font-black text-slate-900 uppercase tracking-wide border-b-2 border-slate-900 pb-2">Transit Routing Options</div>
                                                   
                                                    <div className="flex flex-col sm:flex-row gap-4 items-end bg-[#00c2ff]/10 p-5 rounded-2xl border-3 border-[#00c2ff] shadow-[4px_4px_0px_rgba(0,194,255,0.2)]">
                                                        <div className="flex-1 w-full">
                                                            <label className="block text-xs font-black text-slate-900 uppercase tracking-wide mb-2">Scan at Warehouse / Hub</label>
                                                            <select
                                                                className="doodle-input w-full bg-white rounded-xl py-3.5 px-4 text-base font-bold appearance-none cursor-pointer"
                                                                value={locationInput[order.orderId] || ''}
                                                                onChange={e => setLocationInput({...locationInput, [order.orderId]: e.target.value})}
                                                            >
                                                                <option value="" disabled>Select Hub / Warehouse...</option>
                                                                {WAREHOUSES.map(w => <option key={w} value={w}>{w}</option>)}
                                                            </select>
                                                        </div>
                                                        <button
                                                            onClick={() => updateOrderStatus(order.orderId, 'In Transit', locationInput[order.orderId])}
                                                            disabled={!locationInput[order.orderId]}
                                                            className="doodle-button bg-[#8b31ff] disabled:bg-slate-300 text-white w-full sm:w-auto px-8 py-3.5 rounded-xl text-base font-black flex items-center justify-center gap-2"
                                                        >
                                                            <MapPin size={20} strokeWidth={3}/> Update Location
                                                        </button>
                                                    </div>

                                                    <div className="flex flex-col sm:flex-row gap-4 items-end bg-[#ffcc00]/20 p-5 rounded-2xl border-3 border-slate-900 shadow-[4px_4px_0px_rgba(15,23,42,0.1)]">
                                                        <div className="flex-1 w-full">
                                                            <label className="block text-xs font-black text-slate-900 uppercase tracking-wide mb-2">Elect Delivery Man (Last Mile)</label>
                                                            <select
                                                                className="doodle-input w-full bg-white rounded-xl py-3.5 px-4 text-base font-bold appearance-none cursor-pointer"
                                                                value={deliveryAssign[order.orderId] || ''}
                                                                onChange={e => setDeliveryAssign({...deliveryAssign, [order.orderId]: e.target.value})}
                                                            >
                                                                <option value="" disabled>Select Delivery Agent...</option>
                                                                {allUsers.filter(u => u.role === 'delivery').map(d => (
                                                                    <option key={d.id} value={d.id}>{d.name} ({d.id})</option>
                                                                ))}
                                                            </select>
                                                        </div>
                                                        <button
                                                            onClick={() => updateOrderStatus(order.orderId, 'Out for Delivery', 'Local Distribution Center', null, deliveryAssign[order.orderId])}
                                                            disabled={!deliveryAssign[order.orderId]}
                                                            className="doodle-button bg-[#00c2ff] disabled:bg-slate-300 text-slate-900 w-full sm:w-auto px-8 py-3.5 rounded-xl text-base font-black flex items-center justify-center gap-2"
                                                        >
                                                            <Bike size={20} strokeWidth={3}/> Dispatch Courier
                                                        </button>
                                                    </div>
                                                </div>
                                            )}

                                            {!isLogistics && order.status === 'Out for Delivery' && (
                                                <div className="flex flex-col gap-4 bg-emerald-100 p-6 border-3 border-slate-900 rounded-2xl shadow-[6px_6px_0px_#0f172a] mt-4">
                                                    <div className="flex flex-col gap-2 mb-2">
                                                        <label className="text-sm font-black text-slate-900 uppercase tracking-wide">Last-Mile Verification</label>
                                                        <span className="text-xs text-slate-600 font-bold">Ask the customer for the 6-digit OTP sent to their email or shown in their Zenvy Dashboard.</span>
                                                    </div>
                                                   
                                                    {(() => {
                                                        const initialBlock = ledger.find(b => b.data.relatedId === order.orderId);
                                                        const fullHash = initialBlock ? initialBlock.hash : 'WAITING';
                                                       
                                                        const expectedHash = fullHash !== 'WAITING' ? fullHash.slice(-6).toUpperCase() : 'WAITIN';
                                                        const full10DigitHash = fullHash !== 'WAITING' ? fullHash.slice(-10).toUpperCase() : 'WAITING';
                                                        const isChecked = deliveryVerification[order.orderId] || false;

                                                        const currentOtp = otpInput[order.orderId] || '';
                                                        const isOtpCorrect = currentOtp.toUpperCase() === expectedHash;
                                                        const isOtpWrong = currentOtp.length === 6 && !isOtpCorrect;

                                                        return (
                                                            <>
                                                                <input
                                                                    type="text"
                                                                    maxLength="6"
                                                                    placeholder="Enter 6-Digit OTP"
                                                                    className={`doodle-input w-full rounded-xl p-4 text-center font-mono font-black text-2xl tracking-widest uppercase transition-colors ${
                                                                        isOtpCorrect ? 'bg-emerald-300 text-emerald-900 border-emerald-600' :
                                                                        isOtpWrong ? 'bg-rose-300 text-rose-900 border-rose-600' :
                                                                        'bg-white text-slate-900'
                                                                    }`}
                                                                    value={currentOtp}
                                                                    onChange={(e) => setOtpInput({...otpInput, [order.orderId]: e.target.value})}
                                                                    disabled={isOtpCorrect}
                                                                />

                                                                {isOtpCorrect && (
                                                                    <div className="mt-4 animate-fade-in-up space-y-4">
                                                                        <label className="flex items-center gap-4 cursor-pointer bg-white p-4 rounded-xl border-2 border-slate-900 shadow-[3px_3px_0px_rgba(15,23,42,0.1)] transform rotate-1 hover:rotate-0 transition-transform">
                                                                            <input
                                                                                type="checkbox"
                                                                                checked={isChecked}
                                                                                onChange={(e) => setDeliveryVerification({...deliveryVerification, [order.orderId]: e.target.checked})}
                                                                                className="w-6 h-6 text-emerald-500 rounded border-2 border-slate-900 focus:ring-emerald-500"
                                                                            />
                                                                            <span className="text-base font-black text-slate-900 uppercase tracking-wide flex items-center gap-2">
                                                                                Verify Full Hash: <span className="text-[#8b31ff] font-mono bg-slate-100 px-2 py-1 rounded border border-slate-300 tracking-widest">{full10DigitHash}</span>
                                                                            </span>
                                                                        </label>
                                                                       
                                                                        <button
                                                                            onClick={() => updateOrderStatus(order.orderId, 'Delivered', 'Customer Address')}
                                                                            disabled={!isChecked || expectedHash === 'WAITIN'}
                                                                            className="doodle-button w-full bg-emerald-500 disabled:bg-slate-300 text-slate-900 py-4 rounded-xl font-black text-xl flex items-center justify-center gap-3 mt-2"
                                                                        >
                                                                            <CheckCircle size={24} strokeWidth={3}/> Complete Delivery
                                                                        </button>
                                                                    </div>
                                                                )}
                                                            </>
                                                        );
                                                    })()}
                                                </div>
                                            )}
                                        </div>
                                    </div>
                                ))
                            )}
                        </div>
                   </div>
              </div>
          </div>
      );
  }

  // --- CUSTOMER DASHBOARD ---
  return (
      <div className="min-h-screen relative font-sans text-slate-800 pb-20 z-0 bg-[#faf9f6]">
          <GlobalStyles />
          <DoodleBackground />
          <AppHeader
              user={user} setView={setView} logout={logout}
              walletBalance={liveUser?.walletBalance || 0}
              cartCount={cart.reduce((sum, item) => sum + item.cartQuantity, 0)}
              searchQuery={searchQuery} setSearchQuery={setSearchQuery} activeCategory={activeCategory} setActiveCategory={setActiveCategory} currentView={view}
          />
         
          {checkoutModal && (
              <div className="fixed inset-0 bg-slate-900/50 backdrop-blur-md z-[100] flex items-center justify-center p-4">
                  <div className="glass-panel w-full max-w-md overflow-hidden animate-fade-in-up">
                      <div className="bg-[#ffcc00] p-6 border-b-3 border-slate-900 flex justify-between items-center">
                          <h3 className="font-black text-slate-900 text-xl flex items-center gap-2"><Lock size={20} strokeWidth={3} className="text-slate-900"/> Secure Checkout</h3>
                          <button onClick={() => setCheckoutModal(null)} className="doodle-button bg-white text-slate-900 rounded-full p-2 hover:bg-rose-400"><X size={20} strokeWidth={3}/></button>
                      </div>
                      <div className="p-6 md:p-8 bg-white rounded-b-[20px]">
                          <div className="flex gap-6 mb-8 items-center">
                              <div className="text-6xl bg-slate-100 border-3 border-slate-900 shadow-[4px_4px_0px_#0f172a] w-24 h-24 flex items-center justify-center rounded-2xl transform -rotate-3">{checkoutModal.image || "📦"}</div>
                              <div className="flex-1">
                                  <div className="font-black text-lg text-slate-900 mb-2 line-clamp-2 leading-tight">{checkoutModal.name}</div>
                                  <div className="text-3xl font-black text-[#8b31ff] mb-4">₹{Number(checkoutModal.retail || 0).toLocaleString()}</div>
                                  <div className="flex items-center justify-between border-t-2 border-slate-900 border-dashed pt-4">
                                      <span className="text-sm font-black text-slate-900 uppercase tracking-wide">Qty</span>
                                      <div className="flex items-center gap-3 bg-slate-100 p-1.5 rounded-xl border-2 border-slate-900 shadow-[2px_2px_0px_#0f172a]">
                                          <button onClick={()=>setCheckoutQuantity(Math.max(1, checkoutQuantity-1))} className="w-8 h-8 rounded-lg bg-white border-2 border-slate-900 flex items-center justify-center font-black text-slate-900 hover:bg-[#00c2ff] transition-colors">-</button>
                                          <span className="font-black w-6 text-center text-lg">{checkoutQuantity}</span>
                                          <button onClick={()=>setCheckoutQuantity(Math.min(checkoutModal.stock || 1, checkoutQuantity+1))} className="w-8 h-8 rounded-lg bg-white border-2 border-slate-900 flex items-center justify-center font-black text-slate-900 hover:bg-[#00c2ff] transition-colors">+</button>
                                      </div>
                                  </div>
                              </div>
                          </div>
                          <button onClick={confirmPayment} className="doodle-button w-full bg-emerald-400 hover:bg-emerald-500 text-slate-900 py-4 rounded-xl font-black text-xl flex justify-center items-center gap-3">
                              <CreditCard size={24} strokeWidth={3}/> Pay ₹{(Number(checkoutModal.retail || 0) * checkoutQuantity).toLocaleString()}
                          </button>
                      </div>
                  </div>
              </div>
          )}

          {view === 'cart' && (
              <div className="max-w-4xl mx-auto p-4 mt-8 relative z-10 animate-fade-in-up">
                  <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-3 tracking-tighter">Shopping Cart</h1>
                  <p className="text-slate-600 mb-10 text-base font-bold">Review your items before checkout.</p>
                 
                  {cart.length === 0 ? (
                      <div className="minimal-card p-16 text-center flex flex-col items-center border-4 border-dashed">
                          <div className="w-24 h-24 bg-slate-100 border-3 border-slate-900 shadow-[4px_4px_0px_#0f172a] rounded-full flex items-center justify-center mb-6 transform rotate-6">
                            <ShoppingCart size={40} strokeWidth={2.5} className="text-slate-400"/>
                          </div>
                          <span className="text-slate-500 font-black text-xl mb-8">Your cart is empty.</span>
                          <button onClick={() => setView('home')} className="doodle-button bg-[#8b31ff] text-white px-8 py-4 rounded-xl font-black text-lg hover:-translate-y-1">Start Shopping ✨</button>
                      </div>
                  ) : (
                      <div className="minimal-card p-6 md:p-8">
                          <div className="space-y-6">
                              {cart.map((item, idx) => (
                                  <div key={item.id} className="flex flex-col sm:flex-row sm:items-center gap-6 border-b-3 border-slate-900 border-dashed pb-6 last:border-0 last:pb-0">
                                      <div className="w-24 h-24 bg-[#ffcc00] border-3 border-slate-900 shadow-[4px_4px_0px_#0f172a] rounded-2xl flex items-center justify-center text-5xl shrink-0 transform -rotate-2">{item.image}</div>
                                      <div className="flex-1">
                                          <h3 className="font-black text-xl text-slate-900 leading-tight mb-2">{item.name}</h3>
                                          <div className="text-slate-600 font-black bg-slate-100 px-3 py-1 rounded-lg border-2 border-slate-900 w-fit shadow-[2px_2px_0px_#0f172a]">₹{item.retail.toLocaleString()}</div>
                                      </div>
                                      <div className="flex items-center justify-between sm:justify-end gap-6 sm:gap-8 mt-4 sm:mt-0">
                                          <div className="flex items-center gap-3 bg-slate-50 p-2 rounded-xl border-2 border-slate-900 shadow-[3px_3px_0px_#0f172a]">
                                              <button onClick={() => updateCartQty(item.id, -1)} className="w-8 h-8 rounded-lg bg-white border-2 border-slate-900 flex items-center justify-center font-black text-slate-900 hover:bg-[#ffcc00]">-</button>
                                              <span className="font-black w-6 text-center text-lg">{item.cartQuantity}</span>
                                              <button onClick={() => updateCartQty(item.id, 1)} className="w-8 h-8 rounded-lg bg-white border-2 border-slate-900 flex items-center justify-center font-black text-slate-900 hover:bg-[#ffcc00]">+</button>
                                          </div>
                                          <div className="font-black text-2xl text-[#8b31ff] w-28 text-right">₹{(item.retail * item.cartQuantity).toLocaleString()}</div>
                                          <button onClick={() => removeFromCart(item.id)} className="doodle-button text-rose-600 bg-rose-100 p-3 rounded-xl hover:bg-rose-500 hover:text-white transition-colors"><X size={20} strokeWidth={3}/></button>
                                      </div>
                                  </div>
                              ))}
                          </div>
                          <div className="mt-10 flex flex-col sm:flex-row justify-between items-center gap-6 bg-[#00c2ff]/10 p-8 rounded-2xl border-3 border-slate-900 shadow-[6px_6px_0px_#0f172a]">
                              <div>
                                  <div className="text-slate-700 font-black text-sm uppercase tracking-wider mb-1">Total Amount</div>
                                  <div className="text-4xl font-black text-slate-900">₹{cart.reduce((sum, item) => sum + (item.retail * item.cartQuantity), 0).toLocaleString()}</div>
                              </div>
                              <button onClick={confirmCartPayment} className="doodle-button w-full sm:w-auto bg-emerald-400 hover:bg-emerald-500 text-slate-900 py-4 px-10 rounded-xl font-black text-xl flex items-center justify-center gap-3">
                                  Checkout All <ArrowRight size={24} strokeWidth={3}/>
                              </button>
                          </div>
                      </div>
                  )}
              </div>
          )}

          {view === 'home' && (
              <div className="max-w-[1400px] mx-auto px-4 md:px-8 relative z-10 animate-fade-in-up">
                  <div className="relative rounded-[2rem] overflow-hidden mt-8 mb-16 border-4 border-slate-900 shadow-[10px_10px_0px_#0f172a] flex items-center min-h-[350px] md:min-h-[450px] bg-[#8b31ff]">
                      <div className="absolute inset-0 opacity-[0.15]" style={{backgroundImage: 'radial-gradient(#fff 3px, transparent 3px)', backgroundSize: '30px 30px'}}></div>
                     
                      <div className="absolute top-10 right-[15%] w-24 h-24 md:w-32 md:h-32 shape-sphere animate-float-doodle z-20"></div>
                      <div className="absolute bottom-16 right-[5%] w-40 h-16 md:w-56 md:h-20 shape-pill animate-float-reverse z-20" style={{animationDelay: '1s'}}></div>
                      <svg className="absolute top-[30%] right-[30%] w-20 h-20 animate-wiggle opacity-80 text-[#ffcc00] z-20" viewBox="0 0 100 100" fill="currentColor">
                          <polygon points="50,15 61,35 82,35 65,50 71,71 50,60 29,71 35,50 18,35 39,35" stroke="#0f172a" strokeWidth="4" strokeLinejoin="round"/>
                      </svg>

                      <div className="glass-panel relative z-30 m-8 md:m-16 p-8 md:p-12 max-w-2xl text-slate-900">
                          <div className="inline-flex items-center gap-2 bg-[#ffcc00] border-2 border-slate-900 px-4 py-1.5 rounded-full text-sm font-black mb-6 shadow-[3px_3px_0px_#0f172a] transform -rotate-2">
                              <Zap size={16} strokeWidth={3}/> Fast Delivery
                          </div>
                          <h1 className="text-4xl md:text-6xl font-black leading-tight mb-6 tracking-tighter drop-shadow-sm">
                              Shop Smart.<br/>Track Real-Time.
                          </h1>
                          <p className="text-base md:text-lg text-slate-800 font-bold mb-8 max-w-md leading-relaxed">Experience e-commerce powered by blockchain ledger technology for verified authentic products.</p>
                          <button onClick={() => {document.getElementById('catalog').scrollIntoView({behavior: 'smooth'})}} className="doodle-button bg-white text-slate-900 px-8 py-4 rounded-xl font-black text-lg flex items-center gap-3 w-fit transform hover:translate-x-1">
                              Start Shopping <ArrowRight size={20} strokeWidth={3}/>
                          </button>
                      </div>
                  </div>
                 
                  <div id="catalog" className="flex flex-col sm:flex-row justify-between sm:items-end mb-8 gap-4 pl-2 border-l-8 border-[#00c2ff]">
                      <h2 className="text-3xl md:text-4xl font-black text-slate-900 tracking-tight">
                          {searchQuery ? `Search: "${searchQuery}"` : (activeCategory === 'All' ? 'Trending Products' : activeCategory)}
                      </h2>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
                      {products.filter(p => {
                          const ownerUser = allUsers.find(u => u.id === p.owner);
                          return ownerUser?.role === 'supplier';
                      }).filter(p => {
                          if (searchQuery) {
                              return p.name.toLowerCase().includes(searchQuery.toLowerCase());
                          } else if (activeCategory !== 'All') {
                              if (activeCategory === 'Best Sellers') {
                                  const salesCount = orders.filter(o => o.productId === p.id).reduce((sum, o) => sum + o.quantity, 0);
                                  return p.rating >= 4.8 || salesCount > 0;
                              }
                              if (activeCategory === 'New Arrivals') return p.category?.includes('New Arrivals');
                              return p.category?.includes(activeCategory);
                          }
                          return true;
                      }).map((p, idx) => (
                          <div key={p.id} className={`doodle-card flex flex-col p-5 relative animate-fade-in-up bg-white ${p.stock === 0 ? 'opacity-80 filter grayscale-[0.3]' : ''}`} style={{animationDelay: `${idx * 0.05}s`}}>
                              {p.rating > 4.5 && p.stock > 0 && <div className="absolute top-3 left-3 bg-[#ffcc00] text-slate-900 text-xs font-black px-3 py-1.5 rounded-lg border-2 border-slate-900 shadow-[2px_2px_0px_#0f172a] z-10 flex items-center gap-1.5 transform -rotate-3"><TrendingUp size={14} strokeWidth={3}/> HOT</div>}
                              {p.stock === 0 && <div className="absolute top-3 right-3 bg-rose-500 text-white text-xs font-black px-3 py-1.5 rounded-lg border-2 border-slate-900 shadow-[2px_2px_0px_#0f172a] z-10 transform rotate-3">Sold Out</div>}
                             
                              <div className="h-56 flex items-center justify-center text-7xl bg-[#faf9f6] border-3 border-slate-900 rounded-xl mb-5 relative overflow-hidden group hover:bg-[#00c2ff]/10 transition-colors shadow-inner">
                                  <span className="transform transition-transform duration-300 hover:scale-125 hover:rotate-6">{p.image}</span>
                              </div>
                              <h3 className="font-black text-xl text-slate-900 mb-2 line-clamp-2 leading-tight pr-2">{p.name}</h3>
                             
                              <div className="flex flex-col gap-2 mb-4">
                                  <div className="text-xs text-slate-600 font-black flex items-center gap-1.5 bg-slate-100 w-fit px-2 py-1 rounded-md border border-slate-300">
                                      <Factory size={14} strokeWidth={2.5}/> Mfg: {allUsers.find(u => u.id === p.creatorId)?.name || 'Unknown Mfg'}
                                  </div>
                                  <div className="text-xs text-slate-600 font-black flex items-center gap-1.5 bg-slate-100 w-fit px-2 py-1 rounded-md border border-slate-300">
                                      <Store size={14} strokeWidth={2.5}/> Seller: {allUsers.find(u => u.id === p.owner)?.name || 'Zenvy Retail'}
                                  </div>
                              </div>
                             
                              <div className="flex items-center text-[#ffcc00] text-sm mb-5 drop-shadow-sm">
                                  {[...Array(5)].map((_, i) => <Star key={i} size={16} fill={i < Math.floor(p.rating || 4.5) ? "currentColor" : "none"} className={i < Math.floor(p.rating || 4.5) ? "text-[#ffcc00]" : "text-slate-300"} strokeWidth={i < Math.floor(p.rating || 4.5) ? 1.5 : 2.5}/>)}
                                  <span className="text-slate-500 font-bold ml-2">({p.reviews || Math.floor(Math.random()*100)+20})</span>
                              </div>

                              <div className="flex flex-col mb-6 mt-auto">
                                  <span className="text-3xl font-black text-slate-900 tracking-tight">₹{Number(p.retail||0).toLocaleString()}</span>
                                  <div className="flex justify-between items-center mt-1">
                                      <div className="text-xs text-slate-500 font-bold">
                                          M.R.P: <span className="line-through decoration-rose-500 decoration-2">₹{p.mrp ? Number(p.mrp).toLocaleString() : (Number(p.retail||0) * 1.2).toLocaleString()}</span>
                                      </div>
                                      {p.stock > 0 && p.stock < 10 && <div className="text-[10px] font-black text-rose-600 bg-rose-100 px-2 py-1 rounded-md border-2 border-rose-300">{p.stock} Left!</div>}
                                  </div>
                              </div>

                              <div className="flex gap-3">
                                  <button disabled={p.stock === 0} onClick={() => addToCart(p)} className={`doodle-button w-14 h-12 rounded-xl flex items-center justify-center transition-colors ${p.stock === 0 ? 'bg-slate-100 text-slate-400 border-slate-300 shadow-none' : 'bg-[#ffcc00] text-slate-900'}`}>
                                      <ShoppingCart size={20} strokeWidth={2.5}/>
                                  </button>
                                  <button disabled={p.stock === 0} onClick={() => openCheckout(p)} className={`doodle-button flex-1 rounded-xl text-base font-black transition-all flex justify-center items-center ${p.stock === 0 ? 'bg-slate-100 text-slate-400 border-slate-300 shadow-none' : 'bg-[#00c2ff] text-slate-900'}`}>
                                      Buy Now
                                  </button>
                              </div>
                          </div>
                      ))}
                      {products.filter(p => {
                          const ownerUser = allUsers.find(u => u.id === p.owner);
                          return ownerUser?.role === 'supplier';
                      }).filter(p => {
                          if (searchQuery) {
                              return p.name.toLowerCase().includes(searchQuery.toLowerCase());
                          } else if (activeCategory !== 'All') {
                              if (activeCategory === 'Best Sellers') {
                                  const salesCount = orders.filter(o => o.productId === p.id).reduce((sum, o) => sum + o.quantity, 0);
                                  return p.rating >= 4.8 || salesCount > 0;
                              }
                              if (activeCategory === 'New Arrivals') return p.category?.includes('New Arrivals');
                              return p.category?.includes(activeCategory);
                          }
                          return true;
                      }).length === 0 && (
                          <div className="col-span-full py-24 flex flex-col items-center justify-center text-slate-500 bg-white border-4 border-dashed border-slate-900 rounded-[2rem] shadow-[6px_6px_0px_rgba(15,23,42,0.1)]">
                              <Package size={64} strokeWidth={2} className="mb-6 text-slate-300 transform -rotate-12"/>
                              <span className="font-black text-2xl">No products found.</span>
                              <p className="font-bold text-slate-400 mt-2">Try searching for something else!</p>
                          </div>
                      )}
                  </div>
              </div>
          )}

          {view === 'orders' && (
              <div className="max-w-4xl mx-auto p-4 mt-8 relative z-10 animate-fade-in-up">
                  <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-3 tracking-tighter">My Orders</h1>
                  <p className="text-slate-600 mb-10 text-base font-bold">Track your deliveries in real-time.</p>
                 
                  <div className="space-y-8 mt-6">
                      {orders.filter(o => o.customerId === user.id).length === 0 && (
                          <div className="minimal-card p-16 text-center flex flex-col items-center border-4 border-dashed">
                              <div className="w-24 h-24 bg-slate-100 border-3 border-slate-900 shadow-[4px_4px_0px_#0f172a] rounded-full flex items-center justify-center mb-6 transform -rotate-6">
                                <Package size={40} strokeWidth={2.5} className="text-slate-400"/>
                              </div>
                              <span className="text-slate-500 font-black text-xl">You haven't placed any orders yet.</span>
                          </div>
                      )}
                     
                      {orders.filter(o => o.customerId === user.id).map((order, idx) => (
                          <div key={order.orderId} className="doodle-card overflow-hidden bg-white animate-fade-in-up" style={{animationDelay: `${idx * 0.1}s`}}>
                              <div className="bg-[#8b31ff] p-5 md:px-8 border-b-3 border-slate-900 flex flex-wrap justify-between gap-y-4 text-white">
                                  <div className="flex flex-wrap gap-8">
                                      <div className="flex flex-col gap-1">
                                          <span className="font-black text-white/70 uppercase text-[10px] tracking-wider">Order Date</span>
                                          <span className="font-black text-sm">{new Date(order.history[0]?.time || Date.now()).toLocaleDateString('en-IN', {day:'numeric', month:'short', year:'numeric'})}</span>
                                      </div>
                                      <div className="flex flex-col gap-1">
                                          <span className="font-black text-white/70 uppercase text-[10px] tracking-wider">Total Amount</span>
                                          <span className="font-black text-sm bg-white text-slate-900 px-2 py-0.5 rounded border-2 border-slate-900 shadow-[2px_2px_0px_#0f172a] transform -rotate-2">₹{order.price.toLocaleString()}</span>
                                      </div>
                                      <div className="flex flex-col gap-1">
                                          <span className="font-black text-white/70 uppercase text-[10px] tracking-wider">Seller</span>
                                          <span className="font-bold text-sm flex items-center gap-1.5">
                                              <Store size={14} strokeWidth={2.5}/>
                                              {allUsers.find(u => u.id === order.supplierId)?.name || 'Zenvy'}
                                          </span>
                                      </div>
                                  </div>
                                  <div className="flex flex-col text-right gap-1 ml-auto">
                                      <span className="font-black text-white/70 uppercase text-[10px] tracking-wider">Order #</span>
                                      <span className="font-black font-mono text-sm">{order.orderId}</span>
                                  </div>
                              </div>
                             
                              <div className="p-6 md:p-8">
                                  <div className="flex flex-col sm:flex-row sm:items-center gap-6 mb-8">
                                      <div className="w-24 h-24 bg-[#ffcc00] border-3 border-slate-900 shadow-[4px_4px_0px_#0f172a] rounded-2xl flex items-center justify-center text-5xl shrink-0 transform rotate-2">
                                          {products.find(p => p.id === order.productId)?.image || "📦"}
                                      </div>
                                      <div>
                                          <h3 className="font-black text-2xl text-slate-900 mb-3">{order.quantity}x {order.productName}</h3>
                                          <div className="flex items-center gap-4">
                                              <StatusBadge status={order.status} />
                                          </div>
                                         
                                          {order.status === 'Out for Delivery' && (() => {
                                              const initialBlock = ledger.find(b => b.data.relatedId === order.orderId);
                                              const initialHash = initialBlock ? initialBlock.hash : 'WAITING';
                                              const otp = initialHash !== 'WAITING' ? initialHash.slice(-6).toUpperCase() : '------';
                                             
                                              return (
                                                  <div className="mt-4 bg-[#ffcc00]/20 p-4 rounded-xl border-2 border-[#ffcc00] inline-block">
                                                      <span className="text-xs font-black text-slate-700 uppercase tracking-wide block mb-1">Give this OTP to your delivery agent:</span>
                                                      <span className="text-2xl font-mono font-black text-slate-900 tracking-widest bg-white px-4 py-1 rounded-lg border-2 border-slate-900 shadow-[3px_3px_0px_#0f172a]">{otp}</span>
                                                  </div>
                                              );
                                          })()}

                                          {['Funds Released', 'Delivered'].includes(order.status) && (
                                              <button
                                                  onClick={() => {
                                                      if(window.confirm("Are you sure you want to return this item?")) {
                                                          updateOrderStatus(order.orderId, 'Return Requested', 'Customer Address');
                                                      }
                                                  }}
                                                  className="doodle-button mt-4 px-5 py-2 bg-rose-100 text-rose-600 rounded-xl text-sm font-black hover:bg-rose-500 hover:text-white transition-colors flex items-center gap-2"
                                              >
                                                  <RefreshCcw size={16} strokeWidth={3}/> Request Return
                                              </button>
                                          )}
                                      </div>
                                  </div>

                                  <div className="bg-[#faf9f6] rounded-2xl p-6 md:p-8 border-3 border-slate-900 shadow-inner relative overflow-hidden">
                                      <div className="absolute top-0 right-0 w-32 h-32 bg-[#00c2ff] rounded-full filter blur-[60px] opacity-20 pointer-events-none"></div>
                                      <h4 className="font-black text-slate-900 mb-6 text-lg flex items-center gap-2 relative z-10"><Map size={20} strokeWidth={3} className="text-[#8b31ff]"/> Tracking History</h4>
                                      <div className="relative z-10">
                                          <TrackingTimeline history={order.history} />
                                      </div>
                                  </div>
                              </div>
                          </div>
                      ))}
                  </div>
              </div>
          )}

          {view === 'support' && (
              <div className="max-w-4xl mx-auto p-4 mt-8 relative z-10 animate-fade-in-up">
                  <div className="text-center mb-12">
                      <div className="inline-block relative">
                          <h1 className="text-4xl md:text-5xl font-black text-slate-900 mb-4 tracking-tighter">Help & Support</h1>
                          <svg className="absolute -bottom-4 -right-8 w-16 h-16 animate-wiggle text-[#f9348e] -z-10" viewBox="0 0 100 100" fill="none" stroke="currentColor" strokeWidth="6" strokeLinecap="round" strokeLinejoin="round"><path d="M50 10 L60 40 L90 50 L60 60 L50 90 L40 60 L10 50 L40 40 Z" /></svg>
                      </div>
                      <p className="text-slate-600 text-base font-bold">We're here to help you with your orders and questions.</p>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
                      <div className="doodle-card p-8 text-center bg-white transform hover:-translate-y-2">
                          <div className="w-16 h-16 bg-[#00c2ff] border-3 border-slate-900 shadow-[4px_4px_0px_#0f172a] text-slate-900 rounded-2xl flex items-center justify-center mx-auto mb-5 transform rotate-3"><HelpCircle size={32} strokeWidth={2.5}/></div>
                          <h3 className="font-black text-slate-900 mb-2 text-lg">FAQs</h3>
                          <p className="text-slate-600 font-bold text-sm">Quick answers to common queries.</p>
                      </div>
                      <div className="doodle-card p-8 text-center bg-white transform hover:-translate-y-2">
                          <div className="w-16 h-16 bg-[#ffcc00] border-3 border-slate-900 shadow-[4px_4px_0px_#0f172a] text-slate-900 rounded-2xl flex items-center justify-center mx-auto mb-5 transform -rotate-3"><MessageSquare size={32} strokeWidth={2.5}/></div>
                          <h3 className="font-black text-slate-900 mb-2 text-lg">Message Seller</h3>
                          <p className="text-slate-600 font-bold text-sm">Directly contact product suppliers.</p>
                      </div>
                      <div className="doodle-card p-8 text-center bg-white transform hover:-translate-y-2">
                          <div className="w-16 h-16 bg-[#8b31ff] border-3 border-slate-900 shadow-[4px_4px_0px_#0f172a] text-white rounded-2xl flex items-center justify-center mx-auto mb-5 transform rotate-6"><Phone size={32} strokeWidth={2.5}/></div>
                          <h3 className="font-black text-slate-900 mb-2 text-lg">Call Us</h3>
                          <p className="text-slate-600 font-bold text-sm">1-800-ZENVY-HELP</p>
                      </div>
                  </div>

                  <div className="minimal-card overflow-hidden flex flex-col md:flex-row bg-white">
                      <div className="p-8 md:p-10 md:w-1/2 bg-[#faf9f6] border-b-3 md:border-b-0 md:border-r-3 border-slate-900">
                          <h2 className="text-2xl font-black text-slate-900 mb-8">Common Questions</h2>
                          <div className="space-y-8">
                              <div className="bg-white p-5 rounded-xl border-2 border-slate-900 shadow-[4px_4px_0px_rgba(15,23,42,0.1)]">
                                  <h4 className="font-black text-slate-900 mb-2 text-base flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-[#f9348e]"></div> How do returns work?</h4>
                                  <p className="text-sm font-bold text-slate-600 leading-relaxed">Once an order is delivered, you have the option to request a return from your Orders page. A pickup will be arranged and you'll be refunded upon receipt.</p>
                              </div>
                              <div className="bg-white p-5 rounded-xl border-2 border-slate-900 shadow-[4px_4px_0px_rgba(15,23,42,0.1)]">
                                  <h4 className="font-black text-slate-900 mb-2 text-base flex items-center gap-2"><div className="w-2 h-2 rounded-full bg-[#00c2ff]"></div> Is my payment secure?</h4>
                                  <p className="text-sm font-bold text-slate-600 leading-relaxed">Yes, your payments are securely held in escrow and are only released to the seller once the delivery agent confirms successful delivery.</p>
                              </div>
                          </div>
                      </div>
                      <div className="p-8 md:p-10 md:w-1/2 flex flex-col">
                          <h2 className="text-2xl font-black text-slate-900 mb-8">Send a Message</h2>
                          <div className="space-y-5">
                              <div>
                                  <label className="block text-xs font-black text-slate-900 mb-2 uppercase tracking-wide">Related Order (Optional)</label>
                                  <select className="doodle-input w-full bg-slate-50 rounded-xl p-3.5 text-sm font-bold appearance-none cursor-pointer"
                                      value={ticketForm.orderId} onChange={e => setTicketForm({...ticketForm, orderId: e.target.value})}
                                  >
                                      <option value="">General Question</option>
                                      {orders.filter(o => o.customerId === user.id).map(o => (
                                          <option key={o.orderId} value={o.orderId}>{o.orderId} - {o.productName}</option>
                                      ))}
                                  </select>
                              </div>
                              <div>
                                  <label className="block text-xs font-black text-slate-900 mb-2 uppercase tracking-wide">Message</label>
                                  <textarea rows="4" placeholder="How can we assist you?" className="doodle-input w-full bg-slate-50 rounded-xl p-3.5 text-sm font-bold resize-none"
                                      value={ticketForm.message} onChange={e => setTicketForm({...ticketForm, message: e.target.value})}
                                  ></textarea>
                              </div>
                              <button onClick={submitTicket} className="doodle-button bg-[#8b31ff] text-white font-black py-4 px-6 rounded-xl w-full mt-2 text-base">Send Message 🚀</button>
                          </div>
                      </div>
                  </div>

                  {tickets.filter(t => t.customerId === user.id).length > 0 && (
                      <div className="mt-16">
                          <h2 className="text-3xl font-black text-slate-900 mb-8">My Support Tickets</h2>
                          <div className="space-y-6">
                              {tickets.filter(t => t.customerId === user.id).map((ticket, idx) => (
                                  <div key={ticket.id} className="doodle-card p-6 md:p-8 bg-white relative overflow-hidden animate-fade-in-up" style={{animationDelay: `${idx * 0.1}s`}}>
                                      <div className={`absolute top-0 left-0 w-3 h-full border-r-3 border-slate-900 ${ticket.status==='Open' ? 'bg-[#ffcc00]' : 'bg-emerald-400'}`}></div>
                                      <div className="flex justify-between items-start mb-5 pl-4">
                                          <div>
                                              <div className="font-black text-slate-900 text-base bg-slate-100 px-3 py-1 rounded-lg border-2 border-slate-900 w-fit shadow-[2px_2px_0px_#0f172a] transform -rotate-1">Order: {ticket.orderId || 'General Inquiry'}</div>
                                              <div className="text-[11px] text-slate-500 mt-2 font-bold font-mono">Ticket ID: {ticket.id}</div>
                                          </div>
                                          <span className={`text-[11px] font-black px-3 py-1.5 rounded-lg border-2 border-slate-900 shadow-[2px_2px_0px_#0f172a] transform rotate-2 ${ticket.status === 'Open' ? 'bg-[#ffcc00] text-slate-900' : 'bg-emerald-400 text-slate-900'}`}>{ticket.status}</span>
                                      </div>
                                      <div className="mb-2 pl-4">
                                          <p className="text-base font-bold text-slate-900 bg-slate-50 p-5 rounded-xl border-3 border-slate-900 shadow-[4px_4px_0px_rgba(15,23,42,0.1)]">"{ticket.message}"</p>
                                         
                                          {ticket.reply && (
                                              <div className="mt-6 ml-4">
                                                  <div className="text-xs font-black text-[#8b31ff] mb-2 uppercase tracking-wide flex items-center gap-2"><CheckCircle size={16} strokeWidth={3}/> Support Reply:</div>
                                                  <p className="text-base font-bold text-slate-900 bg-[#8b31ff]/10 p-5 rounded-xl border-3 border-[#8b31ff] shadow-[4px_4px_0px_rgba(139,49,255,0.2)] transform -rotate-1">"{ticket.reply}"</p>
                                              </div>
                                          )}
                                      </div>
                                  </div>
                              ))}
                          </div>
                      </div>
                  )}
              </div>
          )}
      </div>
  );
}
