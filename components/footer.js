class CustomFooter extends HTMLElement {
  connectedCallback() {
    this.attachShadow({ mode: 'open' });
    this.shadowRoot.innerHTML = `
      <style>
        footer {
          background: #1f2937;
          color: white;
          padding: 3rem 2rem;
          text-align: center;
        }
        .footer-content {
          max-width: 1200px;
          margin: 0 auto;
          display: grid;
          grid-template-columns: repeat(auto-fit, minmax(250px, 1fr));
          gap: 2rem;
          text-align: right;
        }
        .footer-logo {
          font-size: 1.5rem;
          font-weight: 700;
          color: #f59e0b;
          margin-bottom: 1rem;
        }
        .footer-links {
          display: flex;
          flex-direction: column;
          gap: 0.5rem;
        }
        .footer-links a {
          color: #e5e7eb;
          text-decoration: none;
          transition: color 0.3s;
        }
        .footer-links a:hover {
          color: #f59e0b;
        }
        .social-icons {
          display: flex;
          gap: 1rem;
          justify-content: center;
          margin-top: 1.5rem;
        }
        .social-icons a {
          color: white;
          background: rgba(255, 255, 255, 0.1);
          width: 40px;
          height: 40px;
          border-radius: 50%;
          display: flex;
          align-items: center;
          justify-content: center;
          transition: all 0.3s;
        }
        .social-icons a:hover {
          background: #f59e0b;
          transform: translateY(-3px);
        }
        .copyright {
          margin-top: 2rem;
          padding-top: 1.5rem;
          border-top: 1px solid rgba(255, 255, 255, 0.1);
          font-size: 0.875rem;
          color: #9ca3af;
        }
      </style>
      <footer>
        <div class="footer-content">
          <div>
            <div class="footer-logo">خوانی سۆزی</div>
            <p>خوانێکی تایبەت بە دەستی سۆزی خان</p>
          </div>
          <div>
            <h3 class="font-bold mb-3">بەستەرەکان</h3>
            <div class="footer-links">
              <a href="#hero">سەرەتا</a>
              <a href="#foods">خواردنەکان</a>
              <a href="#videos">ڤیدیۆکان</a>
              <a href="#contact">پەیوەندی</a>
            </div>
          </div>
          <div>
            <h3 class="font-bold mb-3">پەیوەندی</h3>
            <div class="footer-links">
              <a href="tel:+9647501234567" dir="ltr">+9647501234567</a>
              <a href="https://wa.me/9647501234567">WhatsApp</a>
            </div>
          </div>
        </div>
        <div class="social-icons">
          <a href="#"><i data-feather="instagram"></i></a>
        </div>

      </footer>
    `;
  }
}
customElements.define('custom-footer', CustomFooter);