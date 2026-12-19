(function(){
  var summary = document.getElementById('order-summary');
  document.querySelectorAll('.product').forEach(function(card){
    var sizeBtns = card.querySelectorAll('.size-btn');
    sizeBtns.forEach(function(btn){
      btn.addEventListener('click', function(){
        sizeBtns.forEach(function(b){ b.setAttribute('aria-pressed','false'); });
        btn.setAttribute('aria-pressed','true');
      });
    });
    card.querySelector('.order-btn').addEventListener('click', function(){
      var size = card.querySelector('.size-btn[aria-pressed="true"]').textContent;
      var product = card.getAttribute('data-product');
      var subject = encodeURIComponent('Jersey order: ' + product + ' (' + size + ')');
      var body = encodeURIComponent(
        'Hi Ottawa Talents FC,\n\nI would like to order a jersey:\n' +
        '• Jersey: ' + product + '\n' +
        '• Youth size: ' + size + '\n' +
        '• Price: $40 (first-time registrant)\n\n' +
        'Player name:\nParent/guardian name:\nPhone:\n\nThank you!'
      );
      summary.innerHTML = 'Your order: <b>' + product + '</b>, youth size <b>' + size + '</b> — <b>$40</b>. ' +
        'We opened an email to the club with these details; just add your player\'s name and send.';
      summary.classList.add('show');
      window.location.href = 'mailto:ottawatalents@gmail.com?subject=' + subject + '&body=' + body;
    });
  });
})();
