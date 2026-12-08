const higlightCards = [
    {
        name: "Worship & Praise",
        image: "images/swollen sunday worship image.webp",
        description: "Moments of Worship and Praise"
    },
    {
        name: "The Gathering",
        image: "images/swollen sunday the gathering.jpg",
        description: "The People and Atmosphere",
    },
    {
        name: "The Atmosphere",
        image: "images/swollen sunday hero image.jpg",
        description: "Energy, Excitement, Joy and Unity",
    }
];
higlightCards.forEach((card) => {
    document.querySelector('.cards').innerHTML += `
  <div>
                <h2>${card.name}</h2>
                <figure>
                    <img src="${card.image}" alt="${card.name}">
                    <figcaption>${card.description}</figcaption>
                </figure>
            </div>
    `
})


