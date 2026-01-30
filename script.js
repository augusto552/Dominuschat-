const chat=document.getElementById("chat");
const form=document.getElementById("form");
const msg=document.getElementById("msg");

function add(text,cls){
  const div=document.createElement("div");
  div.className="msg "+cls;
  div.textContent=text;
  chat.appendChild(div);
  chat.scrollTop=chat.scrollHeight;
}

add("Olá! Eu sou o Dominus AI. Como posso ajudar?", "bot");

form.onsubmit=(e)=>{
  e.preventDefault();
  const text=msg.value.trim();
  if(!text) return;
  add(text,"user");
  msg.value="";
  setTimeout(()=>add("Resposta automática: em breve conectaremos com Gemini/API.","bot"),600);
};
