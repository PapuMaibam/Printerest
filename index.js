    // Include your uploaded image + extra samples
    const images = [
      "https://i.pinimg.com/736x/f8/9a/0d/f89a0d5b06127023d3ce75e6dd5486bd.jpg", // Your uploaded image (in same folder)
      "https://i.pinimg.com/736x/e1/88/7f/e1887ffd6ac158974eb5e0d5ecb7cdd8.jpg",
      "https://i.pinimg.com/736x/65/0d/50/650d503fae1812832cdde408e773daa9.jpg",
      "https://i.pinimg.com/736x/52/97/d7/5297d79b1de519e711f8cfc813909f29.jpg",
      "https://i.pinimg.com/736x/0d/58/39/0d583914ce9753120381bb79ab18b957.jpg",
      "https://i.pinimg.com/1200x/17/de/0e/17de0e593ded461e60d62afc938077e5.jpg",
      "https://i.pinimg.com/736x/e7/02/a9/e702a9c22f8229c150b289367706a619.jpg",
      "https://i.pinimg.com/736x/33/a4/33/33a433df59d41dd17a35dc128a7bd880.jpg",
      "https://i.pinimg.com/736x/d4/ea/1a/d4ea1a55d66c2079e9d6eb54f6e29083.jpg",
      "https://i.pinimg.com/1200x/a5/eb/5a/a5eb5aff47d19fe4ebab84fed60ac7aa.jpg"
    ];

    const gallery = document.getElementById("gallery");

    // Dynamically create pins
    images.forEach(src => {
      const pin = document.createElement("div");
      pin.classList.add("pin");
      const img = document.createElement("img");
      img.src = src;
      pin.appendChild(img);
      gallery.appendChild(pin);
    });