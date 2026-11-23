document.addEventListener('DOMContentLoaded', function () {

  var buttons = document.querySelectorAll('.reveal-btn');

  for (var i = 0; i < buttons.length; i++) {
    (function (btn) {
      btn.addEventListener('click', function () {
        var item = btn.closest('.quiz-item');
        if (!item) return;

        var answer = item.querySelector('.quiz-a');
        if (!answer) return;

        var isOpen = answer.classList.contains('is-open');

        if (isOpen) {
          answer.classList.remove('is-open');
          btn.setAttribute('aria-expanded', 'false');
          btn.textContent = 'Show answer';
        } else {
          answer.classList.add('is-open');
          btn.setAttribute('aria-expanded', 'true');
          btn.textContent = 'Hide answer';
        }
      });
    })(buttons[i]);
  }

});