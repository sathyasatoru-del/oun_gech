(function() {
  function $(id) {
    return document.getElementById(id);
  }

  var card = $('card'),
      openB = $('open'),
      closeB = $('close'),
      cardInside = $('card-inside'),
      pages = document.querySelectorAll('#card-inside .inside-page'),
      currentPage = 0,
      timer = null;

  function showPage(index) {
    var pageCount = pages.length;

    if (!pageCount) return;

    currentPage = (index + pageCount) % pageCount;

    for (var i = 0; i < pageCount; i++) {
      if (i === currentPage) {
        pages[i].classList.add('is-active');
      } else {
        pages[i].classList.remove('is-active');
      }
    }
  }

  function switchPage(step) {
    showPage(currentPage + step);
  }

  openB.addEventListener('click', function () {
    card.setAttribute('class', 'open-half');
    if (timer) clearTimeout(timer);
    timer = setTimeout(function () {
      card.setAttribute('class', 'open-fully');
      timer = null;
    }, 1000);
  });

  closeB.addEventListener('click', function () {
    card.setAttribute('class', 'close-half');
    if (timer) clearTimeout(timer);
    timer = setTimeout(function () {
      card.setAttribute('class', '');
      timer = null;
    }, 1000);
  });

  cardInside.addEventListener('click', function () {
    switchPage(1);
  });

  showPage(0);
}());
