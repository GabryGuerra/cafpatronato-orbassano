/* Mappa Google: si carica solo dopo il clic (consenso) e la scelta non viene memorizzata */
(function () {
  var SRC = 'https://www.google.com/maps?q=CONFEURO+CAF+PATRONATO+ORBASSANO,+Via+Nazario+Sauro+25,+10043+Orbassano+TO&z=16&hl=it&output=embed';
  document.querySelectorAll('.mappa').forEach(function (box) {
    var avviso = box.querySelector('.mappa-avviso'), apri = box.querySelector('.mappa-apri');
    apri.hidden = false;
    apri.addEventListener('click', function () {
      var mappa = document.createElement('iframe'), chiudi = document.createElement('button');
      mappa.src = SRC;
      mappa.title = 'Mappa di Google: CAF Confeuro, Via Nazario Sauro 25, Orbassano';
      mappa.setAttribute('allowfullscreen', '');
      chiudi.type = 'button';
      chiudi.className = 'btn btn-vuoto mappa-chiudi';
      chiudi.textContent = 'Chiudi la mappa';
      chiudi.addEventListener('click', function () {
        mappa.remove(); chiudi.remove(); avviso.hidden = false; apri.focus();
      });
      avviso.hidden = true;
      box.appendChild(mappa); box.appendChild(chiudi); chiudi.focus();
    });
  });
})();
