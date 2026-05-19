const fileInput = document.getElementById('fileInput');
const image = document.getElementById('image');
const cropBtn = document.getElementById('cropBtn');
const downloadBtn = document.getElementById('downloadBtn');
const preview = document.getElementById('preview');
const resultDiv = document.getElementById('result');

let cropper = null;
let currentCroppedBlob = null;

function setButtonsState(cropEnabled, downloadEnabled) {
  cropBtn.disabled = !cropEnabled;
  downloadBtn.disabled = !downloadEnabled;
}

setButtonsState(false, false);

fileInput.addEventListener('change', function(e) {
  const file = e.target.files[0];
  if (!file) return;
  
  if (file.size > 300 * 1024) {
    alert('Файл больше 300 КБ');
    fileInput.value = '';
    return;
  }
  
  const reader = new FileReader();
  reader.onload = function(event) {
    image.src = event.target.result;
    
    image.onload = function() {
      if (cropper) {
        cropper.destroy();
      }
      
      cropper = new Cropper(image, {
        aspectRatio: NaN,
        viewMode: 1,
        dragMode: 'crop',
        cropBoxMovable: true,
        cropBoxResizable: true,
        autoCropArea: 0.6,
        guides: true,
        center: true
      });
      
      setButtonsState(true, false);
      resultDiv.classList.add('hidden');
      currentCroppedBlob = null;
      preview.removeAttribute('src');  
    };
  };
  reader.readAsDataURL(file);
});

cropBtn.addEventListener('click', function() {
  if (!cropper) {
    alert('Сначала загрузите изображение');
    return;
  }
  
  try {
    const croppedCanvas = cropper.getCroppedCanvas();
    if (!croppedCanvas) {
      alert('Выделите область для обрезки');
      return;
    }
    
    croppedCanvas.toBlob(function(blob) {
      if (!blob) {
        alert('Ошибка обрезки');
        return;
      }
      
      currentCroppedBlob = blob;
      const croppedUrl = URL.createObjectURL(blob);
      preview.src = croppedUrl;
      
      resultDiv.classList.remove('hidden');
      setButtonsState(true, true);
    }, 'image/png');
    
  } catch (error) {
    alert('Ошибка при обрезке');
  }
});

downloadBtn.addEventListener('click', function() {
  if (!currentCroppedBlob) {
    alert('Сначала обрежьте изображение');
    return;
  }
  
  const link = document.createElement('a');
  const url = URL.createObjectURL(currentCroppedBlob);
  link.href = url;
  link.download = 'cropped.png';
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
  
  setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 100);
});