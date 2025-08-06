const rope = document.querySelector('.rope');
const body = document.body;
const shinchan = document.querySelector('.shinchan'); // normal
const buttShinchan = document.querySelector('.shinchan-butt'); // butt pose
const door = document.querySelector('.door');
const popup = document.querySelector('.popup');
const buttPopup = document.querySelector('.butt-popup');

let isOn = false;

rope.addEventListener('click', () => {
  if (!isOn) {
    turnOn();
  }
});

function turnOn() {
  isOn = true;

  rope.classList.add('pull');
  setTimeout(() => {
    rope.classList.remove('pull');
  }, 400);

  body.classList.add('light');

  setTimeout(() => {
    door.classList.add('open');

    setTimeout(() => {
      shinchan.classList.add('show');

      setTimeout(() => {
        rope.classList.add('pull');
        body.classList.remove('light');
        isOn = false;

        setTimeout(() => {
          rope.classList.remove('pull');
        }, 400);

        shinchan.classList.remove('show');

        popup.classList.add('show');
        setTimeout(() => {
          popup.classList.remove('show');
        }, 2500);

        setTimeout(() => {
          door.classList.remove('open');
        }, 1000);

      }, 2000);

    }, 800);

  }, 600);
}

door.addEventListener('click', () => {
  door.classList.add('open');

  buttShinchan.classList.add('show');
  buttPopup.classList.add('show');

  setTimeout(() => {
    buttShinchan.classList.remove('show');
    buttPopup.classList.remove('show');

    setTimeout(() => {
      door.classList.remove('open');
    }, 1000); // Slide back ka time
  }, 2000);
});

// Funny buttons
const btn1 = document.getElementById('btn1');
const btn2 = document.getElementById('btn2');
const btn3 = document.getElementById('btn3');
const btn4 = document.getElementById('btn4');
const btn5 = document.getElementById('btn5');

// 1) Shinchan spins

btn1.addEventListener('click', () => {
  // Shinchan ko dikhana
  shinchan.classList.add('show');

  // Spin add karna
  shinchan.classList.add('spin');

  // Spin ke baad gayab karna
  setTimeout(() => {
    shinchan.classList.remove('spin');
    shinchan.classList.remove('show');
  }, 1000);
});


// 2) Bulb blinks fast
btn2.addEventListener('click', () => {
  for (let i = 0; i < 3; i++) {
    setTimeout(() => body.classList.toggle('light'), i * 200);
    setTimeout(() => body.classList.toggle('light'), i * 200 + 100);
  }
});

// 3) Popup: Boo!
btn3.addEventListener('click', () => {
  popup.textContent = "👻 Boo! Shinchan scared you!";
  popup.classList.add('show');
  setTimeout(() => {
    popup.classList.remove('show');
    popup.textContent = "💡 Shinchan says: SAVE ELECTRICITY, BAKA! ⚡️";
  }, 2000);
});

// 4) Door wiggle
btn4.addEventListener('click', () => {
  door.classList.add('wiggle');
  setTimeout(() => door.classList.remove('wiggle'), 800);
});

// 5) Confetti effect
btn5.addEventListener('click', () => {
  alert("🎉 Yay! Shinchan is happy!");
});





