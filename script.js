function recomendar(genero){
    let elementoRecomedar = document.getElementById('recomenacion');
    let elementoEdad = document.getElementById('textoEdad');
    let edad = elementoEdad.value;
    
    switch(genero){
        case 'accion':
            if(edad < 13){
                elementoRecomedar.textContent = 'Los increibles';
            }
            else{
                if(edad >= 13 && edad <= 16){
                    elementoRecomedar.textContent = 'Spider-man: Homecoming';
                }
                else{
                    elementoRecomedar.textContent = 'Mad Max: Fury Road';
                }
            }
        break;
        case 'comedia':
            if(edad < 13){
                elementoRecomedar.textContent = 'Mi villano favorito';
            }
            else{
                if(edad >= 13 && edad <= 16){
                    elementoRecomedar.textContent = 'Jumanji: Welcome to the Jungle';
                }
                else{
                    elementoRecomedar.textContent = '¿Qué pasó ayer?';
                }
            }
        break;
        case 'drama':
            if(edad < 13){
                elementoRecomedar.textContent = 'Coco';
            }
            else{
                if(edad >= 13 && edad <= 16){
                    elementoRecomedar.textContent = 'Las ventajas de ser invisible';
                }
                else{
                    elementoRecomedar.textContent = 'Forrest Gump';
                }
            }
        break;
        case 'animacion':
             if(edad < 13){
                elementoRecomedar.textContent = 'Toy Story';
            }
            else{
                if(edad >= 13 && edad <= 16){
                    elementoRecomedar.textContent = 'Spider-Man: Un nuevo universo';
                }
                else{
                    elementoRecomedar.textContent = 'Akira';
                }
            }
        break;
    }
}