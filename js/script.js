async function fetchDogImage() {
    const dogImage = document.getElementById('dogImage');
   const newDogBtn = document.getElementById('newDogBtn');

  const url='https://dog.ceo/api/breeds/image/random';
  const response= await fetch(url);
  const data = await response.json();
  dogImage.src = data.message;
}
fetchDogImage();


newDogBtn.addEventListener('click', fetchDogImage);