import { decorateIcons } from '../../scripts/aem.js';
import { moveInstrumentation } from '../../scripts/scripts.js';

function getNetworkName(url) {
  try {
    const h = new URL(url).hostname.toLowerCase();
    if (h.includes('fb.me')) return 'facebook';
    if (h.includes('x.com')) return 'twitter';
    if (h.includes('youtu.be')) return 'youtube';
    if (h.includes('wa.me')) return 'whatsapp';

    const p = h.split('.');
    if (p.length > 1) {
      if (p[p.length - 2] === 'co' || p[p.length - 2] === 'com') {
        return p[p.length - 3] || p[p.length - 2];
      }
      return p[p.length - 2];
    }
    return h;
  } catch (e) {
    return 'link';
  }
}

/**
 * loads and decorates the block
 * @param {Element} block The block element
 */
export default async function decorate(block) {
  const ul = document.createElement('ul');
  let hasLinks = false;

  [...block.children].forEach((row) => {
    // Check if this row is the boolean block-level field "showText"
    const rawText = row.textContent.trim().toLowerCase();
    if (rawText === 'true' || rawText === 'false') {
      if (rawText === 'true') {
        block.classList.add('with-text');
      }
      // We must preserve the original div for Universal Editor instrumentation
      const hiddenOriginal = document.createElement('div');
      hiddenOriginal.style.display = 'none';
      hiddenOriginal.className = 'social-links-hidden-data';
      while (row.firstElementChild) {
        hiddenOriginal.append(row.firstElementChild);
      }
      ul.append(hiddenOriginal);
      return; // Skip processing as a link item
    }

    const a = row.querySelector('a');
    let url = '';

    if (a) {
      url = a.href;
    } else {
      url = row.textContent.trim();
    }

    if (url && !url.startsWith('http') && url.includes('.')) {
      url = `https://${url}`;
    }

    // We always create an LI so Universal Editor can track the row,
    // even if the URL is temporarily empty during authoring.
    const li = document.createElement('li');
    moveInstrumentation(row, li);

    // Preserve the original DOM elements hidden inside the LI
    // This is CRITICAL for Universal Editor because the inner divs contain the
    // data-aue-prop attributes that map to the fields in the properties panel!
    const hiddenOriginal = document.createElement('div');
    hiddenOriginal.style.display = 'none';
    while (row.firstElementChild) {
      hiddenOriginal.append(row.firstElementChild);
    }
    li.append(hiddenOriginal);

    if (url) {
      hasLinks = true;
      const network = getNetworkName(url);

      const link = document.createElement('a');
      link.href = url;
      link.target = '_blank';
      link.rel = 'noopener noreferrer';
      link.title = `Visit our ${network} page`;
      link.setAttribute('aria-label', network);

      const icon = document.createElement('span');
      icon.className = `icon icon-${network}`;

      const textSpan = document.createElement('span');
      textSpan.className = 'network-name';
      textSpan.textContent = network.charAt(0).toUpperCase() + network.slice(1);

      link.append(icon, textSpan);
      li.append(link);
    } else {
      // Empty item placeholder so it's clickable in Universal Editor canvas
      const emptyPlaceholder = document.createElement('div');
      emptyPlaceholder.className = 'social-link-empty-item';
      emptyPlaceholder.title = 'Novo Link Social (clique para editar)';
      li.append(emptyPlaceholder);
    }

    ul.append(li);
  });

  block.textContent = '';

  if (!hasLinks) {
    const placeholder = document.createElement('div');
    placeholder.className = 'social-links-empty';
    placeholder.textContent = 'Insira os links de suas redes sociais aqui';
    block.append(placeholder);
  }

  block.append(ul);

  decorateIcons(block);
}
