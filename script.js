document.getElementById('loginForm').addEventListener('submit', function (e) {
      e.preventDefault();
      
      const btn = this.querySelector('.login-btn');
      const btnText = btn.querySelector('.btn-text');
      const loading = btn.querySelector('.loading');
      
      // Show loading animation
      btn.disabled = true;
      btnText.textContent = 'Loading';
      loading.style.display = 'inline-block';
      
      // Delay to show loading effect
      setTimeout(() => {
        document.getElementById('loginContainer').style.display = 'none';
        document.getElementById('mainContent').style.display = 'block';
        loadPlaces(0, 4);
      }, 1500);
    });

    const places = [
      {
        name: "Shri Kashi Vishwanath Temple",
        image: "https://media.assettype.com/deccanherald%2Fimport%2Fsites%2Fdh%2Ffiles%2Farticle_images%2F2020%2F05%2F19%2Ffile78dyvtvft2btvgg7aqu-431705513-1576246883.jpg?w=undefined&auto=format%2Ccompress&fit=max",
        desc: "The Kashi Vishwanath Temple is famous for being one of the twelve Jyotirlingas, the holiest of all Shiva temples, and a significant pilgrimage site for Hindus.",
        map: "https://maps.app.goo.gl/azXpaJgTuw74cqoY8" 
      },
      {
        name: "Shri Badarinath Temple",
        image: "https://lh3.googleusercontent.com/gps-cs-s/AG0ilSxSmF8QVcNQVlKE7pj7YhzP0yeg07wgKElvKIzjZMLCrzdL-0y7tiowx6eB_V5D1SrkD_FhsSEZEtnuc8o7r2FIaPJ0iOj-IJ80PtVp1bbaaEqdkGlTOA2_EiYig4ifQVuHplME=s1360-w1360-h1020",
        desc: "The Badrinath Temple's speciality is its status as a highly sacred pilgrimage site dedicated to Lord Vishnu, located at a high altitude beside the Alaknanda River in the Himalayas.",
        map: "https://maps.app.goo.gl/6x7UQ5USrf48e6rQ9"
      },
      {
        name: "Shri Kedarnath Jyotirlinga Temple",
        image: "https://lh3.googleusercontent.com/gps-cs-s/AG0ilSwjueKfMONgdyRn94Y2tS8yX9w4HU2CpIfoGfuaTXijik3lzyPaDyVGnoR5DbzFYussvTDTQG8hjY6azuYOtK93AmKBa7ac2KIkGSbrFCEcgdRYQs4jVm0l2Bs_sRg-DOh8q0F5bg=s1360-w1360-h1020",
        desc: "Kedarnath Temple is renowned for its ancient architecture, spiritual significance as one of the twelve Jyotirlingas dedicated to Lord Shiva, and its breathtaking location amidst the snow-capped peaks of the Himalayas.",
        map: "https://maps.app.goo.gl/s4TB6EdcbRU9oFZS9"
      },
      {
        name: "Sree Padmanabhaswamy Temple",
        image: "https://lh3.googleusercontent.com/gps-cs-s/AG0ilSy7OSVlNX7GAQqQU8J13_RQKu_i6U48qopYoXtqNz4iyzSa9HZ06KxUif5MB4uTKptYkHC-IsbwD-5xtNhuex_SzvXC4ss9iWYPl1yiKGZukLSMRxs9fbAUJ3tCCKUHe1qy4sA=s1360-w1360-h1020",
        desc: "The Padmanabhaswamy Temple is renowned for its intricate Dravidian architecture, its vast wealth discovered in its vaults, and its significance as a major Hindu pilgrimage site dedicated to Lord Vishnu.",
        map: "https://maps.app.goo.gl/1s6jjyKFThaeHc396"
      },
      {
        name: "Amarnath Cave Temple",
        image: "https://www.tourmyindia.com/states/jammu-kashmir/image/amarnath-cave-temple2.jpg",
        desc: "The Amarnath Cave Temple is famous for its natural ice Shiva Lingam, its spiritual significance in Hindu mythology, and the challenging pilgrimage trek through the scenic Himalayas to reach the cave.",
        map: "https://maps.app.goo.gl/4Jx9WqnXhMUqQTY46"
      },
      {
        name: "Shree Jagannatha Temple",
        image: "https://i0.wp.com/stampedmoments.com/wp-content/uploads/2025/06/jagannath-temple-puri.jpg?fit=1024%2C768&ssl=1",
        desc: "The Jagannath Temple is renowned for its grand annual Rath Yatra (Chariot Festival), its unique deities made of wood, and its significance as a major pilgrimage site in Hinduism dedicated to Lord Jagannath (a form of Lord Vishnu).",
        map: "https://maps.app.goo.gl/uVESmN7bZBXGdwXJA"
      },
      {
        name: "Meenakshi Amman Temple",
        image: "https://www.muthutourism.com/img/placevisit/large/meenakshi.jpg",
        desc: "The Meenakshi Amman Temple is famous for its stunning Dravidian architecture, intricate sculptures, and vibrant gopurams (gateway towers), as well as its significance as a major Hindu pilgrimage site dedicated to Goddess Meenakshi (a form of Parvati) and Lord Sundareswarar (a form of Shiva).",
        map: "https://maps.app.goo.gl/q4ASqciNAVStqLyMA"
      },
      {
        name: "Sri Venkateswara Swamy Temple",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d9/Tirumala_Venkateswara_temple_entrance_09062015.JPG/2554px-Tirumala_Venkateswara_temple_entrance_09062015.JPG",
        desc: " The Tirumala Venkateswara Temple is renowned for being one of the richest and most visited pilgrimage sites in the world, its stunning Dravidian architecture, and its significance as a major Hindu temple dedicated to Lord Venkateswara (a form of Vishnu).",
        map: "https://maps.app.goo.gl/7jEDU5bYEvKV9GqL8"
      },
      {
        name: "Swaminarayan Akshardham",
        image: "https://static.toiimg.com/photo/48052049/.jpg",
        desc: "Akshardham is famous for its breathtaking architecture, which includes intricate carvings and majestic domes, and its status as the world's largest comprehensive Hindu temple according to the Guinness World Records.",
        map: "https://maps.app.goo.gl/pneATp4LMPY3odnPA"
      },
      {
        name: "Dwarkadhish Temple",
        image: "https://www.astroved.com/astropedia/assets/images/temples/dwarkadhish.jpg",
        desc: "The Dwarkadhish Temple is renowned for its stunning architecture, its significance as one of the Char Dham pilgrimage sites dedicated to Lord Krishna, and its rich history dating back over 2,000 years.",
        map: "https://maps.app.goo.gl/oiTwzH4kPc1Bpd8bA"
      },
      {
        name: "Golden Temple",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/9/94/The_Golden_Temple_of_Amrithsar_7.jpg/1200px-The_Golden_Temple_of_Amrithsar_7.jpg",
        desc: "The Golden Temple is famous for its stunning architecture adorned with gold plating, its serene and spiritual ambiance, and its significance as the holiest shrine in Sikhism, welcoming people of all faiths.",
        map: "https://maps.app.goo.gl/kjrtSJbfXmcbq4FP9"
      },
      {
        name: "Mahabalipuram Shore Temple",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/74/Shore_Temple_-Mamallapuram_-Tamil_Nadu_-N-TN-C55.jpg/1200px-Shore_Temple_-Mamallapuram_-Tamil_Nadu_-N-TN-C55.jpg",
        desc: "The Shore Temple is renowned for its stunning Dravidian architecture, its historical significance as one of the oldest structural stone temples in South India, and its picturesque location overlooking the Bay of Bengal.",
        map: "https://maps.app.goo.gl/UGtJUSBbBxhoNUnYA"
      },
      {
        name: "Somnath Temple",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/a/ac/Somanath_Temple.jpg/500px-Somanath_Temple.jpg",
        desc: "The Somnath Temple is famous for its rich history as one of the twelve Jyotirlingas dedicated to Lord Shiva, its stunning Chalukya-style architecture, and its resilience, having been rebuilt multiple times after invasions and destructions.",
        map: "https://maps.app.goo.gl/EuY585RRrGsX1y4XA"
      },
      {
        name: "Ram Mandir",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/df/Ayodhya_Ram_Mandir_Inauguration_Day_Picture.jpg/1200px-Ayodhya_Ram_Mandir_Inauguration_Day_Picture.jpg",
        desc: "The Ram Mandir is renowned for its grand architectural design, its significance as a major Hindu pilgrimage site dedicated to Lord Rama, and its historical and cultural importance in Indian history.",
        map: "https://maps.app.goo.gl/PfbCf9k4uGzUXKov8"
      },
      {
        name: "Sun Temple",
        image: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Sun_Temple_Konark_Puri_District_Odisha.jpg/1280px-Sun_Temple_Konark_Puri_District_Odisha.jpg",
        desc: "The Sun Temple is famous for its stunning Kalinga architecture, its intricate stone carvings depicting various aspects of life and mythology, and its unique design as a chariot dedicated to the Sun God, Surya.",
        map: "https://maps.app.goo.gl/a3Bio4sKLyfsj3oH9"
      },
      {
        name: "Mukteswara Temple",
        image: "https://www.sahapediaexperiences.org/sites/default/files/2021-11/Mukteshvara-Temple-at-Bhubaneswar.jpg",
        desc: "The Mukteswara Temple is renowned for its exquisite architecture, intricate carvings, and its significance as a masterpiece of Odishan temple design, often referred to as the 'Gem of Odisha Temples.'",
        map: "https://maps.app.goo.gl/SPKAq5Ld3D4xbqnm9"
      }
    ];

    let currentIndex = 0;

    function loadPlaces(start, count) {
      const container = document.getElementById('placeContainer');
      for (let i = start; i < start + count && i < places.length; i++) {
        const place = places[i];
        const div = document.createElement('div');
        div.className = 'place-card';
        div.innerHTML = `
          <img src="${place.image}" alt="${place.name}" class="place-image" />
          <div class="place-content">
            <h3 class="place-name">${place.name}</h3>
            <p class="place-description">${place.desc}</p>
            <a href="${place.map}" target="_blank" rel="noopener noreferrer" class="map-link"> Visit</a>
          </div>
        `;
        container.appendChild(div);
      }
      currentIndex += count;
      if (currentIndex >= places.length) {
        document.getElementById('seeMoreBtn').style.display = 'none';
      }
    }

    document.getElementById('seeMoreBtn').addEventListener('click', function () {
      loadPlaces(currentIndex, 4);
    });

    document.getElementById('exitBtn').addEventListener('click', function () {
      document.getElementById('mainContent').style.display = 'none';
      document.getElementById('loginContainer').style.display = 'flex';
      
      // Reset form and button state
      const form = document.getElementById('loginForm');
      form.reset();
      const btn = form.querySelector('.login-btn');
      const btnText = btn.querySelector('.btn-text');
      const loading = btn.querySelector('.loading');
      btn.disabled = false;
      btnText.textContent = 'Start Exploring';
      loading.style.display = 'none';
      
      // Reset gallery
      document.getElementById('placeContainer').innerHTML = '';
      currentIndex = 0;
      document.getElementById('seeMoreBtn').style.display = 'inline-block';
    });