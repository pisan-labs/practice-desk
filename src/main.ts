// The light and dark mode switch, defined before the header is drawn.
import './lib/hw-theme.js';
import './ui/styles.css';
import { supabaseEnv } from './lib/supabase-env';
import { mountApp } from './ui/app';

const demo = import.meta.env.VITE_DEMO === 'yes';
const page = mountApp(document.getElementById('app') as HTMLElement, demo || supabaseEnv() !== null);
// The sign-in comes after the first screen, in a file of its own. The copy in a single file only pretends to have one.
if (import.meta.env.VITE_DEMO === 'yes') void import('./lib/demo-account').then((m) => page.attach(m.demoAccount()));
else if (supabaseEnv()) void import('./signin-boot').then((m) => page.attach(m.account), () => page.failed());
