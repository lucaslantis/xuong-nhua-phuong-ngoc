// ===================================================================
// XƯỞNG NHỰA PHƯƠNG NGỌC - JAVASCRIPT GIAO DIỆN KHÁCH HÀNG (PUBLIC)
// ===================================================================

document.addEventListener('DOMContentLoaded', () => {
  const HOTLINE_NUMBER = '0909040288';
  const DEFAULT_PRICE_NOTE = 'Báo giá sỉ qua Zalo';
  const CUSTOM_SPEC_OPTION = {
    id: 'theo-yeu-cau',
    name: 'Đặt Làm Quy Cách Riêng Theo Yêu Cầu',
    priceNote: DEFAULT_PRICE_NOTE
  };

  const specsList = (typeof DEFAULT_SPECS_DATA !== 'undefined' && Array.isArray(DEFAULT_SPECS_DATA))
    ? DEFAULT_SPECS_DATA
    : [];

  function copyTextToClipboard(text) {
    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(text);
    }
    return new Promise((resolve, reject) => {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.top = '-9999px';
      document.body.appendChild(textarea);
      textarea.select();
      try {
        const ok = document.execCommand('copy');
        document.body.removeChild(textarea);
        if (ok) resolve();
        else reject(new Error('execCommand copy failed'));
      } catch (err) {
        document.body.removeChild(textarea);
        reject(err);
      }
    });
  }

  // 1. Active Nav Link Scroll Spy (Sidebar / Top Bar)
  const navLinks = Array.from(document.querySelectorAll('.nav-link[href^="#"]'));
  const spyTargets = navLinks
    .map(link => ({ link, el: document.querySelector(link.getAttribute('href')) }))
    .filter(item => item.el);

  function updateActiveNav() {
    if (spyTargets.length === 0) return;
    const scrollPos = window.scrollY + 120;
    const nearBottom = window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 40;

    let activeLink = spyTargets[0].link;
    if (nearBottom) {
      activeLink = spyTargets[spyTargets.length - 1].link;
    } else {
      spyTargets.forEach(({ link, el }) => {
        if (scrollPos >= el.offsetTop) {
          activeLink = link;
        }
      });
    }

    navLinks.forEach(l => l.classList.toggle('active', l === activeLink));
  }

  window.addEventListener('scroll', updateActiveNav, { passive: true });
  navLinks.forEach(link => {
    link.addEventListener('click', () => {
      navLinks.forEach(l => l.classList.toggle('active', l === link));
    });
  });
  updateActiveNav();

  // 2. Product Filter Tabs
  const tabBtns = document.querySelectorAll('.tab-btn');
  const productCards = document.querySelectorAll('.product-card');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => b.classList.remove('active'));
      btn.classList.add('active');

      const filterValue = btn.getAttribute('data-filter');
      productCards.forEach(card => {
        const category = card.getAttribute('data-category');
        card.style.display = (filterValue === 'all' || category === filterValue) ? 'flex' : 'none';
      });
    });
  });

  // 3. Lightbox Image Viewer
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');

  document.querySelectorAll('.zoomable').forEach(item => {
    item.addEventListener('click', () => {
      const img = item.querySelector('img') || item;
      const src = img.getAttribute('src');
      const alt = img.getAttribute('alt') || 'Ảnh phóng to';

      if (lightbox && lightboxImg) {
        lightboxImg.src = src;
        lightboxCaption.textContent = alt;
        lightbox.classList.add('active');
        document.body.style.overflow = 'hidden';
      }
    });
  });

  function closeLightbox() {
    if (lightbox) {
      lightbox.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  // 4. Zalo & Hotline Modal + Copy Quote Fallback
  const zaloModal = document.getElementById('zaloModal');
  const zaloModalClose = document.getElementById('zaloModalClose');
  const zaloDirectLink = document.getElementById('zaloDirectLink');
  const btnCopyPhone = document.getElementById('btnCopyPhone');
  const copyPhoneLabel = document.getElementById('copyPhoneLabel');
  const btnCopyQuote = document.getElementById('btnCopyQuote');
  const copyQuoteLabel = document.getElementById('copyQuoteLabel');

  const DEFAULT_COPY_PHONE_TEXT = 'Sao Chép Số Điện Thoại (0909 040 288)';
  const DEFAULT_COPY_QUOTE_TEXT = 'Sao chép nội dung báo giá';
  let currentZaloMessage = '';
  let phoneCopyTimer = null;
  let quoteCopyTimer = null;

  function openZaloModal(customMessage = '') {
    if (!zaloModal) return;

    currentZaloMessage = (customMessage || '').trim();

    if (zaloDirectLink) {
      zaloDirectLink.href = currentZaloMessage
        ? `https://zalo.me/${HOTLINE_NUMBER}?text=${encodeURIComponent(currentZaloMessage)}`
        : `https://zalo.me/${HOTLINE_NUMBER}`;
    }

    if (btnCopyQuote) {
      btnCopyQuote.hidden = !currentZaloMessage;
      btnCopyQuote.classList.remove('copied');
      if (copyQuoteLabel) copyQuoteLabel.textContent = DEFAULT_COPY_QUOTE_TEXT;
    }

    zaloModal.classList.add('active');
    document.body.style.overflow = 'hidden';
  }

  function closeZaloModal() {
    if (zaloModal) {
      zaloModal.classList.remove('active');
      document.body.style.overflow = '';
    }
  }

  if (zaloModalClose) zaloModalClose.addEventListener('click', closeZaloModal);
  if (zaloModal) {
    zaloModal.addEventListener('click', (e) => {
      if (e.target === zaloModal) closeZaloModal();
    });
  }

  document.querySelectorAll('.btn-trigger-zalo').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const productName = btn.getAttribute('data-product');
      const msg = productName
        ? `Chào Xưởng Nhựa Phương Ngọc, tôi cần nhận tư vấn & báo giá sỉ sản phẩm: ${productName}`
        : '';
      openZaloModal(msg);
    });
  });

  if (btnCopyPhone) {
    btnCopyPhone.addEventListener('click', () => {
      copyTextToClipboard(HOTLINE_NUMBER).then(() => {
        if (copyPhoneLabel) {
          copyPhoneLabel.textContent = '✅ Đã sao chép: 0909 040 288';
          clearTimeout(phoneCopyTimer);
          phoneCopyTimer = setTimeout(() => {
            copyPhoneLabel.textContent = DEFAULT_COPY_PHONE_TEXT;
          }, 2500);
        }
      }).catch(() => {
        prompt('Số điện thoại xưởng:', HOTLINE_NUMBER);
      });
    });
  }

  if (btnCopyQuote) {
    btnCopyQuote.addEventListener('click', () => {
      if (!currentZaloMessage) return;
      copyTextToClipboard(currentZaloMessage).then(() => {
        btnCopyQuote.classList.add('copied');
        if (copyQuoteLabel) {
          copyQuoteLabel.textContent = '✅ Đã sao chép nội dung báo giá';
          clearTimeout(quoteCopyTimer);
          quoteCopyTimer = setTimeout(() => {
            btnCopyQuote.classList.remove('copied');
            copyQuoteLabel.textContent = DEFAULT_COPY_QUOTE_TEXT;
          }, 2500);
        }
      }).catch(() => {
        prompt('Sao chép nội dung báo giá bên dưới:', currentZaloMessage);
      });
    });
  }

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      if (lightbox && lightbox.classList.contains('active')) closeLightbox();
      if (zaloModal && zaloModal.classList.contains('active')) closeZaloModal();
    }
  });

  // 5. Specs Table (Single Source of Truth: DEFAULT_SPECS_DATA, XSS-safe)
  function getColorBadgeClass(colorName) {
    const lower = colorName.toLowerCase().trim();
    if (lower.includes('vàng') || lower.includes('vang')) return 'color-yellow';
    if (lower.includes('xanh') || lower.includes('green')) return 'color-green';
    if (lower.includes('trắng') || lower.includes('trang') || lower.includes('white')) return 'color-white';
    if (lower.includes('đỏ') || lower.includes('do') || lower.includes('red')) return 'color-red';
    return 'color-other';
  }

  function renderPublicSpecsTable() {
    const tbody = document.getElementById('specsTableBody');
    if (!tbody) return;

    tbody.replaceChildren();

    if (specsList.length === 0) {
      const emptyTr = document.createElement('tr');
      const emptyTd = document.createElement('td');
      emptyTd.colSpan = 6;
      emptyTd.style.textAlign = 'center';
      emptyTd.style.padding = '20px';
      emptyTd.style.color = '#64748b';
      emptyTd.textContent = 'Đang cập nhật bảng quy cách mới nhất...';
      emptyTr.appendChild(emptyTd);
      tbody.appendChild(emptyTr);
      return;
    }

    specsList.forEach(item => {
      const tr = document.createElement('tr');

      const tdName = document.createElement('td');
      const strongName = document.createElement('strong');
      strongName.textContent = item.name || '';
      tdName.appendChild(strongName);

      const tdLength = document.createElement('td');
      tdLength.textContent = item.length || '';

      const tdColors = document.createElement('td');
      const colorsList = Array.isArray(item.colors)
        ? item.colors
        : (typeof item.colors === 'string' ? item.colors.split(',').map(c => c.trim()).filter(Boolean) : []);
      colorsList.forEach(c => {
        const span = document.createElement('span');
        span.className = `badge-color ${getColorBadgeClass(c)}`;
        span.textContent = c;
        tdColors.appendChild(span);
      });

      const tdCapacity = document.createElement('td');
      tdCapacity.textContent = item.capacity || '';

      const tdApp = document.createElement('td');
      tdApp.textContent = item.application || '';

      const tdPkg = document.createElement('td');
      tdPkg.textContent = item.packaging || '';

      tr.append(tdName, tdLength, tdColors, tdCapacity, tdApp, tdPkg);
      tbody.appendChild(tr);
    });
  }

  renderPublicSpecsTable();

  // 6. Quote Calculator
  const calcProduct = document.getElementById('calcProduct');
  const calcQuantity = document.getElementById('calcQuantity');
  const calcColor = document.getElementById('calcColor');
  const calcCustomerName = document.getElementById('calcCustomerName');
  const calcCustomerPhone = document.getElementById('calcCustomerPhone');
  const calcNote = document.getElementById('calcNote');

  const sumProduct = document.getElementById('sumProduct');
  const sumQuantity = document.getElementById('sumQuantity');
  const sumColor = document.getElementById('sumColor');
  const sumPriceNote = document.getElementById('sumPriceNote');
  const btnSendZalo = document.getElementById('btnSendZalo');

  function populateCalcProducts() {
    if (!calcProduct) return;
    calcProduct.replaceChildren();

    [...specsList, CUSTOM_SPEC_OPTION].forEach(item => {
      const opt = document.createElement('option');
      opt.value = String(item.id);
      opt.textContent = item.name || '';
      opt.dataset.priceNote = item.priceNote || DEFAULT_PRICE_NOTE;
      calcProduct.appendChild(opt);
    });
  }

  function updateCalcSummary() {
    const selectedOpt = calcProduct && calcProduct.selectedIndex >= 0
      ? calcProduct.options[calcProduct.selectedIndex]
      : null;

    if (sumProduct && selectedOpt) sumProduct.textContent = selectedOpt.textContent;
    if (sumPriceNote && selectedOpt) sumPriceNote.textContent = selectedOpt.dataset.priceNote || DEFAULT_PRICE_NOTE;
    if (sumQuantity && calcQuantity) sumQuantity.textContent = calcQuantity.value.trim() || 'Chưa nhập';
    if (sumColor && calcColor && calcColor.selectedIndex >= 0) {
      sumColor.textContent = calcColor.options[calcColor.selectedIndex].textContent;
    }
  }

  populateCalcProducts();
  updateCalcSummary();

  if (calcProduct) calcProduct.addEventListener('change', updateCalcSummary);
  if (calcQuantity) calcQuantity.addEventListener('input', updateCalcSummary);
  if (calcColor) calcColor.addEventListener('change', updateCalcSummary);

  if (btnSendZalo) {
    btnSendZalo.addEventListener('click', () => {
      const product = calcProduct && calcProduct.selectedIndex >= 0
        ? calcProduct.options[calcProduct.selectedIndex].textContent
        : '';
      const qty = calcQuantity ? calcQuantity.value.trim() : '';
      const color = calcColor && calcColor.selectedIndex >= 0
        ? calcColor.options[calcColor.selectedIndex].textContent
        : '';
      const name = calcCustomerName ? calcCustomerName.value.trim() : '';
      const phone = calcCustomerPhone ? calcCustomerPhone.value.trim() : '';
      const note = calcNote ? calcNote.value.trim() : '';

      if (!qty) {
        alert('Vui lòng nhập số lượng bạn cần đặt hoặc cần báo giá!');
        if (calcQuantity) calcQuantity.focus();
        return;
      }

      let message = `Chào Xưởng Nhựa Phương Ngọc, tôi cần nhận báo giá sỉ sản phẩm:\n`;
      message += `- Sản phẩm: ${product}\n`;
      message += `- Màu sắc: ${color}\n`;
      message += `- Số lượng dự kiến: ${qty}\n`;
      if (name) message += `- Họ tên khách: ${name}\n`;
      if (phone) message += `- Số điện thoại: ${phone}\n`;
      if (note) message += `- Ghi chú thêm: ${note}\n`;
      message += `Xưởng báo giá sớm giúp tôi nhé!`;

      openZaloModal(message);
    });
  }
});
