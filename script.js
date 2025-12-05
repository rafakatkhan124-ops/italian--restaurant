<!DOCTYPE html>
<html lang="en">
<head>
<meta charset="UTF-8">
<meta name="viewport" content="width=device-width, initial-scale=1">

<style>
body {
  font-family: Arial, sans-serif;
  margin: 0;
  background-color: black;  /* Add black background */
}

.box {
  position: relative;
  max-width: 800px;
  margin: 20px auto;
  overflow: hidden;
  border-radius: 10px;
}

.box img {  
  width: 100%;
  height: 350px;
  object-fit: cover;
}

.center-text {
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  color: white;
  background: rgba(0, 0, 0, 0.5);
  padding: 15px;
  border-radius: 5px;
  text-align: center;
}

.bottom-text {
  position: absolute;
  bottom: 0;
  width: 100%;
  padding: 15px;
  background: rgba(0, 0, 0, 0.5);
  color: white;
}
</style>

</head>
<body>

<div class="box">
  <img src="https://www.tinbuilding.com/wp-content/uploads/2024/09/download-6-scaled-920x518.webp">
  <div class="center-text">
    <h2>Ceviche</h2>
    <p>nature knows better</p>
  </div>
</div>

<div class="box"> <!-- Removed the extra '<' -->
  <img src="https://platform.ny.eater.com/wp-content/uploads/sites/6/chorus/uploads/chorus_asset/file/25056267/Cafe__Carmellini_Interior_Hero_2_WA__1_.jpeg?quality=90&strip=all&crop=0%2C0%2C100%2C100&w=2400">
  <div class="bottom-text">
    Enjoy great food in a warm and welcoming space.
  </div>
</div>

<!-- IMAGE 3 + TEXT -->
<div class="box">
  <img src="https://www.livingnorth.com/images/media/articles/food-and-drink/eat-and-drink/262%20Italian%20Rests/Feature.jpg?fm=pjpg&w=1000&q=95">
</div>
<p style="max-width:800px; margin:15px auto; text-align:center; color:white;">
  Enjoy fresh Italian food made with care—warm pasta, tasty seafood, and soft bread.
</p>

</body>
</html>
