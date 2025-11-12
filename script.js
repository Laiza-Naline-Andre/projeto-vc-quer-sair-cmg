
        let noButtonClickCount = 0;
        let noButtonState = 0;

        // Mostrar o gif inicial
        document.getElementById('gifContainer').style.display = 'block';

        document.getElementById('siBtn').addEventListener('click', function() {
            // Ocultar o gif triste e mostrar o gif feliz
            document.getElementById('sadGifContainer').style.display = 'none';
            document.getElementById('sadGifContainer1').style.display = 'none';
            document.getElementById('sadGifContainer2').style.display = 'none';
            document.getElementById('gifContainer').style.display = 'none';
            document.getElementById('happyGifContainer').style.display = 'block';

            // Ocultar os botões e a pergunta
            document.getElementById('question').style.display = 'none';
            document.getElementById('siBtn').style.display = 'none';
            document.body.classList.add('bg-green');
            document.getElementById('noBtn').style.display = 'none';

            // Mostrar a mensagem
            document.getElementById('messageContainer').style.display = 'block';
            document.getElementById('messageContainer').innerHTML = '¡Eba! Sabia que você ia dizer sim! ❤️';

            // Mostrar outros gifs em sequência
            setTimeout(function() {
                document.getElementById('happyGifContainer').style.display = 'none';
                document.getElementById('happyGifContainer2').style.display = 'block';
            }, 1000);

            setTimeout(function() {
                document.getElementById('happyGifContainer2').style.display = 'none';
                document.getElementById('happyGifContainer3').style.display = 'block';
            }, 2000);

            setTimeout(function() {
                document.getElementById('happyGifContainer3').style.display = 'none';
                document.getElementById('happyGifContainer4').style.display = 'block';
            }, 3000);
        });

        document.getElementById('noBtn').addEventListener('click', function() {
            switch (noButtonState) {
                case 0:
                    document.getElementById('happyGifContainer').style.display = 'none';
                    document.getElementById('gifContainer').style.display = 'none';
                    document.getElementById('sadGifContainer').style.display = 'block';
                    document.getElementById('noBtn').innerHTML = 'Tem certeza?';
                    document.getElementById('noBtn').style.backgroundColor = '#F1330A';
                    document.getElementById('siBtn').style.fontSize = '40px';
                    document.getElementById('siBtn').style.padding = '20px 40px';
                    noButtonClickCount++;
                    noButtonState++;
                    break;

                case 1:
                    document.getElementById('noBtn').innerHTML = 'Tem certeza mesmo?!';
                    document.getElementById('sadGifContainer').style.display = 'none';
                    document.getElementById('sadGifContainer2').style.display = 'block';
                    document.getElementById('siBtn').style.fontSize = '50px';
                    document.getElementById('siBtn').style.padding = '30px 50px';
                    noButtonState++;
                    break;

                case 2:
                    document.getElementById('noBtn').innerHTML = 'Pensa bem...';
                    document.getElementById('sadGifContainer2').style.display = 'none';
                    document.getElementById('sadGifContainer1').style.display = 'block';
                    document.getElementById('siBtn').style.fontSize = '60px';
                    document.getElementById('siBtn').style.padding = '40px 60px';
                    noButtonState++;
                    break;

                case 3:
                    document.getElementById('noBtn').innerHTML = 'Você está certa disso?';
                    document.getElementById('siBtn').style.fontSize = '70px';
                    document.getElementById('siBtn').style.padding = '50px 70px';
                    noButtonState++;
                    break;

                case 4:
                    document.getElementById('noBtn').innerHTML = 'Diz que sim, vai!';
                    document.getElementById('siBtn').style.fontSize = '80px';
                    document.getElementById('siBtn').style.padding = '60px 80px';
                    noButtonState++;
                    break;

                case 5:
                    document.getElementById('noBtn').innerHTML = 'Pensa com carinho...';
                    document.getElementById('siBtn').style.fontSize = '90px';
                    document.getElementById('siBtn').style.padding = '70px 90px';
                    noButtonState++;
                    break;

                case 6:
                    document.getElementById('noBtn').innerHTML = 'Vou ficar muito triste :(';
                    document.getElementById('siBtn').style.fontSize = '100px';
                    document.getElementById('siBtn').style.padding = '80px 100px';
                    noButtonState++;
                    break;

                case 7:
                    document.getElementById('noBtn').innerHTML = 'Muito triste mesmo...';
                    document.getElementById('siBtn').style.fontSize = '120px';
                    document.getElementById('siBtn').style.padding = '90px 120px';
                    noButtonState++;
                    break;

                case 8:
                    document.getElementById('noBtn').innerHTML = 'Muito muito muito triste';
                    document.getElementById('siBtn').style.fontSize = '140px';
                    document.getElementById('siBtn').style.padding = '100px 140px';
                    noButtonState++;
                    break;

                case 9:
                    document.getElementById('noBtn').innerHTML = 'Tristeza profunda aqui';
                    document.getElementById('siBtn').style.fontSize = '160px';
                    document.getElementById('siBtn').style.padding = '110px 160px';
                    noButtonState++;
                    break;

                case 10:
                    document.getElementById('noBtn').innerHTML = 'Tá bom, vou parar...';
                    document.getElementById('siBtn').style.fontSize = '180px';
                    document.getElementById('siBtn').style.padding = '120px 180px';
                    noButtonState++;
                    break;

                case 11:
                    document.getElementById('noBtn').innerHTML = 'Brincadeira! DIZ SIM!';
                    document.getElementById('siBtn').style.fontSize = '200px';
                    document.getElementById('siBtn').style.padding = '130px 200px';
                    noButtonState++;
                    break;

                case 12:
                    document.getElementById('noBtn').innerHTML = 'Coração partido aqui 💔';
                    document.getElementById('siBtn').style.fontSize = '220px';
                    document.getElementById('siBtn').style.padding = '140px 220px';
                    noButtonState++;
                    break;

                case 13:
                    document.getElementById('noBtn').innerHTML = 'Tá quebrando meu coração';
                    document.getElementById('siBtn').style.fontSize = '240px';
                    document.getElementById('siBtn').style.padding = '150px 240px';
                    noButtonState++;
                    break;

                case 14:
                    document.getElementById('noBtn').innerHTML = 'NÃO... diz sim logo!';
                    document.getElementById('siBtn').style.fontSize = '260px';
                    document.getElementById('siBtn').style.padding = '160px 260px';
                    noButtonState++;
                    break;

                case 15:
                    document.getElementById('noBtn').innerHTML = 'Vai, Siiiiiiiim!';
                    document.getElementById('siBtn').style.fontSize = '280px';
                    document.getElementById('siBtn').style.padding = '170px 280px';
                    noButtonState++;
                    break;

                case 16:
                    document.getElementById('noBtn').innerHTML = 'Por favoooooor 🥺';
                    document.getElementById('sadGifContainer').style.display = 'none';
                    document.getElementById('sadGifContainer1').style.display = 'none';
                    document.getElementById('sadGifContainer2').style.display = 'none';
                    document.getElementById('gifContainer').style.display = 'block';
                    document.getElementById('happyGifContainer').style.display = 'none';
                    noButtonState = 0;
                    break;

                default:
                    break;
            }
        });