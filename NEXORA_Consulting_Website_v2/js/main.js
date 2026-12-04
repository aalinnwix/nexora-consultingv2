document.addEventListener('DOMContentLoaded', () => {
  // Mobile Navigation Toggle
  const toggleBtn = document.getElementById('mobileToggle');
  const navLinks = document.getElementById('navLinks');

  if (toggleBtn && navLinks) {
    toggleBtn.addEventListener('click', () => {
      navLinks.classList.toggle('open');
    });
  }

  // Interactive Consultation Request Form
  const contactForm = document.getElementById('consultationForm');
  const formAlert = document.getElementById('formAlert');

  if (contactForm && formAlert) {
    contactForm.addEventListener('submit', (e) => {
      e.preventDefault();
      const name = document.getElementById('fullName').value.trim();
      const service = document.getElementById('serviceArea').value;
      formAlert.style.display = 'block';
      formAlert.innerHTML = `<strong>Thank you, ${name || 'Partner'}.</strong> Your inquiry regarding <em>${service}</em> has been registered. A NEXORA senior advisor will respond within 1 business day to schedule your Discovery Meeting.`;
      contactForm.reset();
    });
  }

  // Insights Reader Modal
  const modal = document.getElementById('articleModal');
  const modalTitle = document.getElementById('modalTitle');
  const modalCategory = document.getElementById('modalCategory');
  const modalBody = document.getElementById('modalBody');
  const closeModal = document.getElementById('closeModal');

  const articlesData = {
    'cash-flow': {
      category: 'Financial Consulting',
      title: 'Building a 13-Week Cash Flow Forecast for Growing SMEs',
      content: `
        <p style="margin-bottom:16px;">Many profitable small and medium-sized enterprises experience liquidity pressure not from a lack of sales, but from timing mismatches between receivables, payroll, and supplier obligations.</p>
        <h4 style="margin:20px 0 10px;">1. Separate Operating Cash from Accounting Profit</h4>
        <p style="margin-bottom:16px;">A monthly P&L statement shows historical performance, whereas a rolling 13-week cash forecast gives leadership weekly visibility into actual bank balances.</p>
        <h4 style="margin:20px 0 10px;">2. Categorize Fixed vs. Variable Outflows</h4>
        <p style="margin-bottom:16px;">Identify non-negotiable commitments (salaries, rent, tax obligations) and map them against conservative collection timelines rather than invoice due dates.</p>
        <h4 style="margin:20px 0 10px;">3. Establish Decision Thresholds</h4>
        <p>Define clear cash reserve triggers that dictate when to pause discretionary spending, accelerate invoicing, or renegotiate vendor payment terms.</p>
      `
    },
    'delegation': {
      category: 'Business Management',
      title: 'Transitioning from Founder-Led Operations to Structured Management',
      content: `
        <p style="margin-bottom:16px;">When a company grows from 5 to 30 employees, informal communication stops scaling. Founders often become the bottleneck for daily approvals.</p>
        <h4 style="margin:20px 0 10px;">1. Audit Founder Time for Two Weeks</h4>
        <p style="margin-bottom:16px;">Log every operational decision made over 10 business days. Typically, 60% of recurring decisions can be governed by clear standard operating thresholds.</p>
        <h4 style="margin:20px 0 10px;">2. Assign Single-Point Ownership</h4>
        <p style="margin-bottom:16px;">Every core function—sales delivery, client onboarding, procurement, and finance—requires one accountable owner with defined KPIs.</p>
        <h4 style="margin:20px 0 10px;">3. Implement a Weekly Leadership Cadence</h4>
        <p>Replace ad-hoc interruptions with a structured 45-minute weekly review focused on metrics, blockers, and priority execution.</p>
      `
    },
    'eu-expansion': {
      category: 'Marketing & Development',
      title: 'Preparing Ukrainian & Regional SMEs for European Market Entry',
      content: `
        <p style="margin-bottom:16px;">Expanding into European markets requires more than translating a website—it demands clear value positioning, compliant operations, and disciplined customer acquisition.</p>
        <h4 style="margin:20px 0 10px;">1. Validate Segment Fit Before Scaling Spend</h4>
        <p style="margin-bottom:16px;">Focus initially on one or two geographic markets where your pricing, service speed, and domain expertise solve an underserved pain point.</p>
        <h4 style="margin:20px 0 10px;">2. Build Trust Through Clear Case Evidence</h4>
        <p style="margin-bottom:16px;">European B2B buyers evaluate reliability and process maturity. Documented methodologies, transparent deliverables, and measurable case outcomes accelerate trust.</p>
        <h4 style="margin:20px 0 10px;">3. Align Marketing with Sales Capacity</h4>
        <p>Ensure your internal team has structured onboarding and account management workflows before launching outbound or paid acquisition campaigns.</p>
      `
    }
  };

  document.querySelectorAll('[data-article]').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const key = btn.getAttribute('data-article');
      const data = articlesData[key];
      if (data && modal) {
        modalCategory.textContent = data.category;
        modalTitle.textContent = data.title;
        modalBody.innerHTML = data.content;
        modal.classList.add('open');
      }
    });
  });

  if (closeModal && modal) {
    closeModal.addEventListener('click', () => modal.classList.remove('open'));
    modal.addEventListener('click', (e) => {
      if (e.target === modal) modal.classList.remove('open');
    });
  }
});
