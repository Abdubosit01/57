let inp1 = document.querySelector('.inp1');
let inp2 = document.querySelector('.inp2');
let btn1 = document.querySelector('.btn1');
let btn2 = document.querySelector('.btn2');
let btn3 = document.querySelector('.btn3');
let btn4 = document.querySelector('.btn4');
let natijaDiv = document.querySelector('.natija');

function chiqarNatija(amal) {
  let son1 = parseFloat(inp1.value);
  let son2 = parseFloat(inp2.value);
  let natija;

  switch (amal) {
    case 'qosh':
      natija = son1 + son2;
      break;
    case 'ayir':
      natija = son1 - son2;
      break;
    case 'kopaytir':
      natija = son1 * son2;
      break;
    case 'bol':
      if (son2 === 0) {
        natijaDiv.innerHTML = '<h3>0 ga bo‘lish mumkin emas!</h3>';
        return;
      }
      natija = son1 / son2;
      break;
  }


  natijaDiv.innerHTML = `<h3>${natija}</h3>`;
}


btn1.addEventListener('click', () => chiqarNatija('qosh'));
btn2.addEventListener('click', () => chiqarNatija('ayir'));
btn3.addEventListener('click', () => chiqarNatija('kopaytir'));
btn4.addEventListener('click', () => chiqarNatija('bol'));
