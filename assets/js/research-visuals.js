document.querySelectorAll('[data-research-chart]').forEach(function (chart) {
  chart.querySelectorAll('[data-series]').forEach(function (button) {
    button.disabled = false;
    button.addEventListener('click', function () {
      var active = button.getAttribute('aria-pressed') === 'true';
      button.setAttribute('aria-pressed', String(!active));
      chart.querySelectorAll('[data-series-bar="' + button.dataset.series + '"]').forEach(function (bar) {
        bar.hidden = active;
      });
    });
  });
});
document.querySelectorAll('[data-rom-rank]').forEach(function (control) {
  var input = control.querySelector('input');
  function update() {
    var rank = Number(input.value);
    control.querySelector('[data-rank-value]').textContent = rank;
    control.querySelector('[data-rank-dimension]').textContent = rank + ' × ' + rank;
    control.querySelector('[data-rank-factor]').textContent = Math.round(1195920 / rank).toLocaleString('en-US') + '×';
    control.querySelector('[data-rank-entries]').textContent = (rank * rank).toLocaleString('en-US');
  }
  input.addEventListener('input', update); update();
});

(function () {
  var svg = document.getElementById('rom-loading-chart'), src = document.getElementById('rom-loading-data');
  if (!svg || !src) return;
  var d = JSON.parse(src.textContent), ns = 'http://www.w3.org/2000/svg';
  var n = 480, series = [d.phase_x, d.phase_z].map(function (phase) {
    return Array.from({length:n+1}, function (_,i) {
      var t = d.duration*i/n;
      return d.reference*d.frequencies.reduce(function (sum,f,j) {return sum+d.coefficients[j]*Math.sin(2*Math.PI*f*t+phase[j]);},0);
    });
  });
  var max = Math.ceil(Math.max.apply(null,series.flat().map(Math.abs))/20)*20;
  var x = function (i) {return 52+600*i/n;}, y = function (v) {return 136-100*v/max;};
  function add(tag,attrs,txt) {var e=document.createElementNS(ns,tag); Object.keys(attrs).forEach(function(k){e.setAttribute(k,attrs[k]);}); if(txt!==undefined)e.textContent=txt;svg.appendChild(e);}
  for(var j=0;j<=4;j++){var v=-max+j*max/2;add('line',{x1:52,x2:652,y1:y(v),y2:y(v),stroke:'currentColor','stroke-opacity':'.15'});add('text',{x:44,y:y(v)+4,'text-anchor':'end','font-size':12,fill:'currentColor'},v);}
  for(var k=0;k<=6;k++){var t=d.duration*k/6;add('text',{x:52+600*k/6,y:251,'text-anchor':'middle','font-size':12,fill:'currentColor'},t.toFixed(2));}
  add('path',{d:'M52 36V236H652',stroke:'currentColor','stroke-opacity':'.55',fill:'none'});
  series.forEach(function(values,i){add('polyline',{points:values.map(function(v,j){return x(j).toFixed(2)+','+y(v).toFixed(2);}).join(' '),fill:'none',stroke:['#527fae','#b55d43'][i],'stroke-width':2});});
}());
