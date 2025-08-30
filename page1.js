const pinInput = document.querySelector('.pin-input');
const keypad = document.querySelectorAll('.pin-keypad button');
const confirmBtn = document.querySelector('.confirm-btn');
let pin = '';

keypad.forEach(btn => {
  btn.addEventListener('click', () => {
    // ถ้าเป็นปุ่มลบ
    if (btn.classList.contains('delete-btn')) {
      pin = pin.slice(0, -1); // ลบตัวท้ายออก
      pinInput.textContent = '•'.repeat(pin.length);
      return;
    }

    // ถ้าเป็นตัวเลข
    if (!isNaN(btn.textContent) && btn.textContent !== '' && pin.length < 6) {
      pin += btn.textContent;
      pinInput.textContent = '•'.repeat(pin.length);
    }
  });
});

confirmBtn.addEventListener('click', () => {
  if (pin === '310768') {
    window.location.href = 'page2.html';
  } else {
    pin = '';
    pinInput.textContent = '';
    alert('อ้วนจำไม่ได้หรอ วันที่เราคบกันงะ');
  }
});
