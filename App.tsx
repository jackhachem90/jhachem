
import React, { useState, useEffect, useCallback } from 'react';
import { Mail, Shield, Globe, Layout, Users, Play, Activity, LayoutDashboard } from 'lucide-react';
import { Tab, SMTPServer, ProxyServer, Recipient, LogEntry, TrackingEntry } from './types';
import DashboardTab from './components/DashboardTab';
import SMTPTab from './components/SMTPTab';
import ProxyTab from './components/ProxyTab';
import TemplateTab from './components/TemplateTab';
import RecipientsTab from './components/RecipientsTab';
import TrackingTab from './components/TrackingTab';
import SendTab from './components/SendTab';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<Tab>(Tab.DASHBOARD);
  const [smtpServers, setSmtpServers] = useState<SMTPServer[]>([]);
  const [proxies, setProxies] = useState<ProxyServer[]>([]);
  const [recipients, setRecipients] = useState<Recipient[]>([]);
  const [trackingEntries, setTrackingEntries] = useState<TrackingEntry[]>([]);
  const [rotationInterval, setRotationInterval] = useState<number>(1);
  const [messageType, setMessageType] = useState<'html' | 'text'>('html');
  const [template, setTemplate] = useState<string>(`<!DOCTYPE html>\n<html>\n<body>\n<h1>Hello {{name}}!</h1>\n{{tracking_pixel}}\n</body>\n</html>`);
  const [textTemplate, setTextTemplate] = useState<string>(`Hello {{name}},\nThis is a plain text version of our email.`);
  const [subject, setSubject] = useState('Welcome to Hachimi MassMail Pro');
  const [trackingUrl, setTrackingUrl] = useState('');
  const [isSending, setIsSending] = useState(false);
  const [logs, setLogs] = useState<LogEntry[]>([]);

  const recordOpen = useCallback((email: string) => {
    const locations = ['Morocco', 'Saudi Arabia', 'Egypt', 'USA', 'France', 'UAE'];
    const newEntry: TrackingEntry = {
      id: Math.random().toString(36).substr(2, 9).toUpperCase(),
      email: email,
      ip: `${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}.${Math.floor(Math.random()*255)}`,
      timestamp: new Date().toLocaleString(),
      userAgent: 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) Chrome/120.0.0.0',
      location: locations[Math.floor(Math.random() * locations.length)]
    };
    setTrackingEntries(prev => [newEntry, ...prev]);
  }, []);

  const addLog = useCallback((message: string, type: 'info' | 'success' | 'error' | 'protocol' = 'info') => {
    setLogs(prev => [{ timestamp: new Date().toLocaleTimeString(), message, type }, ...prev].slice(0, 100));
  }, []);

  // Persistence Engine
  useEffect(() => {
    const load = (key: string) => localStorage.getItem(key);
    const smtp = load('h_smtp'); if(smtp) setSmtpServers(JSON.parse(smtp));
    const proxy = load('h_proxy'); if(proxy) setProxies(JSON.parse(proxy));
    const recs = load('h_recs'); if(recs) setRecipients(JSON.parse(recs));
    const track = load('h_track'); if(track) setTrackingEntries(JSON.parse(track));
    const temp = load('h_temp'); if(temp) setTemplate(temp);
    const textTemp = load('h_text_temp'); if(textTemp) setTextTemplate(textTemp);
    const sub = load('h_sub'); if(sub) setSubject(sub);
    const mType = load('h_mtype'); if(mType) setMessageType(mType as any);
    const rot = load('h_rot'); if(rot) setRotationInterval(parseInt(rot));
    const tUrl = load('h_turl'); if(tUrl) setTrackingUrl(tUrl);
  }, []);

  useEffect(() => {
    const save = (key: string, val: any) => localStorage.setItem(key, typeof val === 'string' ? val : JSON.stringify(val));
    save('h_smtp', smtpServers);
    save('h_proxy', proxies);
    save('h_recs', recipients);
    save('h_track', trackingEntries);
    save('h_temp', template);
    save('h_text_temp', textTemplate);
    save('h_sub', subject);
    save('h_mtype', messageType);
    save('h_rot', rotationInterval);
    save('h_turl', trackingUrl);
  }, [smtpServers, proxies, recipients, trackingEntries, template, textTemplate, subject, messageType, rotationInterval, trackingUrl]);

  const navItems = [
    { id: Tab.DASHBOARD, icon: <LayoutDashboard size={18} />, label: 'Dashboard' },
    { id: Tab.SMTP, icon: <Shield size={18} />, label: 'SMTP' },
    { id: Tab.PROXY, icon: <Globe size={18} />, label: 'Proxies' },
    { id: Tab.TEMPLATE, icon: <Layout size={18} />, label: 'Template' },
    { id: Tab.RECIPIENTS, icon: <Users size={18} />, label: 'Recipients' },
    { id: Tab.TRACKING, icon: <Activity size={18} />, label: 'Tracking' },
    { id: Tab.SEND, icon: <Play size={18} />, label: 'Send' },
  ];

  return (
    <div className="flex flex-col h-screen overflow-hidden bg-[#171a21]">
      <header className="bg-[#2a2e37] border-b border-[#1e2128] p-4 flex justify-between items-center shadow-lg">
        <div className="flex items-center gap-3">
          <div className="bg-[#4a90e2] p-2 rounded-lg"><Mail className="text-white" /></div>
          <div>
            <h1 className="text-xl font-bold tracking-tight uppercase">HACHIMI <span className="text-[#4a90e2]">PRO</span></h1>
            <p className="text-[10px] text-gray-400 font-bold tracking-[0.2em]">PRECISION ENGINE</p>
          </div>
        </div>
        <div className="flex gap-4 items-center">
            <div className="bg-[#1e2128] px-4 py-2 rounded border border-gray-700 flex items-center gap-3">
               <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
               <span className="text-[10px] font-bold uppercase tracking-widest text-gray-400">Autosave Enabled</span>
            </div>
        </div>
      </header>

      <nav className="bg-[#171a21] border-b border-[#1e2128] flex overflow-x-auto no-scrollbar">
        {navItems.map((item) => (
          <button
            key={item.id}
            onClick={() => setActiveTab(item.id)}
            className={`px-6 py-4 flex items-center gap-2 transition-all border-b-2 font-bold text-xs uppercase tracking-wider shrink-0
              ${activeTab === item.id ? 'bg-[#1e2128] border-[#4a90e2] text-white' : 'border-transparent text-gray-500 hover:text-white hover:bg-[#1e2128]'}`}
          >
            {item.icon}
            {item.label}
          </button>
        ))}
      </nav>

      <main className="flex-1 overflow-auto p-6">
        <div className="max-w-7xl mx-auto">
          {activeTab === Tab.DASHBOARD && <DashboardTab smtpServers={smtpServers} proxies={proxies} recipients={recipients} trackingEntries={trackingEntries} logs={logs} />}
          {activeTab === Tab.SMTP && <SMTPTab servers={smtpServers} onUpdate={setSmtpServers} addLog={addLog} />}
          {activeTab === Tab.PROXY && <ProxyTab proxies={proxies} onUpdate={setProxies} />}
          {activeTab === Tab.TEMPLATE && (
            <TemplateTab 
              template={template} onUpdate={setTemplate} 
              textTemplate={textTemplate} onTextUpdate={setTextTemplate}
              messageType={messageType} onTypeUpdate={setMessageType}
              subject={subject} onSubjectUpdate={setSubject} 
            />
          )}
          {activeTab === Tab.RECIPIENTS && <RecipientsTab recipients={recipients} onUpdate={setRecipients} />}
          {activeTab === Tab.TRACKING && <TrackingTab url={trackingUrl} onUrlUpdate={setTrackingUrl} entries={trackingEntries} onUpdateEntries={setTrackingEntries} />}
          {activeTab === Tab.SEND && (
            <SendTab 
              // Fix: Added textTemplate and messageType to SendTab props
              smtpServers={smtpServers} recipients={recipients} template={template} textTemplate={textTemplate} messageType={messageType} subject={subject} trackingUrl={trackingUrl} 
              rotationInterval={rotationInterval} onRotationUpdate={setRotationInterval} logs={logs} 
              isSending={isSending} setIsSending={setIsSending} addLog={addLog} 
              onUpdateRecipients={setRecipients} onRecordOpen={recordOpen}
            />
          )}
        </div>
      </main>
    </div>
  );
};

export default App;
