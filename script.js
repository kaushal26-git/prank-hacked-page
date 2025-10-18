const giftBox = document.querySelector(".box-img");
giftBox.addEventListener("click",()=>{
  const input =  prompt("Enter your instagram account ")
 if(!input || input.trim ===''){
   alert("Enter something!");
   return;
  }


  const box = document.createElement('div');
  box.textContent = `⚠️ Your account is hacked, ${input.trim()}!`;
  box.style.position = 'fixed';
  box.style.top = '30%';
  box.style.left = '50%';
  box.style.transform = 'translate(-50%, -50%)';
  box.style.background = '#111';
  box.style.color = '#fff';
  box.style.padding = '20px 30px';
  box.style.borderRadius = '12px';
  box.style.fontFamily = 'sans-serif';
  box.style.fontWeight = '600';
  box.style.fontSize = '20px';
  box.style.boxShadow = '0 8px 25px rgba(0,0,0,0.5)';
  box.style.zIndex = '9999';
  box.style.transition = 'opacity 0.3s ease';
  box.style.opacity = '0';
  box.style.width ='100%px';
  box.style.height ='400px';
  box.style.marginTop ='180px';
  box.style.paddingTop ='200px';
  

  // Add to body
  document.body.appendChild(box);

  // Fade in
  setTimeout(() => {
    box.style.opacity = '1';
  }, 10);

  // Auto remove after 4 seconds
  
});
