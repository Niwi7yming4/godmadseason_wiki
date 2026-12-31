const picker = document.getElementById('beast')
for (const [key, beast] of Object.entries(giants)) {
  picker.add(new Option(beast.title, key))
}

function showBeast() {
  const beast = giants[picker.value]
  document.querySelector('.story-top').style.setProperty('--scene', 'url("' + new URL(beast.image, document.baseURI).href + '")')
  const picture = picker.value === 'cthulhu'
    ? '<video src="launch/duels/cthulhu-clap.webm" poster="' + beast.image + '" aria-label="克蘇魯" autoplay muted loop playsinline controls></video>'
    : '<img src="' + beast.image + '" alt="' + beast.title + '">'
  document.getElementById('profile').innerHTML =
    '<h2>' + beast.title + '</h2><p>' + beast.personality + '</p>' +
    '<figure class="proof032">' + picture + '<figcaption>' + beast.title + '　·　離線渲染</figcaption></figure>' +
    '<dl class="beast-info">' +
    '<dt>幫派</dt><dd>' + beast.group + '</dd>' +
    '<dt>宿敵</dt><dd>' + beast.rivals + '</dd>' +
    '<dt>合體搭檔</dt><dd>' + beast.partners + '</dd>' +
    '<dt>打哪裡最痛</dt><dd>' + beast.weak + '</dd>' +
    '<dt>掉落</dt><dd>' + beast.drops + '</dd></dl>' +
    '<div class="move-tags">' + beast.moves.map(name => '<span>' + name + '</span>').join('') + '</div>'
  window.finishLayout?.()
}
picker.addEventListener('change', showBeast)
showBeast()
