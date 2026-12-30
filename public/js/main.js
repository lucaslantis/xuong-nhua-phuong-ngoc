// ===================================================================
// XƯỞNG NHỰA PHƯƠNG NGỌC - JAVASCRIPT GIAO DIỆN KHÁCH HÀNG (PUBLIC)
// ===================================================================

document.addEventListener('DOMContentLoaded', () => {
  const HOTLINE_NUMBER = '0909040288';
  const DEFAULT_PRICE_NOTE = 'Báo giá sỉ qua Zalo';
  const BLANK_IMG_SRC = 'data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7';
  const DEFAULT_CUSTOM_COLORS = ['Vàng', 'Xanh lá', 'Đỏ', 'Trắng', 'Màu theo yêu cầu'];
  const CUSTOM_SPEC_OPTION = {
    id: 'theo-yeu-cau',
    name: 'Đặt Làm Quy Cách Riêng Theo Yêu Cầu',
    colors: DEFAULT_CUSTOM_COLORS,
    priceNote: DEFAULT_PRICE_NOTE
  };

  const specsList = (typeof DEFAULT_SPECS_DATA !== 'undefined' && Array.isArray(DEFAULT_SPECS_DATA))
    ? DEFAULT_SPECS_DATA
    : [];

  function execCommandCopyFallback(text) {
    return new Promise((resolve, reject) => {
      const textarea = document.createElement('textarea');
      textarea.value = text;
      textarea.setAttribute('readonly', '');
      textarea.style.position = 'fixed';
      textarea.style.top = '-9999px';
      textarea.style.left = '-9999px';
      document.body.appendChild(textarea);
      textarea.focus();
      textarea.select();
      try {
        textarea.setSelectionRange(0, text.length);
      } catch (_) {
        // Some WebViews disallow setSelectionRange on readonly inputs
      }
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

  function copyTextToClipboard(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function' && window.isSecureContext) {
      return navigator.clipboard.writeText(text).catch(() => execCommandCopyFallback(text));
    }
    return execCommandCopyFallback(text);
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

  // 2. Product Filter Tabs (Accessible aria-pressed state)
  const tabBtns = document.querySelectorAll('.tab-btn');
  const productCards = document.querySelectorAll('.product-card');

  tabBtns.forEach(btn => {
    btn.addEventListener('click', () => {
      tabBtns.forEach(b => {
        const isCurrent = b === btn;
        b.classList.toggle('active', isCurrent);
        b.setAttribute('aria-pressed', isCurrent ? 'true' : 'false');
      });

      const filterValue = btn.getAttribute('data-filter');
      productCards.forEach(card => {
        const category = card.getAttribute('data-category');
        card.style.display = (filterValue === 'all' || category === filterValue) ? 'flex' : 'none';
      });
    });
  });

  // 3. Lightbox Image Viewer & Focus Management
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightboxImg');
  const lightboxCaption = document.getElementById('lightboxCaption');
  const lightboxClose = document.getElementById('lightboxClose');
  const zaloModal = document.getElementById('zaloModal');

  let lastLightboxTrigger = null;
  let lastZaloTrigger = null;

  function syncBodyScrollLock() {
    const anyModalOpen =
      Boolean(lightbox && lightbox.classList.contains('active')) ||
      Boolean(zaloModal && zaloModal.classList.contains('active'));
    document.body.style.overflow = anyModalOpen ? 'hidden' : '';
  }

  function openLightboxFromItem(item) {
    const img = item.querySelector('img') || item;
    const src = img.getAttribute('src');
    const alt = img.getAttribute('alt') || 'Ảnh phóng to';

    if (lightbox && lightboxImg && src) {
      lastLightboxTrigger = item;
      lightboxImg.src = src;
      lightboxImg.alt = alt;
      if (lightboxCaption) lightboxCaption.textContent = alt;
      lightbox.classList.add('active');
      syncBodyScrollLock();
      if (lightboxClose) lightboxClose.focus();
    }
  }

  document.querySelectorAll('.zoomable').forEach(item => {
    item.addEventListener('click', () => openLightboxFromItem(item));
    item.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        openLightboxFromItem(item);
      }
    });
  });

  function closeLightbox() {
    if (lightbox && lightbox.classList.contains('active')) {
      lightbox.classList.remove('active');
      if (lightboxImg) {
        lightboxImg.src = BLANK_IMG_SRC;
        lightboxImg.alt = '';
      }
      syncBodyScrollLock();
      if (lastLightboxTrigger && typeof lastLightboxTrigger.focus === 'function') {
        lastLightboxTrigger.focus();
      }
      lastLightboxTrigger = null;
    }
  }

  if (lightboxClose) lightboxClose.addEventListener('click', closeLightbox);
  if (lightbox) {
    lightbox.addEventListener('click', (e) => {
      if (e.target === lightbox) closeLightbox();
    });
  }

  // 4. Zalo & Hotline Modal + WebView-Safe Copy Quote Fallback
  const zaloModalClose = document.getElementById('zaloModalClose');
  const zaloDirectLink = document.getElementById('zaloDirectLink');
  const zaloDirectLabel = document.getElementById('zaloDirectLabel');
  const zaloQuotePreviewWrap = document.getElementById('zaloQuotePreviewWrap');
  const zaloQuotePreview = document.getElementById('zaloQuotePreview');
  const zaloCopyStatus = document.getElementById('zaloCopyStatus');
  const btnCopyPhone = document.getElementById('btnCopyPhone');
  const copyPhoneLabel = document.getElementById('copyPhoneLabel');
  const btnCopyQuote = document.getElementById('btnCopyQuote');
  const copyQuoteLabel = document.getElementById('copyQuoteLabel');
  const zaloFallbackWrap = document.getElementById('zaloFallbackWrap');
  const zaloFallbackText = document.getElementById('zaloFallbackText');

  const DEFAULT_COPY_PHONE_TEXT = 'Sao Chép Số Điện Thoại (0909 040 288)';
  const DEFAULT_COPY_QUOTE_TEXT = 'Sao chép nội dung báo giá';
  const DEFAULT_OPEN_ZALO_TEXT = 'Mở Ứng Dụng Zalo Để Nhắn Tin';
  const COPY_AND_OPEN_ZALO_TEXT = 'Sao Chép & Mở Zalo Nhắn Tin Ngay';
  let currentZaloMessage = '';
  let phoneCopyTimer = null;
  let quoteCopyTimer = null;
  let statusCopyTimer = null;

  function showZaloCopyStatus(statusText) {
    if (!zaloCopyStatus) return;
    zaloCopyStatus.textContent = statusText;
    zaloCopyStatus.hidden = !statusText;
    clearTimeout(statusCopyTimer);
    if (statusText) {
      statusCopyTimer = setTimeout(() => {
        zaloCopyStatus.hidden = true;
        zaloCopyStatus.textContent = '';
      }, 3000);
    }
  }

  function showZaloManualCopy(text) {
    if (!zaloFallbackWrap || !zaloFallbackText) return;
    zaloFallbackText.value = text;
    zaloFallbackWrap.hidden = false;
    zaloFallbackText.focus();
    zaloFallbackText.select();
    try {
      zaloFallbackText.setSelectionRange(0, text.length);
    } catch (_) {
      // Some WebViews disallow setSelectionRange on readonly inputs
    }
  }

  function hideZaloManualCopy() {
    if (!zaloFallbackWrap || !zaloFallbackText) return;
    zaloFallbackWrap.hidden = true;
    zaloFallbackText.value = '';
  }

  function openZaloModal(customMessage = '', triggerEl = null) {
    if (!zaloModal) return;

    lastZaloTrigger = triggerEl || document.activeElement;
    currentZaloMessage = (customMessage || '').trim();
    hideZaloManualCopy();
    showZaloCopyStatus('');

    if (zaloQuotePreviewWrap && zaloQuotePreview) {
      zaloQuotePreview.textContent = currentZaloMessage;
      zaloQuotePreviewWrap.hidden = !currentZaloMessage;
    }

    if (zaloDirectLink) {
      zaloDirectLink.href = currentZaloMessage
        ? `https://zalo.me/${HOTLINE_NUMBER}?text=${encodeURIComponent(currentZaloMessage)}`
        : `https://zalo.me/${HOTLINE_NUMBER}`;
    }

    if (zaloDirectLabel) {
      zaloDirectLabel.textContent = currentZaloMessage
        ? COPY_AND_OPEN_ZALO_TEXT
        : DEFAULT_OPEN_ZALO_TEXT;
    }

    if (btnCopyQuote) {
      btnCopyQuote.hidden = !currentZaloMessage;
      btnCopyQuote.classList.remove('copied');
      if (copyQuoteLabel) copyQuoteLabel.textContent = DEFAULT_COPY_QUOTE_TEXT;
    }

    zaloModal.classList.add('active');
    syncBodyScrollLock();
    if (zaloModalClose) zaloModalClose.focus();
  }

  function closeZaloModal() {
    if (zaloModal && zaloModal.classList.contains('active')) {
      zaloModal.classList.remove('active');
      hideZaloManualCopy();
      showZaloCopyStatus('');
      syncBodyScrollLock();
      if (lastZaloTrigger && typeof lastZaloTrigger.focus === 'function') {
        lastZaloTrigger.focus();
      }
      lastZaloTrigger = null;
    }
  }

  if (zaloModalClose) zaloModalClose.addEventListener('click', closeZaloModal);
  if (zaloModal) {
    zaloModal.addEventListener('click', (e) => {
      if (e.target === zaloModal) closeZaloModal();
    });
  }

  if (zaloDirectLink) {
    zaloDirectLink.addEventListener('click', () => {
      if (!currentZaloMessage) return;
      copyTextToClipboard(currentZaloMessage).then(() => {
        hideZaloManualCopy();
        showZaloCopyStatus('Đã sao chép nội dung');
        if (btnCopyQuote) {
          btnCopyQuote.classList.add('copied');
          if (copyQuoteLabel) copyQuoteLabel.textContent = '✅ Đã sao chép nội dung báo giá';
          clearTimeout(quoteCopyTimer);
          quoteCopyTimer = setTimeout(() => {
            btnCopyQuote.classList.remove('copied');
            if (copyQuoteLabel) copyQuoteLabel.textContent = DEFAULT_COPY_QUOTE_TEXT;
          }, 2500);
        }
      }).catch(() => {
        showZaloManualCopy(currentZaloMessage);
      });
    });
  }

  document.querySelectorAll('.btn-trigger-zalo').forEach(btn => {
    btn.addEventListener('click', (e) => {
      e.preventDefault();
      const productName = btn.getAttribute('data-product');
      const msg = productName
        ? `Chào Xưởng Nhựa Phương Ngọc, tôi cần nhận tư vấn & báo giá sỉ sản phẩm: ${productName}`
        : '';
      openZaloModal(msg, btn);
    });
  });

  if (btnCopyPhone) {
    btnCopyPhone.addEventListener('click', () => {
      copyTextToClipboard(HOTLINE_NUMBER).then(() => {
        hideZaloManualCopy();
        if (copyPhoneLabel) {
          copyPhoneLabel.textContent = '✅ Đã sao chép: 0909 040 288';
          clearTimeout(phoneCopyTimer);
          phoneCopyTimer = setTimeout(() => {
            copyPhoneLabel.textContent = DEFAULT_COPY_PHONE_TEXT;
          }, 2500);
        }
      }).catch(() => {
        showZaloManualCopy(HOTLINE_NUMBER);
      });
    });
  }

  if (btnCopyQuote) {
    btnCopyQuote.addEventListener('click', () => {
      if (!currentZaloMessage) return;
      copyTextToClipboard(currentZaloMessage).then(() => {
        hideZaloManualCopy();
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
        showZaloManualCopy(currentZaloMessage);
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
  function normalizeColors(colors) {
    if (Array.isArray(colors)) {
      return colors.map(c => String(c || '').trim()).filter(Boolean);
    }
    if (typeof colors === 'string') {
      return colors.split(',').map(c => c.trim()).filter(Boolean);
    }
    return [];
  }

  function getColorBadgeClass(colorName) {
    const lower = String(colorName || '').toLowerCase().trim();
    if (lower.includes('vàng') || lower.includes('vang')) return 'color-yellow';
    if (
      lower.includes('xanh dương') ||
      lower.includes('xanh duong') ||
      lower.includes('xanh biển') ||
      lower.includes('xanh bien') ||
      lower.includes('blue')
    ) return 'color-blue';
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
      emptyTd.colSpan = 7;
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
      tr.dataset.specId = String(item.id);

      const tdName = document.createElement('td');
      const strongName = document.createElement('strong');
      strongName.textContent = item.name || '';
      tdName.appendChild(strongName);

      const tdLength = document.createElement('td');
      tdLength.textContent = item.length || '';

      const tdColors = document.createElement('td');
      const colorsList = normalizeColors(item.colors);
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

      const tdAction = document.createElement('td');
      const actionBtn = document.createElement('button');
      actionBtn.type = 'button';
      actionBtn.className = 'btn-spec-quote';
      actionBtn.dataset.specId = String(item.id);
      actionBtn.textContent = 'Chọn báo giá';
      tdAction.appendChild(actionBtn);

      tr.append(tdName, tdLength, tdColors, tdCapacity, tdApp, tdPkg, tdAction);
      tbody.appendChild(tr);
    });
  }

  renderPublicSpecsTable();

  // 6. Quote Calculator (Inline validation safe for Zalo / Messenger WebViews)
  const calculatorSection = document.getElementById('calculator');
  const calcForm = document.getElementById('calcForm');
  const calcProduct = document.getElementById('calcProduct');
  const calcQuantity = document.getElementById('calcQuantity');
  const calcQuantityError = document.getElementById('calcQuantityError');
  const calcColor = document.getElementById('calcColor');
  const calcLockAddonWrap = document.getElementById('calcLockAddonWrap');
  const calcIncludeLock = document.getElementById('calcIncludeLock');
  const calcCustomerName = document.getElementById('calcCustomerName');
  const calcCustomerPhone = document.getElementById('calcCustomerPhone');
  const calcNote = document.getElementById('calcNote');

  const sumProduct = document.getElementById('sumProduct');
  const sumQuantity = document.getElementById('sumQuantity');
  const sumColor = document.getElementById('sumColor');
  const sumLockRow = document.getElementById('sumLockRow');
  const sumPriceNote = document.getElementById('sumPriceNote');
  const btnSendZalo = document.getElementById('btnSendZalo');

  const cropChips = Array.from(document.querySelectorAll('.crop-chip[data-spec-id]'));
  const qtyChips = Array.from(document.querySelectorAll('.qty-chip[data-qty]'));
  const specsTableBody = document.getElementById('specsTableBody');

  const allSpecOptions = [...specsList, CUSTOM_SPEC_OPTION];

  function setQuantityValidationError(hasError) {
    if (calcQuantity) {
      calcQuantity.classList.toggle('is-invalid', hasError);
      if (hasError) calcQuantity.setAttribute('aria-invalid', 'true');
      else calcQuantity.removeAttribute('aria-invalid');
    }
    if (calcQuantityError) {
      calcQuantityError.hidden = !hasError;
    }
  }

  function parseAndFormatQuantity(rawValue) {
    const trimmed = String(rawValue || '').trim();
    if (!trimmed) return { valid: false, formatted: '' };

    const match = trimmed.match(/^([+-]?\d+(?:[.,]\d+)?)\s*(.*)$/);
    if (!match) return { valid: false, formatted: '' };

    const rawNumber = match[1];
    const numericVal = Number(rawNumber.replace(',', '.'));
    if (!Number.isFinite(numericVal) || numericVal <= 0) {
      return { valid: false, formatted: '' };
    }

    const rest = match[2].trim();
    if (!rest) {
      return { valid: true, formatted: `${rawNumber} kg` };
    }

    const hasWeightUnit = /(?:^|[\s/])(kg|kilogram|k[ýy]|gr|gram|g|t[ấa]n|t[ạa]|y[ếe]n)(?:$|[\s.,;)/])/i.test(rest);
    const formatted = hasWeightUnit ? `${rawNumber} ${rest}` : `${rawNumber} kg ${rest}`;
    return { valid: true, formatted };
  }

  function populateCalcProducts() {
    if (!calcProduct) return;
    calcProduct.replaceChildren();

    allSpecOptions.forEach(item => {
      const opt = document.createElement('option');
      opt.value = String(item.id);
      opt.textContent = item.name || '';
      opt.dataset.priceNote = item.priceNote || DEFAULT_PRICE_NOTE;
      calcProduct.appendChild(opt);
    });
  }

  function populateCalcColors(resetToDefault = false) {
    if (!calcColor) return;
    const selectedId = calcProduct ? calcProduct.value : '';
    const matchedItem = allSpecOptions.find(item => String(item.id) === selectedId);
    const itemColors = matchedItem ? normalizeColors(matchedItem.colors) : [];
    const colorsToRender = itemColors.length > 0 ? itemColors : DEFAULT_CUSTOM_COLORS;

    const previousValue = calcColor.value;
    calcColor.replaceChildren();

    colorsToRender.forEach(color => {
      const opt = document.createElement('option');
      opt.value = color;
      opt.textContent = color;
      calcColor.appendChild(opt);
    });

    if (!resetToDefault && previousValue && colorsToRender.includes(previousValue)) {
      calcColor.value = previousValue;
    } else if (colorsToRender.length > 0) {
      calcColor.value = colorsToRender[0];
    }
  }

  function isLockProductSelected() {
    return Boolean(calcProduct && calcProduct.value === '6');
  }

  function syncLockAddonVisibility() {
    const hideLockAddon = isLockProductSelected();
    if (calcLockAddonWrap) {
      calcLockAddonWrap.hidden = hideLockAddon;
    }
    if (hideLockAddon && calcIncludeLock) {
      calcIncludeLock.checked = false;
    }
  }

  function syncSpecSelectionUI(specId) {
    cropChips.forEach(chip => {
      const isActive = chip.dataset.specId === specId;
      chip.classList.toggle('active', isActive);
      chip.setAttribute('aria-pressed', isActive ? 'true' : 'false');
    });

    if (specsTableBody) {
      specsTableBody.querySelectorAll('tr[data-spec-id]').forEach(row => {
        row.classList.toggle('is-selected-row', row.dataset.specId === specId);
      });
    }
  }

  function syncQtyChipState() {
    const normalizedVal = calcQuantity ? calcQuantity.value.trim().toLowerCase() : '';
    qtyChips.forEach(chip => {
      const isMatch = normalizedVal !== '' && (chip.dataset.qty || '').toLowerCase() === normalizedVal;
      chip.classList.toggle('active', isMatch);
      chip.setAttribute('aria-pressed', isMatch ? 'true' : 'false');
    });
  }

  function updateCalcSummary() {
    const selectedOpt = calcProduct && calcProduct.selectedIndex >= 0
      ? calcProduct.options[calcProduct.selectedIndex]
      : null;

    if (sumProduct && selectedOpt) sumProduct.textContent = selectedOpt.textContent;
    if (sumPriceNote && selectedOpt) sumPriceNote.textContent = selectedOpt.dataset.priceNote || DEFAULT_PRICE_NOTE;
    if (sumQuantity && calcQuantity) {
      const qtyVal = calcQuantity.value.trim();
      if (!qtyVal) {
        sumQuantity.textContent = 'Chưa nhập';
      } else {
        const parsed = parseAndFormatQuantity(qtyVal);
        if (parsed.valid) {
          sumQuantity.textContent = parsed.formatted;
          setQuantityValidationError(false);
        } else {
          sumQuantity.textContent = qtyVal;
        }
      }
    }
    if (sumColor && calcColor && calcColor.selectedIndex >= 0) {
      sumColor.textContent = calcColor.options[calcColor.selectedIndex].textContent;
    }
    if (sumLockRow) {
      const includeLock = Boolean(calcIncludeLock && calcIncludeLock.checked && !isLockProductSelected());
      sumLockRow.hidden = !includeLock;
    }
  }

  function selectSpecForQuote(specId, { scroll = true, focusQty = true } = {}) {
    if (!calcProduct) return;
    const idStr = String(specId);
    const hasOption = Array.from(calcProduct.options).some(opt => opt.value === idStr);
    if (!hasOption) return;

    calcProduct.value = idStr;
    populateCalcColors(true);
    syncLockAddonVisibility();
    syncSpecSelectionUI(idStr);
    updateCalcSummary();

    if (scroll && calculatorSection) {
      calculatorSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
    if (focusQty && calcQuantity) {
      try {
        calcQuantity.focus({ preventScroll: true });
      } catch (_) {
        // Older WebViews may not support focus options
      }
    }
  }

  function handleQuoteSubmit(e) {
    if (e) e.preventDefault();

    const product = calcProduct && calcProduct.selectedIndex >= 0
      ? calcProduct.options[calcProduct.selectedIndex].textContent
      : '';
    const parsedQty = parseAndFormatQuantity(calcQuantity ? calcQuantity.value : '');
    const color = calcColor && calcColor.selectedIndex >= 0
      ? calcColor.options[calcColor.selectedIndex].textContent
      : '';
    const includeLock = Boolean(calcIncludeLock && calcIncludeLock.checked && !isLockProductSelected());
    const name = calcCustomerName ? calcCustomerName.value.trim() : '';
    const phone = calcCustomerPhone ? calcCustomerPhone.value.trim() : '';
    const note = calcNote ? calcNote.value.trim() : '';

    if (!parsedQty.valid) {
      setQuantityValidationError(true);
      if (calcQuantity) calcQuantity.focus();
      return;
    }

    setQuantityValidationError(false);
    if (sumQuantity) sumQuantity.textContent = parsedQty.formatted;

    let message = `Chào Xưởng Nhựa Phương Ngọc, tôi cần nhận báo giá sỉ sản phẩm:\n`;
    message += `- Sản phẩm: ${product}\n`;
    message += `- Màu sắc: ${color}\n`;
    message += `- Số lượng dự kiến: ${parsedQty.formatted}\n`;
    if (includeLock) {
      message += `- Kèm phụ kiện: Bộ khóa rút & quai xách nhựa (từ 55.000đ/kg)\n`;
    }
    if (name) message += `- Họ tên khách: ${name}\n`;
    if (phone) message += `- Số điện thoại: ${phone}\n`;
    if (note) message += `- Ghi chú thêm: ${note}\n`;
    message += `Xưởng báo giá sớm giúp tôi nhé!`;

    openZaloModal(message, btnSendZalo || calcForm);
  }

  populateCalcProducts();
  populateCalcColors(true);
  syncLockAddonVisibility();
  if (calcProduct) syncSpecSelectionUI(calcProduct.value);
  syncQtyChipState();
  updateCalcSummary();

  cropChips.forEach(chip => {
    chip.addEventListener('click', () => {
      selectSpecForQuote(chip.dataset.specId, { scroll: true, focusQty: true });
    });
  });

  if (specsTableBody) {
    specsTableBody.addEventListener('click', (e) => {
      const btn = e.target.closest('.btn-spec-quote[data-spec-id]');
      if (!btn) return;
      selectSpecForQuote(btn.dataset.specId, { scroll: true, focusQty: true });
    });
  }

  qtyChips.forEach(chip => {
    chip.addEventListener('click', () => {
      if (!calcQuantity) return;
      calcQuantity.value = chip.dataset.qty || '';
      setQuantityValidationError(false);
      syncQtyChipState();
      updateCalcSummary();
    });
  });

  if (calcProduct) {
    calcProduct.addEventListener('change', () => {
      populateCalcColors(true);
      syncLockAddonVisibility();
      syncSpecSelectionUI(calcProduct.value);
      updateCalcSummary();
    });
  }
  if (calcQuantity) {
    calcQuantity.addEventListener('input', () => {
      syncQtyChipState();
      updateCalcSummary();
    });
  }
  if (calcColor) calcColor.addEventListener('change', updateCalcSummary);
  if (calcIncludeLock) calcIncludeLock.addEventListener('change', updateCalcSummary);
  if (calcForm) calcForm.addEventListener('submit', handleQuoteSubmit);
});
