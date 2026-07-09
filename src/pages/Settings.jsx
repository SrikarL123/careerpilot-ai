import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { User, Bell, Palette, Shield, Link2, ChevronRight, Check } from 'lucide-react';
import { Card, Button, Badge } from '@/components/ui';

const container = { hidden: {}, show: { transition: { staggerChildren: 0.08 } } };
const item = { hidden: { opacity: 0, y: 20 }, show: { opacity: 1, y: 0 } };

const tabs = [
  { key: 'profile', label: 'Profile', icon: User },
  { key: 'notifications', label: 'Notifications', icon: Bell },
  { key: 'theme', label: 'Theme', icon: Palette },
  { key: 'security', label: 'Security', icon: Shield },
  { key: 'connected', label: 'Connected', icon: Link2 },
];

function Toggle({ enabled, onChange }) {
  return (
    <button onClick={() => onChange(!enabled)}
      className={`relative w-10 h-5 rounded-full transition-colors ${enabled ? 'bg-brand-500' : 'bg-dark-600'}`}>
      <motion.div animate={{ x: enabled ? 20 : 2 }} transition={{ type: 'spring', stiffness: 500 }}
        className="absolute top-0.5 w-4 h-4 bg-white rounded-full shadow" />
    </button>
  );
}

function ProfileTab() {
  return (
    <div className="space-y-4">
      <div className="flex items-center gap-4 p-5 glass-card rounded-2xl border border-white/5">
        <div className="w-20 h-20 rounded-2xl gradient-brand flex items-center justify-center text-2xl font-bold text-white">SL</div>
        <div className="flex-1">
          <h3 className="font-semibold text-white">Srikar Lokai</h3>
          <p className="text-sm text-slate-400">srikar0912@gmail.com</p>
          <Badge color="brand" className="mt-2">ECE Student</Badge>
        </div>
        <Button variant="secondary" size="sm">Change Photo</Button>
      </div>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {[['Full Name','Srikar Lokai'],['Email','srikar0912@gmail.com'],['Phone','+91 98765 43210'],['Location','Hyderabad, India'],['College','JBREC'],['Target Role','Data Analyst / ML Engineer']].map(([l,v]) => (
          <div key={l}>
            <label className="text-xs text-slate-400 mb-1.5 block">{l}</label>
            <input defaultValue={v} className="w-full bg-dark-800 border border-dark-600 text-white text-sm px-3 py-2.5 rounded-xl outline-none focus:border-brand-500 transition-colors" />
          </div>
        ))}
      </div>
      <Button variant="primary">Save Changes</Button>
    </div>
  );
}

function NotificationsTab() {
  const [notifs, setNotifs] = useState({ applications:true, interviews:true, offers:true, aiSuggestions:true, weeklyReport:true, marketing:false });
  const labels = { applications:['Application Updates','Get notified when your application status changes'], interviews:['Interview Reminders','Reminders for scheduled interviews'], offers:['Offer Alerts','Instant alerts when you receive an offer'], aiSuggestions:['AI Suggestions','Daily AI tips to improve your profile'], weeklyReport:['Weekly Report','Summary of your career progress every Monday'], marketing:['Product Updates','News about new features'] };
  return (
    <div className="space-y-3">
      {Object.entries(notifs).map(([key, val]) => (
        <div key={key} className="flex items-center justify-between p-4 glass-card rounded-xl border border-white/5">
          <div>
            <p className="text-sm font-medium text-white">{labels[key][0]}</p>
            <p className="text-xs text-slate-400 mt-0.5">{labels[key][1]}</p>
          </div>
          <Toggle enabled={val} onChange={v => setNotifs(n => ({ ...n, [key]: v }))} />
        </div>
      ))}
    </div>
  );
}

function ThemeTab() {
  const [accent, setAccent] = useState('indigo');
  const accents = [{ key:'indigo', color:'#6366f1' },{ key:'violet', color:'#8b5cf6' },{ key:'blue', color:'#3b82f6' },{ key:'emerald', color:'#10b981' },{ key:'rose', color:'#f43f5e' }];
  return (
    <div className="space-y-5">
      <div>
        <p className="text-sm font-medium text-white mb-3">Accent Color</p>
        <div className="flex gap-3">
          {accents.map(a => (
            <button key={a.key} onClick={() => setAccent(a.key)} className="w-10 h-10 rounded-xl border-2 flex items-center justify-center transition-all"
              style={{ background: a.color+'30', borderColor: accent===a.key ? a.color : 'transparent' }}>
              {accent===a.key && <Check className="w-4 h-4" style={{ color: a.color }} />}
            </button>
          ))}
        </div>
      </div>
      <div className="space-y-3">
        {[['Compact Mode','Reduce spacing for more information density'],['Animations','Enable smooth page transitions and hover effects'],['Sidebar Labels','Show text labels in collapsed sidebar']].map(([t,d]) => (
          <div key={t} className="flex items-center justify-between p-4 glass-card rounded-xl border border-white/5">
            <div><p className="text-sm font-medium text-white">{t}</p><p className="text-xs text-slate-400">{d}</p></div>
            <Toggle enabled={true} onChange={() => {}} />
          </div>
        ))}
      </div>
    </div>
  );
}

function SecurityTab() {
  return (
    <div className="space-y-4">
      <Card>
        <h3 className="text-sm font-semibold text-white mb-4">Change Password</h3>
        <div className="space-y-3">
          {['Current Password','New Password','Confirm Password'].map(f => (
            <div key={f}>
              <label className="text-xs text-slate-400 mb-1.5 block">{f}</label>
              <input type="password" placeholder="••••••••" className="w-full bg-dark-800 border border-dark-600 text-white text-sm px-3 py-2.5 rounded-xl outline-none focus:border-brand-500 transition-colors" />
            </div>
          ))}
        </div>
        <Button variant="primary" className="mt-4">Update Password</Button>
      </Card>
      <Card><div className="flex items-center justify-between"><div><p className="text-sm text-slate-300">Two-Factor Authentication</p><p className="text-xs text-slate-500 mt-0.5">Authenticator App enabled</p></div><Badge color="emerald">Enabled</Badge></div></Card>
      <Card className="border border-rose-500/20"><h3 className="text-sm font-semibold text-rose-400 mb-3">Danger Zone</h3><Button variant="danger" size="sm">Delete Account</Button></Card>
    </div>
  );
}

function ConnectedTab() {
  const accounts = [{ name:'GitHub', icon:'🐙', handle:'@SrikarL123', connected:true },{ name:'LinkedIn', icon:'💼', handle:'srikar-lokai', connected:true },{ name:'Google', icon:'🔍', handle:'srikar0912@gmail.com', connected:true },{ name:'Notion', icon:'📝', handle:'Not connected', connected:false },{ name:'Slack', icon:'💬', handle:'Not connected', connected:false }];
  return (
    <div className="space-y-3">
      {accounts.map(a => (
        <div key={a.name} className="flex items-center justify-between p-4 glass-card rounded-xl border border-white/5">
          <div className="flex items-center gap-3">
            <span className="text-2xl">{a.icon}</span>
            <div><p className="text-sm font-medium text-white">{a.name}</p><p className="text-xs text-slate-400">{a.handle}</p></div>
          </div>
          {a.connected ? <Badge color="emerald">Connected</Badge> : <Button variant="secondary" size="sm">Connect</Button>}
        </div>
      ))}
    </div>
  );
}

const tabContent = { profile: ProfileTab, notifications: NotificationsTab, theme: ThemeTab, security: SecurityTab, connected: ConnectedTab };

export default function Settings() {
  const [active, setActive] = useState('profile');
  const Content = tabContent[active];
  return (
    <motion.div variants={container} initial="hidden" animate="show" className="max-w-4xl space-y-6">
      <motion.div variants={item}>
        <h1 className="text-2xl font-bold text-white">Settings</h1>
        <p className="text-slate-400 mt-1 text-sm">Manage your account preferences</p>
      </motion.div>
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <motion.div variants={item} className="md:col-span-1">
          <Card className="p-2">
            {tabs.map(t => (
              <button key={t.key} onClick={() => setActive(t.key)}
                className={`w-full flex items-center gap-3 px-3 py-2.5 rounded-xl text-sm transition-all ${active===t.key ? 'bg-brand-500/15 text-brand-400' : 'text-slate-400 hover:text-white hover:bg-dark-700'}`}>
                <t.icon className="w-4 h-4" /><span className="font-medium">{t.label}</span>
                {active===t.key && <ChevronRight className="w-3 h-3 ml-auto" />}
              </button>
            ))}
          </Card>
        </motion.div>
        <motion.div variants={item} className="md:col-span-3">
          <AnimatePresence mode="wait">
            <motion.div key={active} initial={{ opacity:0, x:10 }} animate={{ opacity:1, x:0 }} exit={{ opacity:0, x:-10 }} transition={{ duration:0.15 }}>
              <Content />
            </motion.div>
          </AnimatePresence>
        </motion.div>
      </div>
    </motion.div>
  );
}
