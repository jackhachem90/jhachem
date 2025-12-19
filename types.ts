
export enum Tab {
  DASHBOARD = 'dashboard',
  SMTP = 'smtp',
  PROXY = 'proxy',
  TEMPLATE = 'template',
  RECIPIENTS = 'recipients',
  TRACKING = 'tracking',
  SEND = 'send'
}

export interface SMTPServer {
  id: string;
  name: string;
  host: string;
  port: number;
  user: string;
  pass: string;
  senderName: string;
  dailyLimit: number;
  hourlyLimit: number;
}

export interface ProxyServer {
  id: string;
  host: string;
  port: number;
  user?: string;
  pass?: string;
}

export interface Recipient {
  id: string;
  name: string;
  email: string;
  status: 'Pending' | 'Sent' | 'Failed' | 'Sending';
}

export interface LogEntry {
  timestamp: string;
  message: string;
  type: 'info' | 'success' | 'error' | 'protocol';
}

export interface TrackingEntry {
  id: string;
  email: string;
  ip: string;
  timestamp: string;
  userAgent: string;
  location: string;
}

export interface CampaignExport {
  name: string;
  date: string;
  smtpServers: SMTPServer[];
  recipients: Recipient[];
  template: string;
  textTemplate: string;
  messageType: 'html' | 'text';
  subject: string;
}
