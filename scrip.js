


let desplegarMenu = document.getElementById('desplegarMenu');

let menusale = document.getElementById('menuDesplegable');

desplegarMenu.addEventListener('click', function() {
   if (menusale.style.display === 'none') {
       menusale.style.display = 'flex';
   } else {
       menusale.style.display = 'none';
   }
});



