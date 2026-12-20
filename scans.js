// The original bundles can stay in the offline cache as files. Slice a single
// data URL from the Blob rather than evaluating all 40 MB of image scripts.
(() => {
  const files = ['q-images-1.js', 'q-images-2.js', 'sol-images.js', 'tests-extra.js'];
  const pending = new Map();
  const valid = /^data:image\/(?:png|jpeg|webp);base64,[a-z0-9+/=]+$/i;
  function bundle(file) {
    if (!pending.has(file)) {
      pending.set(file, fetch(file).then(response => {
        if (!response.ok) throw Error('Could not open scan file');
        return response.blob();
      }).catch(err => {
        pending.delete(file);
        throw err;
      }));
    }
    return pending.get(file);
  }
  async function read(key) {
    if (valid.test(key)) return key;
    if (!/^[0-3]-\d+-\d+$/.test(key)) throw Error('Unknown scan');
    const [file,start,size] = key.split('-').map(Number);
    const data = await bundle(files[file]);
    const url = await data.slice(start, start + size).text();
    if (!valid.test(url)) throw Error('Invalid scan');
    return url;
  }
  window.showScan = async (img,key) => {
    const ref = key || '';
    if (img.dataset.ref === ref) return;
    img.dataset.ref = ref;
    img.removeAttribute('src');
    if (!ref) return;
    const label = img.dataset.label || (img.dataset.label = img.alt || 'Question diagram');
    img.alt = 'Loading ' + label.toLowerCase() + '…';
    try {
      const url = await read(ref);
      // Moving to a new question must never show a late image for the last one.
      if (img.dataset.ref !== ref) return;
      img.alt = label;
      img.src = url;
    } catch {
      if (img.dataset.ref !== ref) return;
      img.alt = label + ' unavailable. Reconnect and reopen to retry.';
      delete img.dataset.ref;
    }
  };
  const visible = new IntersectionObserver(entries => {
    for (const {target, isIntersecting} of entries) {
      if (!target.isConnected) continue;
      const img = target.firstElementChild;
      if (img && isIntersecting) window.showScan(img, target.dataset.ref);
    }
  }, {rootMargin:'240px 0px'});
  customElements.define('sunny-scan', class extends HTMLElement {
    connectedCallback() {
      if (!this.firstElementChild) {
        const img = document.createElement('img');
        img.alt = this.getAttribute('alt') || 'Question diagram';
        img.decoding = 'async';
        this.append(img);
      }
      visible.observe(this);
    }
    disconnectedCallback() {
      visible.unobserve(this);
      window.showScan(this.firstElementChild, null);
    }
  });
})();
