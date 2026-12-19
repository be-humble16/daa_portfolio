const topics = [["Strassen’s matrix multiplication · Part A", "part-a.html#A0"], ["Generating combinatorial objects · Part A", "part-a.html#A1"], ["Topological sorting · Part A", "part-a.html#A2"], ["Skip lists · Part A", "part-a.html#A3"], ["Boyer–Moore pattern matching · Part A", "part-a.html#A4"], ["Traveling salesperson problem · Part A", "part-a.html#A5"], ["Strassen’s matrix multiplication · Part B", "part-b.html#B0"], ["Generating combinatorial objects · Part B", "part-b.html#B1"], ["Topological sorting · Part B", "part-b.html#B2"], ["Skip lists · Part B", "part-b.html#B3"], ["Boyer–Moore pattern matching · Part B", "part-b.html#B4"], ["Traveling salesperson problem · Part B", "part-b.html#B5"]];
const all = selector => [...document.querySelectorAll(selector)];
const menus = all('.menu button');
function closeMenus() {
  menus.forEach(button => button.setAttribute('aria-expanded','false'));
}
document.addEventListener('click', event => {
  const button = event.target.closest('.menu button');
  const open = button?.getAttribute('aria-expanded') === 'true';
  closeMenus();
  if (button && !open) button.setAttribute('aria-expanded','true');
});
document.addEventListener('keydown', e => {
  if (e.key === 'Escape') closeMenus();
});
const dialog = document.querySelector('dialog');
const query = dialog.querySelector('input');
const results = document.querySelector('#results');
const chapters = all('.dropdown a').map(a => [a.textContent+' · '+a.closest('.menu').firstChild.textContent,a.href]);
function search() {
  results.replaceChildren();
  for (const [name,url] of [...chapters,...topics]) {
    if (!name.toLowerCase().includes(query.value.trim().toLowerCase())) continue;
    const a = document.createElement('a');
    a.href = url;
    a.textContent = name;
    a.onclick = () => dialog.close();
    results.append(a);
  }
  if (!results.children.length) results.textContent = 'No matching chapters or algorithms.';
}
document.querySelector('#search').onclick = () => {
  query.value = '';
  search();
  dialog.showModal();
};
query.oninput = search;

function read(key, fallback) {
  try { return JSON.parse(localStorage.getItem('daa-v1-'+key)) ?? fallback; }
  catch { return fallback; }
}
function save(key,value) {
  try { localStorage.setItem('daa-v1-'+key,JSON.stringify(value)); }
  catch { alert('Browser storage unavailable. Changes will last only until you leave this page.'); }
}
all('[data-profile]').forEach(input => {
  input.value = read(input.dataset.profile,input.defaultValue);
  input.onchange = () => save(input.dataset.profile,input.value);
});

// Store only Drive references. The browser loads previews directly from Drive.
const changes = read('photos',{});
function driveLink(raw) {
  try {
    const url = new URL(raw);
    if (url.hostname !== 'drive.google.com' || url.protocol !== 'https:') return;
    const id = url.pathname.match(/\/file\/d\/([\w-]+)/)?.[1] || url.searchParams.get('id');
    if (!id || !/^[\w-]+$/.test(id)) return;
    const key = url.searchParams.get('resourcekey');
    return 'https://drive.google.com/file/d/'+id+'/preview'+(key?'?resourcekey='+encodeURIComponent(key):'');
  } catch { return; }
}
all('.photos').forEach(box => {
  const key = box.dataset.slot;
  const links = changes[key] ?? [...(photos[key] || [])];
  box.innerHTML = `<div class="gallery"></div><details><summary>＋ Add Google Drive photo</summary>
  <p>Paste a Drive image file link. Give your intended readers Viewer access. Links save in this browser. Export to include them in your project.</p>
  <form><input type="url" required aria-label="Google Drive file link" placeholder="https://drive.google.com/file/d/…"><button>Add photo</button></form>
  <button class="export">Download photos.js</button></details>`;
  const gallery = box.querySelector('.gallery');
  const input = box.querySelector('input');
  function update() {
    changes[key] = links;
    save('photos',changes);
    render();
  }
  function render() {
    gallery.replaceChildren();
    links.forEach((url,i) => {
      const src = driveLink(url);
      if (!src) return;
      const frame = document.createElement('iframe');
      frame.title = key+' photo '+(i+1);
      frame.loading = 'lazy';
      frame.src = src;
      const remove = document.createElement('button');
      remove.textContent = 'Remove photo';
      remove.onclick = () => {
        links.splice(i,1);
        update();
      };
      const open = document.createElement('a');
      open.href = src.replace('/preview','/view');
      open.textContent = 'Open in Drive ↗';
      open.target = '_blank';
      open.rel = 'noopener';
      gallery.append(frame,open,remove);
    });
  }
  input.oninput = () => input.setCustomValidity('');
  box.querySelector('form').onsubmit = event => {
    event.preventDefault();
    const src = driveLink(input.value);
    if (!src || links.includes(src)) {
      input.setCustomValidity(src?'Photo already added.':'Use a Google Drive file sharing link.');
      return input.reportValidity();
    }
    links.push(src);
    input.value = '';
    update();
  };
  box.querySelector('.export').onclick = () => {
    const data = 'const photos = '+JSON.stringify({...photos,...changes},null,2)+';';
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([data],{type:'text/javascript'}));
    a.download = 'photos.js';
    a.click();
    setTimeout(() => URL.revokeObjectURL(a.href),5000);
  };
  render();
});
