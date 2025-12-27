(() => {
  const header = document.querySelector('.site-header');
  const navToggle = document.querySelector('.nav-toggle');
  const nav = document.getElementById('primary-nav');

  if (header && navToggle && nav) {
    const closeNav = () => {
      header.classList.remove('nav-open');
      document.body.classList.remove('nav-open');
      navToggle.setAttribute('aria-expanded', 'false');
    };

    navToggle.addEventListener('click', () => {
      const isOpen = header.classList.toggle('nav-open');
      document.body.classList.toggle('nav-open', isOpen);
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    nav.addEventListener('click', (event) => {
      if (event.target instanceof HTMLElement && event.target.closest('a')) {
        closeNav();
      }
    });

    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape') {
        closeNav();
      }
    });
  }

  const filterBar = document.querySelector('[data-project-filters]');
  if (filterBar) {
    const buttons = Array.from(filterBar.querySelectorAll('button'));
    const cards = Array.from(document.querySelectorAll('[data-project-card]'));
    const countLabel = document.querySelector('[data-project-count]');

    const applyFilter = (filter) => {
      let visibleCount = 0;
      cards.forEach((card) => {
        const tags = (card.dataset.tags || '').split(',').map((tag) => tag.trim());
        const matches = filter === 'all' || tags.includes(filter);
        card.hidden = !matches;
        if (matches) {
          visibleCount += 1;
        }
      });

      if (countLabel) {
        countLabel.textContent = `${visibleCount} project${visibleCount === 1 ? '' : 's'}`;
      }
    };

    filterBar.addEventListener('click', (event) => {
      const target = event.target;
      if (!(target instanceof HTMLButtonElement)) {
        return;
      }
      const filter = target.dataset.filter;
      if (!filter) {
        return;
      }
      buttons.forEach((button) => {
        button.setAttribute('aria-pressed', String(button === target));
      });
      applyFilter(filter);
    });

    applyFilter('all');
  }

  const inquiryForm = document.querySelector('[data-inquiry-form]');
  if (inquiryForm instanceof HTMLFormElement) {
    const serviceSelect = inquiryForm.querySelector('[data-service-select]');
    const conditionalGroups = Array.from(inquiryForm.querySelectorAll('[data-service]'));
    const status = inquiryForm.querySelector('.form-status');

    const updateConditionalFields = () => {
      const selectedService = serviceSelect && 'value' in serviceSelect ? serviceSelect.value : '';
      conditionalGroups.forEach((group) => {
        const isMatch = group.getAttribute('data-service') === selectedService;
        group.hidden = !isMatch;
        const requiredFields = Array.from(group.querySelectorAll('[data-required]'));
        requiredFields.forEach((field) => {
          if (field instanceof HTMLInputElement || field instanceof HTMLSelectElement || field instanceof HTMLTextAreaElement) {
            field.required = isMatch;
          }
        });
      });
    };

    if (serviceSelect) {
      serviceSelect.addEventListener('change', updateConditionalFields);
      updateConditionalFields();
    }

    inquiryForm.addEventListener('submit', (event) => {
      if (!inquiryForm.checkValidity()) {
        event.preventDefault();
        inquiryForm.reportValidity();
        return;
      }

      event.preventDefault();
      const data = Object.fromEntries(new FormData(inquiryForm).entries());
      console.log('Craigen Bros inquiry submitted', data);

      if (status) {
        status.textContent = 'Thanks for reaching out. We will follow up within one business day.';
      }

      inquiryForm.reset();
      updateConditionalFields();
    });
  }
})();
