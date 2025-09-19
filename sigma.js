function szamol(muvelet) {
  const szam1 = Number(document.getElementById('num1').value);
  const num2Value = document.getElementById('num2').value.trim().toLowerCase();
  let eredmeny = '';
  const eredmenyElem = document.getElementById('eredmeny');

  // Sigma mód
  if (num2Value === "sigma") {
    document.body.classList.add('sigma-bg');
    alert("Sigma mód aktiválva!");
    setTimeout(() => {
      close();
    }, 5000);
    return;
  } else {
    document.body.classList.remove('sigma-bg');
  }

  // Rickroll mód
  if (num2Value === "rickroll") {
    eredmenyElem.innerHTML = `<iframe width="320" height="180" src="https://rickrolled.com/?title=x%C3%ADx%C3%ADyx%C3%ADx%C3%AD&desc=Verifying+access%E2%80%A6" 
      title="Rickroll" frameborder="0" allow="autoplay; encrypted-media" allowfullscreen></iframe>`;
    eredmenyElem.classList.add('show-border');
    return;
  }

  // Cat mód
  if (num2Value === "cat") {
    eredmenyElem.innerHTML = `<img src="https://cataas.com/cat/says/Meow!" alt="Cat" style="width:220px; border-radius:12px;">`;
    eredmenyElem.classList.add('show-border');
    const audio = new Audio("cat1.mp3");
    audio.play();
    return;
  }

  //Zene mód
  if (num2Value === "zene") {
    eredmenyElem.innerHTML = `<iframe data-testid="embed-iframe" style="border-radius:12px" src="https://open.spotify.com/embed/artist/3oBqUqRBY1Ish0n1fHxeu2?utm_source=generator" width="auto" height="800px" frameBorder="0" allowfullscreen="" allow="autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture" loading="lazy"></iframe>`;
    eredmenyElem.classList.add('show-border');
    return;
  }

  const szam2 = Number(num2Value);

  if (isNaN(szam1) || isNaN(szam2)) {
    eredmeny = 'Kérlek, adj meg két számot!';
  } else {
    switch(muvelet) {
      case '+':
        eredmeny = szam1 + szam2;
        break;
      case '-':
        eredmeny = szam1 - szam2;
        break;
      case '*':
        eredmeny = szam1 * szam2;
        break;
      case '/':
        if (szam2 === 0) {
          eredmeny = 'Nullával nem lehet osztani!';
        } else {
          eredmeny = szam1 / szam2;
        }
        break;
      case 'h':
        eredmeny = 1;
        for(let i = 0; i < szam2; i++){
          eredmeny = eredmeny * szam1; 
        }
        break;
      case 'gy':
        eredmeny = Math.pow(szam1, 1/szam2);
        break;
      case '%':
        eredmeny = szam1 * (szam2/100);
        break;
      case 'log':
        eredmeny = Math.log(szam1) / Math.log(szam2);
        break;
    }
    // Ha eredmény szám, kerekítsd 5 tizedesjegyre
    if (typeof eredmeny === "number" && isFinite(eredmeny)) {
      eredmeny = Number(eredmeny.toFixed(5));
    }
  }
  
  eredmenyElem.textContent = 'Eredmény: ' + eredmeny;
  eredmenyElem.classList.add('show-border');
}