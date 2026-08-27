const ARROW = '<svg xmlns="http://www.w3.org/2000/svg" height="20" viewBox="0 -960 960 960" width="20" fill="currentColor"><path d="M647-440H160v-80h487L423-744l57-56 320 320-320 320-57-56 224-224Z"/></svg>';

function extractConfig(block) {
  const [linhaTitulo, linhaEndpoint, linhaLimite] = [...block.children];
  const titulo = linhaTitulo?.textContent.trim() || 'Produtos em Destaque';
  let endpoint = linhaEndpoint?.textContent.trim() || 'https://dummyjson.com/products';
  const limite = parseInt(linhaLimite?.textContent.trim(), 10) || 8;

  try {
    const url = new URL(endpoint, window.location.origin);
    url.searchParams.set('limit', String(limite));
    endpoint = url.toString();
  } catch {
    // se não for URL com protocolo, mantém o texto
  }

  return { titulo, endpoint, limite };
}

function renderCards(produtos) {
  const grid = document.createElement('div');
  grid.className = 'product-card-container';
  produtos.forEach((item) => {
    const card = document.createElement('div');
    card.className = 'product-card';
    const preco = typeof item.price === 'number' ? `$ ${item.price.toFixed(2)}` : `$ ${item.price}`;
    const buyUrl = item.buyUrl || `https://dummyjson.com/products/${item.id}`;
    card.innerHTML = `
      <div class="product-card-media"><img src="${item.thumbnail || item.image || ''}" alt="${item.title || ''}" loading="lazy" width="300" height="300"></div>
      <div class="product-info">
        <h3>${item.title || ''}</h3>
        <div class="product-price-link-block">
          <span class="product-price">${preco}</span>
          <a class="product-buy-btn" href="${buyUrl}" target="_blank" rel="noopener noreferrer" aria-label="Comprar ${item.title || ''} (abre em nova aba)">Comprar ${ARROW}</a>
        </div>
      </div>`;
    grid.append(card);
  });
  return grid;
}

function criarSkeleton() {
  const sk = document.createElement('div');
  sk.className = 'product-card-container vitrine-estado';
  for (let i = 0; i < 4; i += 1) {
    const c = document.createElement('div');
    c.className = 'product-card skeleton-card';
    c.innerHTML = '<div class="product-card-media skeleton-media"></div><div class="product-info"><div class="skeleton-line"></div><div class="product-price-link-block"><div class="skeleton-line" style="width:35%"></div><div class="skeleton-btn"></div></div></div>';
    sk.append(c);
  }
  return sk;
}

async function carregar(block, endpoint, limite) {
  try {
    const res = await fetch(endpoint, { signal: AbortSignal.timeout(8000) });
    if (!res.ok) throw new Error();
    const json = await res.json();
    const lista = (json.products || (Array.isArray(json) ? json : [])).slice(0, limite);
    if (!lista.length) throw new Error();
    block.querySelector('.vitrine-estado')?.replaceWith(renderCards(lista));
  } catch (e) {
    const fallback = document.createElement('div');
    fallback.className = 'external-products-fallback vitrine-estado';
    fallback.setAttribute('role', 'alert');
    fallback.innerHTML = `
      <p>Nossa loja virtual está passando por atualizações no momento. Volte em breve para conferir os produtos!</p>
      <button type="button" class="vitrine-retry-btn">Tentar novamente</button>`;
    fallback.querySelector('button').onclick = () => {
      fallback.replaceWith(criarSkeleton());
      carregar(block, endpoint, limite);
    };
    block.querySelector('.vitrine-estado')?.replaceWith(fallback);
  }
}

export default async function decorate(block) {
  const { titulo, endpoint, limite } = extractConfig(block);

  const container = document.createElement('div');
  container.className = 'external-products-container';

  const header = document.createElement('div');
  header.className = 'external-products-header';
  header.innerHTML = `<h2>${titulo}</h2>`;

  container.append(header, criarSkeleton());
  block.replaceChildren(container);
  await carregar(container, endpoint, limite);
}
