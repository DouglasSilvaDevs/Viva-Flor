(() => {
  'use strict';

  const sections = [
    { id: 'na-brasa', title: 'Na Brasa', intro: 'Toque em um prato para pedir.' },
    { id: 'peixes', title: 'Peixes grelhados', intro: 'Filés de 500 g ao molho Belle Meunière.' },
    { id: 'bacalhau', title: 'Bacalhau', intro: 'Lombo de bacalhau em três preparos.' }
  ];
  // Valores em centavos. Um valor ausente permanece em aberto até a confirmação.
  const dishes = [
    { id: 'galeto', category: 'na-brasa', name: 'Galeto', desc: 'Frango de leite, carne tenra e macia, previamente temperado.', cents: 3800 },
    { id: 'galeto-desossado', category: 'na-brasa', name: 'Galeto desossado', desc: 'Frango de leite desossado e previamente temperado.', cents: 4200 },
    { id: 'file-frango', category: 'na-brasa', name: 'Filé de peito de frango', weight: '450 g', desc: 'Filé de peito de frango aberto, salpicado de alho.', cents: 3700 },
    { id: 'coracao', category: 'na-brasa', name: 'Coração de frango', weight: '300 g', desc: 'Porção de corações de galinha.', cents: 3000 },
    { id: 'picanha', category: 'na-brasa', name: 'Picanha maturada', weight: '600 g', desc: 'Corte especial bovino com fina gordura lateral e textura suculenta, fatiada.', cents: 13000, doneness: true },
    { id: 'file-mignon', category: 'na-brasa', name: 'Filé mignon', weight: '450 g', desc: 'Corte mais macio da carne bovina, pouca gordura.', cents: 8400, doneness: true },
    { id: 'maminha', category: 'na-brasa', name: 'Maminha maturada', weight: '500 g', desc: 'Corte triangular da alcatra.', cents: 7200, doneness: true },
    { id: 'contra-file', category: 'na-brasa', name: 'Contra filé grill', weight: '450 g', desc: 'Corte de carne bovina com gordura lateral e sabor acentuado.', cents: 6500, doneness: true },
    { id: 'ancho', category: 'na-brasa', name: 'Bife de ancho', weight: '400 g', desc: 'Corte da dianteira do contra filé, com alto marmoreio.', cents: 6300, doneness: true },
    { id: 'prime-rib', category: 'na-brasa', name: 'Prime rib', weight: 'Peso variável', desc: 'Corte da costela, retirado do começo do contra filé, saboroso e macio.', cents: null, consult: true },
    { id: 't-bone', category: 'na-brasa', name: 'T-Bone', weight: 'Peso variável', desc: 'Filé mignon e contra filé em um único corte em T.', cents: null, consult: true },
    { id: 'salmao', category: 'peixes', name: 'Salmão', weight: '500 g', desc: 'Filé grelhado ao molho Belle Meunière.', cents: 12500 },
    { id: 'tilapia', category: 'peixes', name: 'Tilápia', weight: '500 g', desc: 'Filé grelhado ao molho Belle Meunière.', cents: 9900 },
    { id: 'truta', category: 'peixes', name: 'Truta', weight: '500 g', desc: 'Filé grelhado ao molho Belle Meunière.', cents: 9600 },
    { id: 'dourado', category: 'peixes', name: 'Dourado', weight: '500 g', desc: 'Filé grelhado ao molho Belle Meunière.', cents: 9800 },
    { id: 'bacalhau-moda', category: 'bacalhau', name: 'À moda', desc: 'Assado na brasa com arroz de brócolis, batata corada, ovos cozidos, pimentão, cebola, tomate e azeitonas pretas.', cents: 25000 },
    { id: 'bacalhau-portuguesa', category: 'bacalhau', name: 'À portuguesa', desc: 'Bacalhau cozido com batata cozida, ovo, cebola e alho.', cents: 25000 },
    { id: 'bacalhau-porto', category: 'bacalhau', name: 'Ao Porto', desc: 'Bacalhau cozido com arroz de brócolis, azeitonas pretas e alho.', cents: 25000 }
  ];
  const dishById = new Map(dishes.map(dish => [dish.id, dish]));
  // Valores de itens com tamanho ou opção variáveis permanecem em aberto.
  const pdfPrices = [
    [],
    [83,43,6,17,35,39,16,9,15,19,14,10],
    [93,75,82,146,92,74,79,120,102,108,185,167,175,139,121,129,89,92,65,67,39,42],
    [],
    [null,null,null,37,null,null,37,null,37,27,null,null,9,16,27],
    [7,10,25,25,15,9,13,22,null,18,29,null,29,29,29],
    [55,55,46,46,38,48,43,56,36,53,36],
    [64,64,53,89,48,50,49,64,64],
    [null,42,10,25,26,45,69,79,18,53,85,65,29,89,65],
    [25,25,25,25,25,15,15,25,25],
    [9,9,8,7,7,8,7,4.5,18,5.9,7.9,7.9,null,null,null,8,9,16,12,10,19,20,29,28,20,28,8],
    [],
    [null,null,null,null,null,null,null,null,null,null,null,null,10,10,10,10,10,24,24,24,24,24,24,24,24,24,24,24,24],
    [24,28,30,13,15,10,30,12,8,8,25,15,12,10,10,12,15,15,15,18,18,18,18,25,25,25,25,25,25,30,12,12,25,25,10],
    [43,38,43,38,35,39,42,38,42,44,38,35,42,84,42,42,37,34,75,38,37,35]
  ];
  function ensurePdfDish(id) {
    if (dishById.has(id)) return dishById.get(id);
    if (typeof id !== 'string' || !id.startsWith('pdf:')) return null;
    const match = /^pdf:(\d{1,2}):(\d{1,3}|outro)(?::(.*))?$/.exec(id);
    if (!match) return null;
    const pageIndex = Number(match[1]);
    const page = window.PDF_MENU_PAGES[pageIndex];
    if (!page) return null;
    let name;
    let amount = null;
    if (match[2] === 'outro') {
      try { name = decodeURIComponent(match[3] || '').trim().slice(0,100); } catch { return null; }
    } else {
      const itemIndex = Number(match[2]);
      const item = page.items[itemIndex];
      if (!item || Array.isArray(item)) return null;
      name = item;
      amount = pdfPrices[pageIndex]?.[itemIndex] ?? null;
    }
    if (!name) return null;
    const itemIndex = match[2] === 'outro' ? -1 : Number(match[2]);
    const details = window.MENU_DETAILS;
    let desc = details.descriptions[pageIndex]?.[itemIndex] || '';
    if (!desc && pageIndex === 2 && itemIndex < 16) {
      if (name.includes('à moda')) desc = 'Acompanha fritas, arroz de brócolis e farofa de ovo.';
      else if (name.includes('à francesa')) desc = 'Acompanha cebola, presunto, batata palha, ervilha e pimenta-do-reino.';
      else if (name.includes('Viva Flor')) desc = 'Guarnição à francesa com palmito, ovo frito e tomate.';
    }
    const portion = details.portions[id];
    const choice = details.choices[id];
    const isBeef = /picanha|filé mignon|contra filé|maminha/i.test(name);
    const doneness = isBeef && ((pageIndex === 2 && itemIndex < 16) || (pageIndex === 6 && itemIndex < 4));
    const dish = { id, category:'pdf', pageIndex, name, desc, doneness,
      variants:portion?.options.map(([label, value]) => ({ label, cents:value == null ? null : Math.round(value * 100) })) || null,
      variantLabel:portion?.label, priceHint:portion?.hint, choice,
      cents:amount == null ? null : Math.round(amount * 100) };
    dishById.set(id, dish);
    return dish;
  }
  const points = ['Malpassado', 'Ao ponto', 'Bem passado'];
  const priceFormatter = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' });
  const storageKey = 'vivaflor.cardapio.demonstracao.v1';
  const dialog = document.getElementById('dialog');
  const panel = document.getElementById('panel');
  const notices = document.getElementById('notice');
  const icons = {
    table: '<path d="M3 8h18v3H3zM6 11v9m12-9v9M5 5h14"/>',
    receipt: '<path d="M5 3h14v18l-2-1.5-2 1.5-3-1.5L9 21l-2-1.5L5 21V3Z"/><path d="M8.5 7.5h7m-7 4h7m-7 4h4"/>',
    bag: '<path d="M5 8h14l1 12H4L5 8Z"/><path d="M9 9V7a3 3 0 0 1 6 0v2"/>',
    next: '<path d="m9 5 7 7-7 7"/>',
    arrow: '<path d="M4 12h15m-6-6 6 6-6 6"/>',
    close: '<path d="m6 6 12 12M18 6 6 18"/>',
    minus: '<path d="M5 12h14"/>',
    plus: '<path d="M5 12h14m-7-7v14"/>',
    check: '<path d="m4 12 5 5L20 6"/>',
    print: '<path d="M7 8V3h10v5M7 17H4v-7h16v7h-3"/><path d="M7 14h10v7H7zM17 11h.1"/>',
    history: '<path d="M3 6v5h5M4 10a8 8 0 1 1 1 7"/><path d="M12 7v5l3 2"/>',
    edit: '<path d="m14 5 5 5M4 20l4-1 12-12-4-4L4 15v5Z"/>',
    trash: '<path d="M4 7h16m-13 0 1 13h8l1-13M9 7V4h6v3"/>'
  };
  const esc = value => String(value ?? '').replace(/[&<>"']/g, character => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;' })[character]);
  const icon = key => '<svg class="ico" aria-hidden="true" focusable="false" viewBox="0 0 24 24">' + (icons[key] || '') + '</svg>';
  const money = cents => priceFormatter.format(cents / 100);
  const sectionName = dish => dish.category === 'pdf'
    ? window.PDF_MENU_PAGES[dish.pageIndex]?.title || 'Cardápio'
    : sections.find(section => section.id === dish.category)?.title || 'Cardápio';
  const priceLabel = dish => {
    if (dish.consult) return 'Sob consulta';
    if (dish.variants) {
      const prices = dish.variants.map(option => option.cents).filter(value => value != null);
      if (prices.length) return 'A partir de ' + money(Math.min(...prices));
      return 'Sob consulta';
    }
    return dish.cents == null ? 'A confirmar' : money(dish.cents);
  };
  const dishLabel = dish => dish.category === 'bacalhau' ? 'Bacalhau ' + dish.name.charAt(0).toLocaleLowerCase('pt-BR') + dish.name.slice(1) : dish.name;
  const itemCount = lines => lines.reduce((count, line) => count + line.qty, 0);
  const unitCents = line => Object.hasOwn(line, 'unitCents') ? line.unitCents : dishById.get(line.id).cents;
  const knownTotal = lines => lines.reduce((sum, line) => sum + (unitCents(line) ?? 0) * line.qty, 0);
  const hasPending = lines => lines.some(line => unitCents(line) == null);
  const allPending = lines => lines.length > 0 && lines.every(line => unitCents(line) == null);
  const sumLabel = lines => allPending(lines) ? 'A confirmar' : money(knownTotal(lines));
  const countLabel = count => count === 1 ? '1 item' : count + ' itens';
  function loadLines(input) {
    if (!Array.isArray(input)) return [];
    return input.filter(line => line && (dishById.has(line.id) || ensurePdfDish(line.id)) && Number.isInteger(line.qty) && line.qty > 0 && line.qty <= 99 && (!dishById.get(line.id).doneness || !line.point || points.includes(line.point))).map(line => {
      const result = { id:line.id, point:line.point || '', qty:line.qty,
        note:typeof line.note === 'string' ? line.note.slice(0,180) : '',
        variant:typeof line.variant === 'string' ? line.variant.slice(0,100) : '',
        choice:typeof line.choice === 'string' ? line.choice.slice(0,180) : '' };
      if (line.unitCents === null || (Number.isSafeInteger(line.unitCents) && line.unitCents >= 0)) result.unitCents = line.unitCents;
      return result;
    });
  }
  function restore() {
    try {
      const data = JSON.parse(localStorage.getItem(storageKey) || '{}');
      const serial = Number.isSafeInteger(data.serial) && data.serial >= 0 ? data.serial : 0;
      const last = data.last;
      const lines = loadLines(last?.lines);
      const validLast = lines.length && Number.isSafeInteger(last.no) && last.no > 0 && Number.isFinite(Date.parse(last.at));
      return { cart:loadLines(data.cart), table:typeof data.table === 'string' ? data.table.slice(0,20) : '',
        serial:Math.max(serial, validLast ? last.no : 0),
        last:validLast ? { no:last.no, at:last.at, table:typeof last.table === 'string' ? last.table.slice(0,20) : '', lines } : null };
    } catch { return { cart:[], table:'', serial:0, last:null }; }
  }
  const state = restore();
  let draft = null;
  let screen = '';
  let noticeTimer;
  let opener = null;
  let closingPanel = false;
  let closeTimer;
  function save() {
    try { localStorage.setItem(storageKey, JSON.stringify(state)); } catch { /* The active session still works when storage is unavailable. */ }
  }
  function notify(message) {
    clearTimeout(noticeTimer);
    notices.textContent = message;
    notices.classList.add('on');
    noticeTimer = setTimeout(() => notices.classList.remove('on'), 2300);
  }
  function renderMenu() {
    const pages = window.PDF_MENU_PAGES;
    document.querySelector('.index-links').innerHTML = pages.map((page, index) =>
      '<a href="#pagina-' + (index + 1) + '"' + (index === 0 ? ' aria-current="location"' : '') + '>' + esc(page.short) + '</a>'
    ).join('');
    const photos = {
      2:['sugestoes.jpg','Galeto assado'],
      7:['executivos-mar.jpg','Salmão grelhado'],
      8:['petiscos.jpg','Petiscos servidos à mesa'],
      11:['cervejas.png','Cervejas'],
      12:['drinks.png','Drinks da casa']
    };
    const photoSrc = file => window.EMBEDDED_PHOTOS?.[file] || 'assets/imagens/fotos/' + file;
    const dailyPhotos = [['segunda','Segunda-feira'],['terca','Terça-feira'],['quarta','Quarta-feira'],['quinta','Quinta-feira'],['sexta','Sexta-feira']];
    document.getElementById('sections').innerHTML = pages.map((page, index) => {
      const rows = page.items.map((entry, itemIndex) => {
        const id = Array.isArray(entry) ? entry[1] : 'pdf:' + index + ':' + itemIndex;
        const dish = dishById.get(id) || ensurePdfDish(id);
        if (!dish) return '';
        const name = Array.isArray(entry) ? entry[0].replace(/\s*\([^)]*\)\s*$/, '') : entry;
        return (
        '<div class="menu-row"><button class="dish-button" type="button" data-dish="' + dish.id + '" aria-haspopup="dialog">' +
        '<span class="dish-text"><span class="dish-title-line"><span class="dish-name">' + esc(name) + '</span>' +
        (dish.weight ? '<span class="weight">' + esc(dish.weight) + '</span>' : '') + '</span>' +
        (dish.desc ? '<span class="dish-desc">' + esc(dish.desc) + '</span>' : '') + '</span>' +
        '<span class="dish-price' + (dish.cents == null && !dish.variants ? ' pending' : '') + '">' + esc(priceLabel(dish)) +
        '</span><span class="row-arrow">' + icon('next') + '</span></button></div>');
      }).join('');
      let picture = '';
      if (photos[index]) {
        const [file, alt] = photos[index];
        const type = index === 11 || index === 12 ? ' food-photo-cutout' : '';
        picture = '<div class="food-photo' + type + '"><img loading="lazy" src="' + photoSrc(file) + '" alt="' + esc(alt) + '"></div>';
      }
      if (index === 14) {
        picture = '<div class="daily-photos">' + dailyPhotos.map(([file,label]) =>
          '<figure><img loading="lazy" src="' + photoSrc(file + '.jpg') + '" alt=""><figcaption>' + esc(label) + '</figcaption></figure>'
        ).join('') + '</div>';
      }
      const heading = index ? 'h2' : 'h1';
      return '<section class="menu-section" id="pagina-' + (index + 1) + '" aria-labelledby="title-' + index + '">' + picture +
        '<div class="section-head"><' + heading + ' id="title-' + index + '">' + esc(page.title) + '</' + heading + '><span class="rule" aria-hidden="true"></span></div>' +
        (index === 0 ? '<p class="section-sub">Toque em um item para fazer seu pedido.</p>' : '') +
        '<div class="dish-list">' + rows + '</div></section>';
    }).join('');
    document.querySelectorAll('[data-icon]').forEach(element => {element.innerHTML = icon(element.dataset.icon);});
  }
  function itemDetails(line, includeNote = false) {
    const dish = dishById.get(line.id);
    const fields = [dish.weight, line.variant, line.choice, line.point, dish.consult ? 'Consulta de peso e valor' : ''].filter(Boolean);
    if (includeNote && line.note) fields.push(line.note);
    return fields.join(' · ');
  }
  function lineValue(line) {
    const dish = dishById.get(line.id);
    return unitCents(line) == null ? 'A confirmar' : money(unitCents(line) * line.qty);
  }
  function totalMarkup(lines) {
    const pending = hasPending(lines);
    const label = pending && !allPending(lines) ? 'Subtotal conhecido' : 'Subtotal';
    return '<div class="summary-total"><span>' + label + '</span><strong>' + sumLabel(lines) + '</strong></div>' +
      (pending ? '<p class="totals-note">Itens com valor em aberto dependem de confirmação.</p>' : '');
  }
  function renderCart() {
    const count = itemCount(state.cart);
    const tableText = state.table ? 'Mesa ' + state.table : 'Definir mesa';
    document.getElementById('current-table').textContent = tableText;
    document.getElementById('ticket-table').textContent = state.table ? 'Mesa ' + state.table : 'Mesa não informada';
    const sideContents = count ? '<ul class="mini-lines">' + state.cart.map(line => {
      const dish = dishById.get(line.id);
      return '<li><div class="mini-top"><strong>' + line.qty + ' × ' + esc(dishLabel(dish)) + '</strong><span>' + lineValue(line) + '</span></div>' +
        (itemDetails(line) ? '<div class="mini-detail">' + esc(itemDetails(line)) + '</div>' : '') + '</li>';
    }).join('') + '</ul>' : '<div class="empty-side"><strong>Ainda sem itens</strong><p>Toque em um prato do cardápio para montar o pedido da mesa.</p></div>';
    document.getElementById('side-content').innerHTML = sideContents + totalMarkup(state.cart) +
      '<button class="primary full review-button" type="button" data-action="review"' + (!count ? ' disabled' : '') + '>Revisar pedido <span class="btn-arrow">' + icon('arrow') + '</span></button>';
    document.getElementById('dock').innerHTML = '<button type="button" class="dock-btn" data-action="review" aria-label="Ver pedido, ' + countLabel(count) + '"><span class="dock-name">' + icon('bag') +
      'Meu pedido</span><span class="dock-value">' + countLabel(count) + (count ? ' · ' + sumLabel(state.cart) : '') + icon('next') + '</span></button>';
    document.getElementById('side-last').hidden = !state.last;
    document.getElementById('foot-last').hidden = !state.last;
  }
  function panelTop(label) {
    return '<div class="panel-top"><span class="panel-kicker">' + label + '</span><button type="button" class="icon-btn" data-action="back" aria-label="Fechar">' + icon('close') + '</button></div>';
  }
  function present(name, html) {
    const newDialog = !dialog.open;
    const previousScreen = screen;
    if (closingPanel) return;
    if (newDialog) opener = document.activeElement;
    screen = name;
    panel.classList.remove('panel-enter');
    panel.innerHTML = html;
    if (newDialog) {
      dialog.showModal();
      document.body.classList.add('in-dialog');
    } else if (previousScreen !== name) {
      void panel.offsetWidth;
      panel.classList.add('panel-enter');
    }
    dialog.scrollTop = 0;
    panel.querySelector('#dialog-title')?.focus({ preventScroll:true });
  }
  function finishClose() {
    if (!closingPanel) return;
    closingPanel = false;
    clearTimeout(closeTimer);
    dialog.removeEventListener('animationend', onCloseAnimationEnd);
    dialog.close();
    dialog.classList.remove('is-closing');
    panel.classList.remove('panel-enter');
    document.body.classList.remove('in-dialog');
    if (opener instanceof HTMLElement && opener.isConnected) opener.focus({ preventScroll:true });
    else {
      const target = window.matchMedia('(max-width:900px)').matches ? document.querySelector('.dock-btn') : document.querySelector('[data-dish]');
      target?.focus({ preventScroll:true });
    }
    screen = '';
    draft = null;
  }
  function onCloseAnimationEnd(event) {
    if (event.target === dialog && !event.pseudoElement && (event.animationName === 'dialog-out' || event.animationName === 'sheet-out')) finishClose();
  }
  function closePanel() {
    if (!dialog.open || closingPanel) return;
    closingPanel = true;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) { finishClose(); return; }
    dialog.addEventListener('animationend', onCloseAnimationEnd);
    dialog.classList.add('is-closing');
    closeTimer = setTimeout(finishClose, 350);
  }
  function goBack() {
    if (screen === 'dish' && draft?.editIndex != null) { showReview(); return; }
    closePanel();
  }
  function openDish(id, editIndex = null) {
    const dish = dishById.get(id);
    if (!dish) return;
    const current = editIndex == null ? null : state.cart[editIndex];
    draft = { id, editIndex, qty:current?.qty ?? 1 };
    const idea = dish.consult ? '<p class="consult-note">Este corte tem peso variável. A consulta vai destacada na comanda para o garçom confirmar peso e valor.</p>' :
      dish.priceHint ? '<p class="consult-note">' + esc(dish.priceHint) + '</p>' :
      dish.cents == null && !dish.variants ? '<p class="consult-note">O valor deste item será confirmado pelo atendimento.</p>' : '';
    const variantOptions = dish.variants ? '<fieldset class="field"><legend class="form-label">' + esc(dish.variantLabel || 'Opção') +
      ' <small>Escolha uma opção</small></legend><div class="choices choice-list">' +
      dish.variants.map((option, index) => '<label class="choice"><input type="radio" name="variant" value="' + index + '"' +
        (current?.variant === option.label ? ' checked' : '') + '><span>' + esc(option.label) +
        (option.cents == null ? ' · a confirmar' : ' · ' + money(option.cents)) + '</span></label>').join('') +
      '</div><p class="short-error" id="variant-error" role="alert" hidden>Escolha uma opção para continuar.</p></fieldset>' : '';
    const choiceOptions = dish.choice ? '<fieldset class="field"><legend class="form-label">' + esc(dish.choice[0]) +
      ' <small>Escolha uma opção</small></legend><div class="choices choice-list">' +
      dish.choice[1].map((option, index) => '<label class="choice"><input type="radio" name="choice" value="' + index + '"' +
        (current?.choice === option ? ' checked' : '') + '><span>' + esc(option) + '</span></label>').join('') +
      '</div><p class="short-error" id="choice-error" role="alert" hidden>Escolha uma opção para continuar.</p></fieldset>' : '';
    const pointOptions = dish.doneness ? '<fieldset class="field"><legend class="form-label">Ponto da carne <small>Escolha uma opção</small></legend><div class="choices">' +
      points.map((point, index) => '<label class="choice"><input type="radio" name="point" value="' + index + '"' + (current?.point === point ? ' checked' : '') + '><span>' + point + '</span></label>').join('') +
      '</div><p class="short-error" id="point-error" role="alert" hidden>Escolha o ponto da carne para continuar.</p></fieldset>' : '';
    present('dish', panelTop(esc(sectionName(dish))) + '<h2 tabindex="-1" class="panel-title" id="dialog-title">' + esc(dishLabel(dish)) + '</h2>' +
      '<div class="panel-price"><span>' + priceLabel(dish) + '</span>' + (dish.weight ? '<span class="weight">' + esc(dish.weight) + '</span>' : '') +
      '</div>' + (dish.desc ? '<p class="panel-description">' + esc(dish.desc) + '</p>' : '') + idea + '<form id="dish-form">' + variantOptions + choiceOptions + pointOptions +
      '<div class="field"><label for="line-note" class="form-label">Observações <small>Opcional</small></label><textarea id="line-note" class="note-input" maxlength="180" rows="2" placeholder="Algum detalhe para a cozinha?">' + esc(current?.note || '') + '</textarea></div>' +
      '<div class="quantity-line"><span class="form-label">Quantidade</span><div class="step"><button type="button" data-action="less" aria-label="Diminuir quantidade">' + icon('minus') +
      '</button><output id="qty" aria-label="Quantidade" aria-live="polite">' + draft.qty + '</output><button type="button" data-action="more" aria-label="Aumentar quantidade">' + icon('plus') +
      '</button></div></div><div class="dialog-actions"><button class="primary" type="submit">' + (current ? 'Salvar alteração' : dish.consult ? 'Adicionar consulta' : 'Adicionar ao pedido') +
      '<span class="btn-arrow">' + icon(current ? 'check' : 'plus') + '</span></button></div></form>');
    syncQty();
  }
  function syncQty() {
    panel.querySelector('#qty').textContent = draft.qty;
    panel.querySelector('[data-action="less"]').disabled = draft.qty <= 1;
    panel.querySelector('[data-action="more"]').disabled = draft.qty >= 99;
  }
  function addDish() {
    if (!draft) return;
    const dish = dishById.get(draft.id);
    const variantValue = panel.querySelector('input[name="variant"]:checked')?.value;
    const choiceValue = panel.querySelector('input[name="choice"]:checked')?.value;
    const pointValue = panel.querySelector('input[name="point"]:checked')?.value;
    if (dish.variants && variantValue == null) {
      panel.querySelector('#variant-error').hidden = false;
      panel.querySelector('input[name="variant"]').focus();
      return;
    }
    if (dish.choice && choiceValue == null) {
      panel.querySelector('#choice-error').hidden = false;
      panel.querySelector('input[name="choice"]').focus();
      return;
    }
    if (dish.doneness && pointValue == null) {
      panel.querySelector('#point-error').hidden = false;
      panel.querySelector('input[name="point"]').focus();
      return;
    }
    const selectedVariant = dish.variants ? dish.variants[Number(variantValue)] : null;
    const line = { id:dish.id, qty:draft.qty, point:dish.doneness ? points[Number(pointValue)] : '',
      variant:selectedVariant?.label || '', choice:dish.choice ? dish.choice[1][Number(choiceValue)] : '',
      unitCents:selectedVariant ? selectedVariant.cents : dish.cents, note:panel.querySelector('#line-note').value.trim().slice(0,180) };
    const editing = draft.editIndex != null;
    if (editing) state.cart[draft.editIndex] = line;
    else {
      const same = state.cart.find(item => item.id === line.id && item.point === line.point && item.note === line.note &&
        item.variant === line.variant && item.choice === line.choice && unitCents(item) === line.unitCents && item.qty + line.qty <= 99);
      if (same) same.qty += line.qty;
      else state.cart.push(line);
    }
    save();
    renderCart();
    if (editing) showReview();
    else {
      closePanel();
      notify(dish.consult ? 'Consulta adicionada ao pedido.' : dishLabel(dish) + ' no pedido da mesa.');
    }
  }
  function showTable() {
    present('table', panelTop('Identificação') + '<h2 tabindex="-1" class="panel-title" id="dialog-title">Identificar mesa</h2>' +
      '<form id="table-form"><label class="form-label" for="table-number">Número ou nome da mesa</label>' +
      '<input id="table-number" class="note-input table-input" maxlength="20" required autocomplete="off" placeholder="Ex.: 05" value="' + esc(state.table) + '">' +
      '<div class="dialog-actions"><button class="primary" type="submit">Salvar mesa ' + icon('check') + '</button></div></form>');
  }
  function showReview() {
    draft = null;
    const rows = state.cart.map((line,index) => {
      const dish = dishById.get(line.id);
      return '<div class="cart-line">' + (dish.consult ? '<div class="cart-kind">Consulta</div>' : '') + '<div class="cart-line-top"><strong>' + line.qty + ' × ' + esc(dishLabel(dish)) +
        '</strong><span>' + lineValue(line) + '</span></div>' + (itemDetails(line) ? '<p>' + esc(itemDetails(line)) + '</p>' : '') +
        (line.note ? '<p>Obs.: ' + esc(line.note) + '</p>' : '') + '<div class="cart-tools"><button type="button" class="text-btn" data-edit="' + index + '">' + icon('edit') +
        'Editar</button><button type="button" class="remove-btn" data-remove="' + index + '" aria-label="Remover ' + esc(dishLabel(dish)) + '">' + icon('trash') + 'Remover</button></div></div>';
    }).join('');
    const order = rows ? '<div class="cart-items">' + rows + '</div>' + totalMarkup(state.cart) + '<p class="cart-note">Ao confirmar, a comanda de teste fica disponível neste aparelho.</p>' :
      '<p class="cart-empty">Seu pedido está vazio. Escolha um prato no cardápio para começar.</p>';
    present('review', panelTop('Pedido · Demonstração') + '<h2 tabindex="-1" class="panel-title" id="dialog-title">Revisar pedido</h2>' +
      order + (rows ? '<div class="field"><label for="review-table" class="form-label">Número ou nome da mesa</label><input id="review-table" class="note-input table-input" maxlength="20" required autocomplete="off" placeholder="Ex.: 05" value="' + esc(state.table) + '"></div>' : '') +
      '<div class="dialog-actions"><button type="button" class="secondary" data-action="close">Voltar ao cardápio</button>' +
      (rows ? '<button type="button" class="primary" data-action="confirm">Finalizar pedido ' + icon('check') + '</button>' : '') + '</div>');
  }
  function receiptMarkup(receipt) {
    const number = String(receipt.no).padStart(3,'0');
    const stamp = new Date(receipt.at).toLocaleString('pt-BR',{ day:'2-digit',month:'2-digit',year:'numeric',hour:'2-digit',minute:'2-digit' });
    const rows = receipt.lines.map(line => {
      const dish = dishById.get(line.id);
      return '<div class="receipt-line">' + (dish.consult ? '<div class="cart-kind">Consulta para o garçom</div>' : '') + '<div class="cart-line-top"><b>' +
        line.qty + ' × ' + esc(dishLabel(dish)) + '</b><span class="line-price">' + lineValue(line) + '</span></div>' +
        (itemDetails(line) ? '<p>' + esc(itemDetails(line)) + '</p>' : '') + (line.note ? '<p>Obs.: ' + esc(line.note) + '</p>' : '') + '</div>';
    }).join('');
    return '<div class="paper-receipt"><div class="receipt-head"><strong>' + (receipt.table ? 'Mesa ' + esc(receipt.table) : 'Mesa não informada') + '</strong><span>Comanda #' + number + '</span></div><p class="receipt-time">' + esc(stamp) +
      ' · Demonstração</p>' + rows + totalMarkup(receipt.lines) + '</div>';
  }
  function showReceipt() {
    if (!state.last) return;
    const receipt = receiptMarkup(state.last);
    document.getElementById('printout').innerHTML = '<h1>Viva Flor Galeto · Comanda de teste</h1>' + receipt;
    present('receipt', panelTop(icon('receipt') + ' Demonstração') + '<h2 tabindex="-1" class="panel-title" id="dialog-title">Comanda de teste</h2>' +
      receipt + '<div class="dialog-actions"><button type="button" class="secondary" data-action="print">' + icon('print') +
      'Imprimir comanda</button><button type="button" class="primary" data-action="close">Voltar ao cardápio</button></div>');
  }
  function confirmOrder() {
    if (screen !== 'review' || !state.cart.length) return;
    const tableInput = panel.querySelector('#review-table');
    const table = tableInput.value.trim().slice(0,20);
    if (!table) { tableInput.setCustomValidity('Informe a mesa para identificar o pedido.'); tableInput.reportValidity(); tableInput.setCustomValidity(''); tableInput.focus(); return; }
    state.table = table;
    state.serial += 1;
    state.last = { no:state.serial, at:new Date().toISOString(), table, lines:state.cart.map(line => ({...line})) };
    state.cart = [];
    save();
    renderCart();
    showReceipt();
  }
  document.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button) return;
    if (button.dataset.dish) { openDish(button.dataset.dish); return; }
    if (button.id === 'side-last' || button.id === 'foot-last') { showReceipt(); return; }
    if (button.dataset.edit != null) {
      const index = Number(button.dataset.edit);
      if (state.cart[index]) openDish(state.cart[index].id,index);
      return;
    }
    if (button.dataset.remove != null) {
      state.cart.splice(Number(button.dataset.remove),1);
      save(); renderCart(); showReview();
      return;
    }
    switch(button.dataset.action) {
      case 'less': if (draft) { draft.qty = Math.max(1,draft.qty-1); syncQty(); } break;
      case 'more': if (draft) { draft.qty = Math.min(99,draft.qty+1); syncQty(); } break;
      case 'review': showReview(); break;
      case 'confirm': confirmOrder(); break;
      case 'table': showTable(); break;
      case 'print': window.print(); break;
      case 'back': goBack(); break;
      case 'close': closePanel(); break;
    }
  });
  panel.addEventListener('submit', event => {
    if (event.target.id === 'dish-form') { event.preventDefault(); addDish(); }
    if (event.target.id === 'table-form') {
      event.preventDefault();
      const table = panel.querySelector('#table-number').value.trim().slice(0,20);
      if (!table) return;
      state.table = table;
      save(); renderCart(); closePanel(); notify('Mesa ' + table + ' identificada.');
    }
  });
  panel.addEventListener('change', event => {
    if (event.target.name === 'point') panel.querySelector('#point-error').hidden = true;
    if (event.target.name === 'variant') panel.querySelector('#variant-error').hidden = true;
    if (event.target.name === 'choice') panel.querySelector('#choice-error').hidden = true;
  });
  panel.addEventListener('input', event => {
    if (event.target.id === 'review-table') {
      state.table = event.target.value.trim().slice(0,20);
      save(); renderCart();
    }
  });
  dialog.addEventListener('cancel', event => { event.preventDefault(); goBack(); });
  dialog.addEventListener('click', event => { if (event.target === dialog) goBack(); });
  let activeSection = '';
  function activateSection(id) {
    if (activeSection === id) return;
    activeSection = id;
    document.querySelectorAll('.index-links a').forEach(link => {
      if (link.hash === '#' + id) link.setAttribute('aria-current','location');
      else link.removeAttribute('aria-current');
    });
    const list = document.querySelector('.index-links');
    const active = list.querySelector('[aria-current]');
    if (!active) return;
    const bounds = list.getBoundingClientRect();
    const item = active.getBoundingClientRect();
    const distance = item.left < bounds.left ? item.left - bounds.left - 8 : item.right > bounds.right ? item.right - bounds.right + 8 : 0;
    if (distance) list.scrollBy({left:distance, behavior:window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth'});
  }
  let pendingScroll = false;
  function syncSection() {
    pendingScroll = false;
    const threshold = window.innerHeight * .32;
    let id = 'pagina-1';
    for (let index = 0; index < window.PDF_MENU_PAGES.length; index++) {
      const sectionId = 'pagina-' + (index + 1);
      if (document.getElementById(sectionId).getBoundingClientRect().top <= threshold) id = sectionId;
    }
    if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 3) id = 'pagina-15';
    activateSection(id);
  }
  window.addEventListener('scroll', () => {
    if (!pendingScroll) { pendingScroll = true; requestAnimationFrame(syncSection); }
  }, {passive:true});
  renderMenu();
  renderCart();
  syncSection();
})();
