const get = selector => document.querySelector(selector);
document.title = 'Support ' + profile.name;
get('h1').textContent = "Hi, I'm " + profile.name + "!";
get('#bio').textContent = profile.bio;
get('#thanks').textContent = profile.thanks;
get('#support-note').textContent = profile.supportNote;
const dialog = get('dialog'), code = get('#code'), save = get('#save'), input = get('input');
function show(title, message) {
  get('#title').textContent = title;
  get('#message').textContent = message;
  code.hidden = save.hidden = input.hidden = true;
  dialog.showModal();
}
dialog.onclick = event => {
  if (event.target === dialog) dialog.close();
};
dialog.addEventListener('close', () => {
  code.onload = code.onerror = null;
  code.removeAttribute('src');
});
const coffee = get('#coffee');
if (/^https:\/\/(www\.)?buymeacoffee\.com\/[^/?#]+/i.test(profile.coffeeUrl)) {
  coffee.href = profile.coffeeUrl;
} else {
  coffee.href = '#';
  coffee.removeAttribute('target');
  coffee.onclick = event => {
    event.preventDefault();
    show('Buy Me a Coffee', 'My coffee link is coming soon. Thanks for your support!');
  };
}
get('#qr').onclick = () => {
  if (!profile.qrImage) return show('QR Ph', 'My payment code is coming soon. Thanks for your support!');
  show('Support via QR Ph', 'Scan with your bank or e-wallet app. Check the recipient before sending.' +
    (profile.recipient ? ' Payee: ' + profile.recipient : ''));
  code.onload = () => { code.hidden = save.hidden = false; };
  code.onerror = () => { get('#message').textContent = 'The payment code could not load. Please try again later.'; };
  save.href = code.src = profile.qrImage;
};
get('#share').onclick = async () => {
  if (location.protocol === 'file:') return show('Local preview', 'You can share this page once it’s hosted online.');
  const url = location.href;
  try {
    if (navigator.share) return await navigator.share({title: document.title, url});
    await navigator.clipboard.writeText(url);
    show('Link copied!', 'The page address is on your clipboard.');
  } catch (error) {
    if (error.name === 'AbortError') return;
    show('Share this page', 'Copy the link below.');
    input.value = url;
    input.hidden = false;
    input.select();
  }
};
