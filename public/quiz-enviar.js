document.querySelector('form').addEventListener('submit',function(e){e.preventDefault()});
var $=function(i){return document.getElementById(i)};
$('send').addEventListener('click',function(){
  var campo=$('nome'),nome=campo.value.trim();
  if(!nome){campo.focus();campo.placeholder='Escreva seu nome primeiro';return}
  var linhas=[],acertos=0,feitas=0;
  for(var n=1;n<=20;n++){
    var m=document.querySelector('input[name="q'+n+'"]:checked');
    if(!m){linhas.push(n+') — sem resposta');continue}
    feitas++;
    var letra=m.nextElementSibling.querySelector('b').textContent;
    if(m.classList.contains('ok')){acertos++;linhas.push(n+') ✅ '+letra)}
    else{
      var certa=document.querySelector('input[name="q'+n+'"].ok').nextElementSibling.querySelector('b').textContent;
      linhas.push(n+') ❌ '+letra+' (certa: '+certa+')');
    }
  }
  var msg=(document.body.getAttribute('data-quiz')||'Quiz')+' · '+nome+'\nResultado: '+acertos+'/20 acertos'+(feitas<20?' ('+(20-feitas)+' sem resposta)':'')+'\n\n'+linhas.join('\n');
  $('rt').textContent='Resultado: '+acertos+'/20 acertos';
  $('rm').value=msg;
  $('rw').href='https://wa.me/5512982294991?text='+encodeURIComponent(msg);
  $('rc').textContent='📋 Copiar';
  $('res').hidden=false;
});
$('rc').addEventListener('click',function(){
  var ta=$('rm'),btn=this,ok=false;
  ta.focus();ta.select();ta.setSelectionRange(0,99999);
  try{ok=document.execCommand('copy')}catch(e){}
  if(!ok&&navigator.clipboard){navigator.clipboard.writeText(ta.value).then(function(){btn.textContent='✅ Copiado'},function(){btn.textContent='Selecionado: copie manualmente'});return}
  btn.textContent=ok?'✅ Copiado':'Selecionado: copie manualmente';
});
$('rx').addEventListener('click',function(){$('res').hidden=true});
