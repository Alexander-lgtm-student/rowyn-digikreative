/* nav.js — injects shared navbar & footer into every page */
(function () {
  const currentPage = window.location.pathname.split('/').pop() || 'index.html';

  const links = [
    { href: 'index.html',    label: 'Home' },
    { href: 'services.html', label: 'Services' },
    { href: 'promo.html',    label: 'Packages' },
    { href: 'about.html',    label: 'About' },
    { href: 'portfolio.html', label: 'Portfolio' },
    { href: 'contact.html',  label: 'Contact' },
  ];

  const navHtml = `
  <nav class="navbar navbar-expand-lg navbar-dark">
    <div class="container">
      <a class="navbar-brand" href="index.html">Rowyn <span>DigiKreative</span></a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#mainNav">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="mainNav">
        <ul class="navbar-nav ms-auto align-items-lg-center gap-lg-1">
          ${links.map(l => `
            <li class="nav-item">
              <a class="nav-link${l.href === currentPage ? ' active' : ''}" href="${l.href}">${l.label}</a>
            </li>`).join('')}
          <li class="nav-item ms-lg-2">
            <a class="nav-link nav-cta${currentPage === 'order.html' ? ' active' : ''}" href="order.html">✦ Book a Call</a>
          </li>
        </ul>
      </div>
    </div>
  </nav>`;

  const footerHtml = `
  <footer class="footer">
    <div class="container">
      <div class="row gy-4">
        <div class="col-md-4">
          <p class="footer-brand mb-2">Rowyn DigiKreative</p>
          <p class="mt-1" style="color:rgba(255,255,255,.55);font-size:.85rem;max-width:260px;">Your digital growth partner — visible, organized, and ready to scale.</p>
        </div>
        <div class="col-md-2">
          <h5>Navigate</h5>
          <a href="index.html">Home</a>
          <a href="services.html">Services</a>
          <a href="promo.html">Packages</a>
          <a href="about.html">About</a>
          <a href="portfolio.html">Portfolio</a>
        </div>
        <div class="col-md-3">
          <h5>Work With Me</h5>
          <a href="order.html">Book a Free Call</a>
          <a href="contact.html">Send a Message</a>
        </div>
        <div class="col-md-3">
          <h5>Get In Touch</h5>
          <p style="color:rgba(255,255,255,.6);font-size:.85rem;">
            📧 RowynDigikreative@gmail.com<br>
            ⏱ Replies within 24–48 hours
          </p>
          <div style="margin-top:.75rem;">
            <a href="https://www.facebook.com/dentalert.dental.clinic" target="_blank" rel="noopener"
               style="display:inline-flex;align-items:center;gap:.5rem;background:#1877f2;color:white;font-size:.8rem;font-weight:600;padding:.4rem .9rem;border-radius:8px;text-decoration:none;transition:opacity .2s;"
               onmouseover="this.style.opacity='.85'" onmouseout="this.style.opacity='1'">
              <span>f</span> Sample Client Work
            </a>
          </div>
        </div>
      </div>
      <hr class="footer-divider">
      <p class="footer-copy text-center mb-0">© 2026 Rowyn DigiKreative. All rights reserved.</p>
    </div>
  </footer>`;

  // Inject navbar before body content
  document.body.insertAdjacentHTML('afterbegin', navHtml);
  // Inject footer at end of body
  document.body.insertAdjacentHTML('beforeend', footerHtml);
})();
