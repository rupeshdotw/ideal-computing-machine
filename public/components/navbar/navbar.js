// Dynamically injects the navbar into #navbar-root
(async function() {
    // Load HTML
    const resp = await fetch('/components/navbar/navbar.html');
    const html = await resp.text();
    const root = document.getElementById('navbar-root');
    if (!root) return;
    root.innerHTML = html;
  
    // Load CSS
    const cssId = 'navbar-css';
    if (!document.getElementById(cssId)) {
      const link = document.createElement('link');
      link.id = cssId;
      link.rel = 'stylesheet';
      link.href = '/components/navbar/navbar.css';
      document.head.appendChild(link);
    }
  
    // Hamburger logic
    const hamburger = document.getElementById('navbar-hamburger');
    const flyout = document.getElementById('navbar-flyout');
    let open = false;
  
    function closeMenu() {
      flyout.style.display = 'none';
      open = false;
    }
    function openMenu() {
      flyout.style.display = 'block';
      open = true;
    }
  
    hamburger.addEventListener('click', (e) => {
      e.stopPropagation();
      if (open) closeMenu();
      else openMenu();
    });
  
    // Close on click outside
    document.addEventListener('click', (e) => {
      if (open && !flyout.contains(e.target) && !hamburger.contains(e.target)) {
        closeMenu();
      }
    });
  
    // Optional: close on ESC
    document.addEventListener('keydown', (e) => {
      if (e.key === 'Escape') closeMenu();
    });
  })();
  
  // Show admin link based on role
  (async function(){
    try {
      const res = await fetch('/api/auth/me');
      const data = await res.json();
      const role = data?.user?.role;
      if (role === 'Admin') {
        const link = document.getElementById('admin-users-link');
        if (link) link.style.display = 'list-item';
        const s = document.getElementById('link-signup-requests');
        if (s) s.style.display = 'list-item';
      }
      // Non-admins: hide Analytics link unless role is Analytics, and hide other admin pages
      if (role !== 'Admin') {
        if (role !== 'Analytics') {
          const a = document.getElementById('link-analytics');
          if (a) a.style.display = 'none';
        }
        const r = document.getElementById('link-resolutions');
        if (r) r.style.display = 'none';
        const t = document.getElementById('link-time');
        if (t) t.style.display = 'none';
        const s = document.getElementById('link-signup-requests');
        if (s) s.style.display = 'none';
      }
    } catch {}
  })();