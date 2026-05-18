let cur = '0',
    prev = '',
    op = null,
    reset = false;

const R = document.getElementById('result');
const E = document.getElementById('expr');

function upd(v){
  R.textContent =
    v.length > 12
    ? parseFloat(v).toExponential(4)
    : v;
}

function calcNum(n){

  if(reset){
    cur = n;
    reset = false;
  }

  else{
    cur =
      cur === '0'
      ? n
      : (cur.length < 12 ? cur + n : cur);
  }

  upd(cur);
}

function calcDot(){

  if(reset){
    cur = '0.';
    reset = false;
    upd(cur);
    return;
  }

  if(!cur.includes('.')){
    cur += '.';
    upd(cur);
  }
}

function calcAC(){

  cur = '0';
  prev = '';
  op = null;
  reset = false;

  upd('0');
  E.textContent = '';
}

function calcSign(){
  cur = String(-parseFloat(cur));
  upd(cur);
}

function calcPct(){
  cur = String(parseFloat(cur) / 100);
  upd(cur);
}

function compute(a,b,o){

  a = parseFloat(a);
  b = parseFloat(b);

  if(o === '+') return a + b;
  if(o === '-') return a - b;
  if(o === '*') return a * b;
  if(o === '/') return b === 0 ? 'Error' : a / b;
}

function opSym(o){

  return o === '/'
    ? '÷'
    : o === '*'
    ? '×'
    : o === '-'
    ? '−'
    : '+';
}

function calcOp(o){

  if(op && !reset){

    let res = compute(prev, cur, op);

    res =
      typeof res === 'number'
      ? parseFloat(res.toFixed(10)).toString()
      : res;

    E.textContent =
      prev + ' ' +
      opSym(op) + ' ' +
      cur + ' ' +
      opSym(o);

    prev = res;
    cur = res;

    upd(res);
  }

  else{

    E.textContent =
      cur + ' ' + opSym(o);

    prev = cur;
  }

  op = o;
  reset = true;
}

function calcEq(){

  if(!op) return;

  let res = compute(prev, cur, op);

  res =
    typeof res === 'number'
    ? parseFloat(res.toFixed(10)).toString()
    : res;

  E.textContent =
    prev + ' ' +
    opSym(op) + ' ' +
    cur + ' =';

  cur = res;
  prev = '';
  op = null;
  reset = true;

  upd(res);
}

document.addEventListener('keydown', e => {

  if('0123456789'.includes(e.key))
    calcNum(e.key);

  else if(e.key === '.')
    calcDot();

  else if(e.key === '+')
    calcOp('+');

  else if(e.key === '-')
    calcOp('-');

  else if(e.key === '*')
    calcOp('*');

  else if(e.key === '/'){
    e.preventDefault();
    calcOp('/');
  }

  else if(e.key === 'Enter' || e.key === '=')
    calcEq();

  else if(e.key === 'Escape')
    calcAC();

  else if(e.key === 'Backspace'){

    if(cur.length > 1){
      cur = cur.slice(0, -1);
      upd(cur);
    }

    else{
      cur = '0';
      upd('0');
    }
  }
});