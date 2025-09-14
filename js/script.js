 document.addEventListener('DOMContentLoaded', function() {
            // Элементы DOM
            const fileInput = document.getElementById('fileInput');
            const uploadBtn = document.getElementById('uploadBtn');
            const uploadArea = document.getElementById('uploadArea');
            const memeCanvas = document.getElementById('memeCanvas');
            const ctx = memeCanvas.getContext('2d');
            const memePreview = document.getElementById('memePreview');
            const placeholderText = document.getElementById('placeholderText');
            const topTextInput = document.getElementById('topText');
            const bottomTextInput = document.getElementById('bottomText');
            const fontFamilySelect = document.getElementById('fontFamily');
            const textColorInput = document.getElementById('textColor');
            const textSizeInput = document.getElementById('textSize');
            const addTextBtn = document.getElementById('addTextBtn');
            const textOptions = document.getElementById('textOptions');
            const effectsBtn = document.getElementById('effectsBtn');
            const effectsOptions = document.getElementById('effectsOptions');
            const editBtn = document.getElementById('editBtn');
            const saveBtn = document.getElementById('saveBtn');
            const resetBtn = document.getElementById('resetBtn');
            const downloadLink = document.getElementById('downloadLink');
            
            // Переменные состояния
            let isImageUploaded = false;
            let isTextVisible = false;
            let isEffectsVisible = false;
            let currentImage = null;
            
            // Обработчики событий
            uploadBtn.addEventListener('click', () => fileInput.click());
            uploadArea.addEventListener('click', () => fileInput.click());
            
            fileInput.addEventListener('change', function(e) {
                if (this.files && this.files[0]) {
                    const reader = new FileReader();
                    
                    reader.onload = function(e) {
                        const img = new Image();
                        img.onload = function() {
                            currentImage = img;
                            // Устанавливаем размер canvas равным размеру изображения
                            memeCanvas.width = img.width;
                            memeCanvas.height = img.height;
                            drawMeme();
                            memeCanvas.style.display = 'block';
                            placeholderText.style.display = 'none';
                            isImageUploaded = true;
                        };
                        img.src = e.target.result;
                    };
                    
                    reader.readAsDataURL(this.files[0]);
                }
            });
            
            // Drag and drop для загрузки изображения
            uploadArea.addEventListener('dragover', function(e) {
                e.preventDefault();
                this.style.borderColor = '#28a745';
                this.style.backgroundColor = 'rgba(40, 167, 69, 0.1)';
            });
            
            uploadArea.addEventListener('dragleave', function() {
                this.style.borderColor = '#2575fc';
                this.style.backgroundColor = 'transparent';
            });
            
            uploadArea.addEventListener('drop', function(e) {
                e.preventDefault();
                this.style.borderColor = '#2575fc';
                this.style.backgroundColor = 'transparent';
                
                if (e.dataTransfer.files && e.dataTransfer.files[0]) {
                    fileInput.files = e.dataTransfer.files;
                    const event = new Event('change');
                    fileInput.dispatchEvent(event);
                }
            });
            
            // Функция отрисовки мема на canvas
            function drawMeme() {
                if (!currentImage) return;
                
                // Очищаем canvas
                ctx.clearRect(0, 0, memeCanvas.width, memeCanvas.height);
                
                // Рисуем изображение
                ctx.drawImage(currentImage, 0, 0, memeCanvas.width, memeCanvas.height);
                
                // Если текст добавлен, рисуем его
                if (isTextVisible) {
                    const fontSize = parseInt(textSizeInput.value);
                    const fontFamily = fontFamilySelect.value;
                    const textColor = textColorInput.value;
                    
                    // Настройки текста
                    ctx.font = `${fontSize}px ${fontFamily}`;
                    ctx.fillStyle = textColor;
                    ctx.strokeStyle = 'black';
                    ctx.lineWidth = fontSize / 10;
                    ctx.textAlign = 'center';
                    ctx.textBaseline = 'top';
                    
                    // Верхний текст
                    const topText = topTextInput.value;
                    if (topText) {
                        const x = memeCanvas.width / 2;
                        const y = 20;
                        
                        // Обводка текста
                        ctx.strokeText(topText, x, y);
                        // Заполнение текста
                        ctx.fillText(topText, x, y);
                    }
                    
                    // Нижний текст
                    const bottomText = bottomTextInput.value;
                    if (bottomText) {
                        const x = memeCanvas.width / 2;
                        const y = memeCanvas.height - fontSize - 20;
                        
                        // Обводка текста
                        ctx.strokeText(bottomText, x, y);
                        // Заполнение текста
                        ctx.fillText(bottomText, x, y);
                    }
                }
            }
            
            // Добавление текста
            addTextBtn.addEventListener('click', function() {
                isTextVisible = !isTextVisible;
                textOptions.classList.toggle('hidden', !isTextVisible);
                
                if (isTextVisible) {
                    drawMeme();
                    this.textContent = 'Скрыть текст';
                } else {
                    drawMeme();
                    this.textContent = 'Добавить текст';
                }
            });
            
            // Обновление текста при изменении параметров
            topTextInput.addEventListener('input', drawMeme);
            bottomTextInput.addEventListener('input', drawMeme);
            fontFamilySelect.addEventListener('change', drawMeme);
            textColorInput.addEventListener('input', drawMeme);
            textSizeInput.addEventListener('input', drawMeme);
            
            // Эффекты
            effectsBtn.addEventListener('click', function() {
                isEffectsVisible = !isEffectsVisible;
                effectsOptions.classList.toggle('hidden', !isEffectsVisible);
                
                if (isEffectsVisible) {
                    this.textContent = 'Скрыть эффекты';
                } else {
                    this.textContent = 'Применить эффекты';
                }
            });
            
            // Кнопки действий
            editBtn.addEventListener('click', function() {
                alert('Редактирование мема: можно изменить текст, эффекты и обрезку');
            });
            
            // Сохранение мема
            saveBtn.addEventListener('click', function() {
                if (!isImageUploaded) {
                    alert('Сначала загрузите изображение!');
                    return;
                }
                
                // Создаем ссылку для скачивания
                const dataURL = memeCanvas.toDataURL('image/png');
                downloadLink.href = dataURL;
                downloadLink.download = 'my-meme.png';
                downloadLink.classList.remove('hidden');
                
                // Показываем уведомление
                alert('Мем готов! Нажмите на ссылку "Скачать мем" чтобы сохранить его на компьютер.');
            });
            
            resetBtn.addEventListener('click', function() {
                if (confirm('Вы уверены, что хотите сбросить мем?')) {
                    ctx.clearRect(0, 0, memeCanvas.width, memeCanvas.height);
                    memeCanvas.style.display = 'none';
                    placeholderText.style.display = 'block';
                    topTextInput.value = '';
                    bottomTextInput.value = '';
                    isImageUploaded = false;
                    currentImage = null;
                    
                    textOptions.classList.add('hidden');
                    effectsOptions.classList.add('hidden');
                    downloadLink.classList.add('hidden');
                    isTextVisible = false;
                    isEffectsVisible = false;
                    
                    addTextBtn.textContent = 'Добавить текст';
                    effectsBtn.textContent = 'Применить эффекты';
                }
            });
            
            // Инициализация
            textOptions.classList.add('hidden');
            effectsOptions.classList.add('hidden');
            downloadLink.classList.add('hidden');
        });