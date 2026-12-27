const giftButton = document.getElementById('giftButton');
const message = document.getElementById('message');
const buttonText = document.getElementById('buttonText');
const audio = document.getElementById('giftAudio');
let opened = false;

giftButton.addEventListener('click', async () => {
  if (opened) {
    audio.currentTime = 0;
    try { await audio.play(); }
    catch (e) { message.textContent = 'اضغط مرة أخرى لتشغيل الموسيقى 🎵'; }
    return;
  }
  opened = true;
  document.body.classList.add('open');
  buttonText.innerHTML = '<span>🎵</span> أعد تشغيل الموسيقى';
  message.textContent = 'مفاجأة صغيرة... لكنها من القلب ❤️';
  try {
    audio.currentTime = 0;
    await audio.play();
  } catch (e) {
    message.textContent = 'انفتحت الهدية! أضف ملف gift.mp3 إلى مجلد الموقع لتشغيل الأغنية.';
  }
});
