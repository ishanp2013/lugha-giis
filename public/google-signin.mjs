/* "Continue with Google": shows Google's own button when the server has a client id, and hides it otherwise. */
let scriptPromise;
const loadGoogle = () => scriptPromise || (scriptPromise = new Promise((resolve, reject) => {
  if (window.google?.accounts?.id) return resolve();
  const s = document.createElement('script');
  s.src = 'https://accounts.google.com/gsi/client'; s.async = true; s.defer = true;
  s.onload = () => resolve(); s.onerror = () => { scriptPromise = undefined; reject(new Error('Google sign-in could not load.')); };
  document.head.appendChild(s);
}));

export async function mountGoogleSignIn(host, { api, onSignedIn, onError }) {
  if (!host) return;
  let clientId = '';
  try { clientId = (await api('config', {}))?.googleClientId || ''; } catch { /* no server or demo preview */ }
  if (!clientId || !host.isConnected) { host.hidden = true; return; }
  try { await loadGoogle(); } catch (error) { host.hidden = true; return; }
  if (!host.isConnected) return;
  window.google.accounts.id.initialize({
    client_id: clientId,
    ux_mode: 'popup',
    callback: async response => {
      try { onSignedIn(await api('google', { credential: response.credential })); }
      catch (error) { onError?.(error.message); }
    }
  });
  host.innerHTML = '';
  window.google.accounts.id.renderButton(host, { theme: 'outline', size: 'large', text: 'continue_with', shape: 'pill', width: Math.min(320, host.clientWidth || 320) });
  host.hidden = false;
}
