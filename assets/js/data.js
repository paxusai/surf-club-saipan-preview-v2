/*
 * Surf Club Restaurant (Saipan): site data.
 * Every fact here comes from a public source checked on 27 Nov 2026. See RESEARCH.md for the full list.
 * Edit this file to change hours, specials, menu items and prices. No build step needed.
 *
 * Source keys used in comments:
 *   [MENU-0526]  Official "Menu Post Typhoon", dated 05/26/2026 (Instagram @surfclubsaipanrestaurant, May 26, 2026)
 *   [LUNCH-1110] Official Lunch Specials boards, REV2026-1110 (Instagram, Nov 15, 2026)
 *   [FB]         Official Facebook page facebook.com/SurfClubSaipan (About + posts)
 *   [FB-COVER]   Facebook cover photo with business hours, posted Sep 21, 2026
 *   [SRH]        saipansurfriderhotel.com (Surfrider Resort Hotel, same owner)
 *   [GMAPS]      Google Maps listing (checked Nov 27, 2026)
 */
window.SC = {
  name: "Surf Club Restaurant",
  shortName: "Surf Club",
  owner: "Triple J Saipan",                 // email domain triplejsaipan.com [FB]; Saipan Tribune
  established: "October 2016",              // Saipan Tribune via search snippet: officially opened Oct 9, 2016; Yelp "Established in 2016"
  establishedYear: 2016,
  intro: "Beachfront views, American and island cuisine, and an amazing bar selection.", // paraphrase of [FB] intro
  address: {
    street: "San Isidro Ave",
    locality: "Chalan Kanoa II",
    city: "Saipan",
    region: "MP",
    postal: "96950",
    country: "Northern Mariana Islands",
    landmark: "On the beach behind the Surfrider Resort Hotel" // [SRH], Saipan Tribune
  },
  geo: { lat: 15.147335, lng: 145.700666 },   // [GMAPS]
  plusCode: "4PW2+W7 Chalan Kanoa II",        // [GMAPS]
  phones: [
    { display: "(670) 235-1122", tel: "+16702351122" },   // [FB], [GMAPS], menu
    { display: "(670) 234-1798", tel: "+16702341798" }    // [SRH], Instagram bio, flyers
  ],
  email: "surfclub@triplejsaipan.com",          // [FB], [SRH]
  cateringEmail: "pmanicad@triplejsaipan.com",  // printed on [MENU-0526] for catering & events
  links: {
    facebook: "https://www.facebook.com/SurfClubSaipan/",
    instagram: "https://www.instagram.com/surfclubsaipanrestaurant/",
    googleMaps: "https://www.google.com/maps/place/Surf+Club+Saipan+Restaurant/data=!4m2!3m1!1s0x66d8b18821783a95:0xc02f90df5acebcd",
    directions: "https://www.google.com/maps/dir/?api=1&destination=15.147335%2C145.700666",
    hotel: "https://saipansurfriderhotel.com/"
  },
  serviceCharge: "10%",                         // printed on menu & every promo flyer
  services: ["Dine-in", "Outdoor seating", "Take-out & pickup", "Catering & events"], // [FB] + [MENU-0526]
  ratings: [                                     // dated snapshots, refresh before launch
    { source: "Google", value: "4.1", count: "958 reviews", asOf: "Nov 2026" },
    { source: "Facebook", value: "96%", count: "recommend (747 reviews)", asOf: "Nov 2026" }
  ],

  /* Weekly hours, Saipan time (ChST, UTC+10). day: 0 = Sunday.
     [FB-COVER] Sep 21, 2026. It matches Google Maps and Wanderlog. Older versions differ: see RESEARCH.md. */
  hours: [
    { day: 0, sessions: [{ label: "Breakfast", open: "07:00", close: "14:00" }, { label: "Dinner", open: "17:00", close: "21:00" }] },
    { day: 1, sessions: [{ label: "Lunch", open: "10:30", close: "14:00" }, { label: "Dinner", open: "17:00", close: "21:00" }] },
    { day: 2, sessions: [{ label: "Lunch", open: "10:30", close: "14:00" }, { label: "Dinner", open: "17:00", close: "21:00" }] },
    { day: 3, sessions: [{ label: "Lunch", open: "10:30", close: "14:00" }, { label: "Dinner", open: "17:00", close: "21:00" }] },
    { day: 4, sessions: [{ label: "Lunch", open: "10:30", close: "14:00" }, { label: "Dinner", open: "17:00", close: "21:00" }] },
    { day: 5, sessions: [{ label: "Lunch", open: "10:30", close: "14:00" }, { label: "Dinner", open: "17:00", close: "21:00" }] },
    { day: 6, sessions: [{ label: "Lunch", open: "10:30", close: "14:00" }, { label: "Dinner", open: "17:00", close: "21:00" }] }
  ],

  /* Specials board. Items past their `ends` date are hidden automatically (dates are ChST).
     The countdown targets the soonest `ends` among active specials that have one. */
  specials: [
    {
      id: "thanksgiving-feast", title: "Thanksgiving Feast", price: 32.95, tag: "Holiday",
      ends: "2026-11-30T23:59:59+10:00", endsLabel: "Nov 30",
      desc: "Three courses: creamy pumpkin soup, then seasoned baked turkey over stuffing with glazed ham, cranberry sauce, mashed potatoes and steamed vegetables. Pumpkin pie and iced tea to finish.",
      note: "Also: Thanksgiving Ham Special, $15.95. Available Nov 16–30, 2026.",
      img: "assets/img/food-thanksgiving-feast.jpg", flyer: "assets/img/flyer-thanksgiving-feast.jpg",
      src: "Instagram, Nov 15, 2026"
    },
    {
      id: "thanksgiving-platters", title: "Thanksgiving Platters to go", priceFrom: 20, tag: "Take-out",
      ends: "2026-11-30T23:59:59+10:00", endsLabel: "Nov 30",
      desc: "Party trays of local favorites: Chicken & Shrimp Kelaguen, Salt & Pepper Shrimp, Chopsteak, Crabmeat Pasta, Red Rice and more. Pre-order required.",
      note: "15 trays from $20 (Fried Rice) to $54. Promo Nov 23–30, 2026.",
      img: "assets/img/food-party-trays.jpg", flyer: "assets/img/flyer-thanksgiving-platters.jpg",
      src: "Facebook, Nov 23, 2026"
    },
    {
      id: "lunch-specials", title: "Weekday Lunch Specials", priceFrom: 13, tag: "Mon–Fri · 11–2",
      desc: "Escabeche, Beef Tinaktak, BBQ St. Louis Ribs, a 12 oz Certified Angus Beef® sirloin and more. Add soup or salad for $1, or unlimited iced tea or lemonade for $1.",
      note: "Available Monday to Friday, 11:00 AM – 2:00 PM.",
      img: "assets/img/food-sirloin.jpg", flyer: "assets/img/flyer-lunch-specials-b.jpg", flyer2: "assets/img/flyer-lunch-specials-a.jpg",
      src: "Instagram, Nov 15, 2026 (REV2026-1110)"
    },
    {
      id: "wings", title: "Best-selling Chicken Wings", price: 11, tag: "Dine-in",
      desc: "Eight pieces, BBQ or Buffalo, with carrot and celery sticks and ranch.",
      note: "Posted Oct 23, 2026. Dine-in only.",
      img: "assets/img/food-wings.jpg", flyer: "assets/img/flyer-chicken-wings.jpg",
      src: "Facebook, Oct 23, 2026"
    }
  ],

  /* Menu photos: items with `photo.representative: true` use a freely licensed stand-in photo from
     Wikimedia Commons (credit + license in `photo`), shown with a "Sample photo" label until Surf Club
     supplies its own. Replace `img` and delete `photo` when a real Surf Club photo is available.
     Menu [MENU-0526] plus [LUNCH-1110]. Prices in USD. A 10% service charge applies.
     tags: island = Chamorro / local dish; sea = seafood; cab = Certified Angus Beef® (marked on menu);
           fav = mentioned often in guest reviews (Google review topics, Wanderlog). */
  menu: [
    { id: "appetizers", name: "Appetizers", items: [
      { name: "Fresh Lumpia", price: 11.95, desc: "Pork, shrimp, veggies and rice stick noodles. Served with our special peanut sauce.", img: "assets/img/food-fresh-lumpia.jpg" },
      { name: "Tuna Poke", price: 14.95, desc: "Diced yellowfin tuna with soy, sesame oil, fresh chili, ginger and garlic.", tags: ["sea", "fav"] },
      { name: "Flamin' Shrimp", price: 14.95, desc: "Crispy fried shrimp tossed in our Flamin' hot and sweet sauce.", tags: ["sea"] },
      { name: "Spinach Artichoke Dip", price: 11.95, desc: "Spinach and artichoke hearts blended with creamy cheeses and herbs. Served with crispy corn chips.", tags: ["fav"], img: "assets/img/menu/spinach-artichoke-dip.jpg", photo: { representative: true, by: "Famartin", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:2019-03-20_20_20_34_A_bowl_of_spinach-artichoke_dip_at_the_Applebee%27s_in_Fair_Lakes,_Fairfax_County,_Virginia.jpg" } },
      { name: "Fried Lumpia", price: 16.95, variants: [{ label: "Half", price: 12.95 }, { label: "Full", price: 16.95 }], desc: "Our famous lumpia: pork, crab, chicken, veggies, vermicelli noodles and Surf Club's secret seasoning. Wrapped, deep fried, and served with romaine, bean sprouts, egg noodles and lumpia sauce.", img: "assets/img/menu/fried-lumpia.jpg", photo: { representative: true, by: "Ralff Nestor Nacor", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Lumpiang_Shanghai,_Aug_2024.jpg" } },
      { name: "Chicken Kelaguen", price: 9.95, desc: "Island favorite! Fire-grilled chicken tossed with fresh chili, onion, ginger, lemon juice and fresh grated coconut. Served with flour tortilla. Make it Shrimp Kelaguen, add $2.00.", tags: ["island"] }
    ]},
    { id: "salads-soups", name: "Salads & Soups", items: [
      { name: "Chicken Caesar Salad", price: 15.95, desc: "With parmesan cheese, croutons and bacon bits.", img: "assets/img/menu/chicken-caesar-salad.jpg", photo: { representative: true, by: "Prayitno", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0", source: "https://commons.wikimedia.org/wiki/File:Caesar_Salad_%26_Grilled_Chicken_(30548011308).jpg" } },
      { name: "Shrimp Caesar Salad", price: 16.95, desc: "With parmesan cheese, croutons and bacon bits.", tags: ["sea"], img: "assets/img/menu/shrimp-caesar-salad.jpg", photo: { representative: true, by: "Prayitno", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0", source: "https://commons.wikimedia.org/wiki/File:Caesar_Salad_%26_Grilled_Shrimps_(19461199606).jpg" } },
      { name: "New England Clam Chowder", price: 7.95, variants: [{ label: "Cup", price: 7.95 }, { label: "Bowl", price: 11.95 }], desc: "Homemade with potatoes, clams and bacon.", tags: ["sea"], img: "assets/img/menu/new-england-clam-chowder.jpg", photo: { representative: true, by: "Prayitno", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0", source: "https://commons.wikimedia.org/wiki/File:Cup_of_Clam_Chowder_Soup_(13321894655).jpg" } },
      { name: "Chicken Charakilis", price: 6.95, variants: [{ label: "Cup", price: 6.95 }, { label: "Bowl", price: 10.95 }], desc: "Local favorite! Soup made of chicken, rice, achiote seeds and coconut milk.", tags: ["island"] }
    ]},
    { id: "island-favorites", name: "Island Favorites", items: [
      { name: "Chicken Lemongrass", price: 14.95, desc: "Sautéed boneless chicken with garlic, onions and a blend of lemongrass and spices. Served with a side of salad and rice.", img: "assets/img/menu/chicken-lemongrass.jpg", photo: { representative: true, by: "Brian Bilek", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0", source: "https://commons.wikimedia.org/wiki/File:Lemongrass_chicken_at_Quan_Nem_Ninh_Hoa,_Sacramento.jpg" } },
      { name: "Fried Rice Pork Chops", price: 18.95, variants: [{ label: "Pork Chops", price: 18.95 }, { label: "Chicken", price: 17.95 }, { label: "Shrimp", price: 16.95 }], desc: "Two marinated pork chops, deep fried and served with our very own fried rice and finadene.", tags: ["island", "fav"], img: "assets/img/menu/fried-rice-pork-chops.jpg", photo: { representative: true, by: "Ceeseven", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Pork_Chop_with_Tomato_Fried_Rice.jpg" } },
      { name: "Spaghetti Bolognese", price: 13.95, desc: "Homemade Italian meat sauce topped with parmesan cheese. Served with garlic toast.", img: "assets/img/menu/spaghetti-bolognese.jpg", photo: { representative: true, by: "Triplec85", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Spaghetti_Bolognese_von_Unico_Tauberbischofsheim.jpg" } },
      { name: "Penne Pasta", price: 14.95, desc: "Served mild or spicy, with garlic toast.", img: "assets/img/menu/penne-pasta.jpg", photo: { representative: true, by: "Petar Milošević", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Penne_Arrabbiata.jpg" } },
      { name: "Crispy Noodles", price: 18.95, desc: "Deep-fried egg noodles topped with stir-fried shrimp, chicken, squid and veggies. Large enough for two!", tags: ["sea"] },
      { name: "Chop Steak", price: 19.95, desc: "Stir-fried Certified Angus Beef® strips and veggies. Served with jasmine rice and finadene.", tags: ["cab", "island"], img: "assets/img/menu/chop-steak.jpg", photo: { representative: true, by: "jules", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0", source: "https://commons.wikimedia.org/wiki/File:Ginger_beef_stir_fry.jpg" } },
      { name: "Beef Broccoli", price: 15.95, desc: "Certified Angus Beef® knuckles sautéed with broccoli, carrots and onions in our homemade special sauce. Served with rice.", tags: ["cab"], img: "assets/img/menu/beef-broccoli.jpg", photo: { representative: true, by: "jeffreyw", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0", source: "https://commons.wikimedia.org/wiki/File:Broccoli_beef_(5457397534).jpg" } }
    ]},
    { id: "from-the-sea", name: "Specialty from the Sea", items: [
      { name: "Fish & Chips", price: 15.95, desc: "Beer-battered mahi with french fries and tartar sauce.", tags: ["sea"], img: "assets/img/menu/fish-and-chips.jpg", photo: { representative: true, by: "Mtaylor848", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0", source: "https://commons.wikimedia.org/wiki/File:Fish_and_chips_at_the_Broken_Bridge,_Pontefract_(6th_April_2026).jpg" } },
      { name: "Grilled Salmon", price: 24.95, desc: "A light dish of grilled salmon or mahi-mahi with steamed veggies, red rice and finadene.", tags: ["sea", "island"], img: "assets/img/menu/grilled-salmon.jpg", photo: { representative: true, by: "Prayitno", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0", source: "https://commons.wikimedia.org/wiki/File:Grilled_Teriyaki_Salmon_(10900376705).jpg" } },
      { name: "Crab Meat Pasta", price: 19.95, variants: [{ label: "Regular", price: 19.95 }, { label: "Large", price: 33.95 }], desc: "Crab meat and spaghetti tossed in our homemade tomato and cream sauce.", tags: ["sea"] },
      { name: "Escabeche Parrot Fish", price: 31.95, desc: "Deep-fried jumbo parrot fish in escabeche sauce with kang kong, eggplant and string beans. Served with rice.", tags: ["sea", "island"] },
      { name: "Fisherman's Spaghetti", price: 19.95, variants: [{ label: "Regular", price: 19.95 }, { label: "Large", price: 33.95 }], desc: "Spaghetti in alfredo sauce with shrimp, calamari, local chili peppers and chili flakes.", tags: ["sea"], img: "assets/img/menu/fishermans-spaghetti.jpg", photo: { representative: true, by: "pelican from Tokyo, Japan", license: "CC BY-SA 2.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/2.0", source: "https://commons.wikimedia.org/wiki/File:Seafood_cream_spaghetti_(8192349219).jpg" } },
      { name: "Pad Thai Shrimp", price: 17.95, desc: "Stir-fried noodles with shrimp or chicken, tofu, bean sprouts, eggs and chilis. Garnished with peanuts and green onions. Mild or hot.", tags: ["sea"], img: "assets/img/menu/pad-thai-shrimp.jpg", photo: { representative: true, by: "P1898", license: "CC BY 4.0", licenseUrl: "https://creativecommons.org/licenses/by/4.0", source: "https://commons.wikimedia.org/wiki/File:Shrimp_Pad_Thai_2026-09-11_classic_02.jpg" } },
      { name: "Salt & Pepper Shrimp", price: 17.95, desc: "Hand-breaded jumbo shrimp, deep fried, then tossed with onions and spices. Served over lettuce with rice.", tags: ["sea"] }
    ]},
    { id: "off-the-grill", name: "Off the Grill", items: [
      { name: "Loco Moco", price: 18.95, desc: "½ lb Certified Angus Beef® patty over rice with a sunny-side-up egg and gravy. Topped with frizzled onions and green onions.", tags: ["cab", "fav"], img: "assets/img/menu/loco-moco.jpg", photo: { representative: true, by: "Ocdp", license: "CC0", licenseUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en", source: "https://commons.wikimedia.org/wiki/File:Loco_moco_001.jpg" } },
      { name: "Certified Angus Beef® Sirloin Steak", price: 29.95, desc: "Grilled 12 oz sirloin with steamed veggies, gravy and red rice.", tags: ["cab"], img: "assets/img/food-sirloin.jpg" },
      { name: "Ribeye Steak", price: 39.95, desc: "Grilled 15 oz Certified Angus Beef® ribeye with steamed veggies and gravy. Choose baked potato, jasmine rice or red rice.", tags: ["cab"] },
      { name: "BBQ Pork Ribs", price: 21.95, desc: "1 lb slow-roasted marinated pork ribs brushed with our homemade BBQ sauce. Served with red rice and veggies." },
      { name: "BBQ Short Ribs", price: 32.95, desc: "1 lb Certified Angus Beef® short ribs, grilled and served with veggies, red rice and finadene.", tags: ["cab", "island"], img: "assets/img/menu/bbq-short-ribs.jpg", photo: { representative: true, by: "Kth696586", license: "CC BY-SA 3.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/3.0", source: "https://commons.wikimedia.org/wiki/File:20210212_LA%EA%B0%88%EB%B9%84.jpg" } },
      { name: "Taga Burger", price: 18.95, desc: "½ lb Certified Angus Beef® patty with an island twist: topped with Spam and caramelized pineapple, finished with our homemade BBQ sauce.", tags: ["cab", "island"], img: "assets/img/menu/taga-burger.jpg", photo: { representative: true, by: "Personal Creations", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0", source: "https://commons.wikimedia.org/wiki/File:Burger_hamburger_Hawaiian_spam_luncheon_meat_patty_grilled_pineapple_lettuce_onion_American_cheese_teriyaki_sauce_hawaiian_sweet_roll_bun_cutting_board_(27801929284).jpg" } },
      { name: "BBQ St. Louis Ribs", price: 14.95, desc: "Lathered in BBQ sauce and cooked to perfection.", img: "assets/img/food-st-louis-ribs.jpg" },
      { name: "Bob's Big Burger", price: 14.95, desc: "½ lb Certified Angus Beef® patty on an open-faced toasted bun with cheddar and veggies. Served with hot, crispy fries. Add bacon $1.00.", tags: ["cab"], img: "assets/img/menu/bobs-big-burger.jpg", photo: { representative: true, by: "Ruth Hartnup from Vancouver, Canada", license: "CC BY 2.0", licenseUrl: "https://creativecommons.org/licenses/by/2.0", source: "https://commons.wikimedia.org/wiki/File:%27Wicked_Deadly_Cheeseburger%27_at_Romer%27s_(10090097444).jpg" } },
      { name: "Party Size", price: 53.95, desc: "Made for sharing: short ribs, pork spare ribs and boneless chicken, all grilled and served with red rice and veggies." }
    ]},
    { id: "lunch-specials", name: "Weekday Lunch Specials", note: "Monday–Friday, 11:00 AM – 2:00 PM. Add soup or salad for $1, or unlimited iced tea or lemonade for $1.", items: [
      { name: "Escabeche with Grilled Salmon or Mahi Mahi", price: 15, desc: "A traditional Chamorro dish: grilled salmon or crispy mahi-mahi in tangy escabeche sauce with local eggplant, string beans and kangkong, over steamed jasmine rice.", tags: ["sea", "island"], img: "assets/img/food-escabeche.jpg" },
      { name: "Beef Tinaktak", price: 14, desc: "Traditional Chamorro dish: savory ground beef in a creamy coconut milk broth with tomatoes, long green beans, garlic and onions, over white rice.", tags: ["island"], img: "assets/img/food-tinaktak.jpg" },
      { name: "Tropical Citrus Salad", price: 13, variants: [{ label: "Salad", price: 13 }, { label: "Add chicken", price: 15 }, { label: "Add shrimp", price: 16 }], desc: "Lettuce, cucumber, red bell pepper, red onion and red cabbage with orange slices, parmesan and walnuts, in our homemade mango vinaigrette. Served with warm quesadillas.", img: "assets/img/food-citrus-salad.jpg" },
      { name: "BBQ St. Louis Ribs (Lunch)", price: 13, desc: "Slow-cooked ribs in smoky barbecue sauce with white rice, creamy coleslaw and fina'denne'.", img: "assets/img/food-st-louis-ribs.jpg" },
      { name: "Certified Angus Beef® Sirloin (Lunch)", price: 24, desc: "Fire-grilled 12 oz sirloin with savory gravy, red rice, coleslaw and fina'denne'.", tags: ["cab"], img: "assets/img/food-sirloin.jpg" },
      { name: "Rosemary Chicken", price: 13, desc: "Chicken breast in a garlic and herb infusion, baked golden brown. With white rice, coleslaw and fina'denne'.", img: "assets/img/food-rosemary-chicken.jpg" },
      { name: "Mushroom Swiss Burger", price: 16, desc: "Certified Angus Beef® patty with melted Swiss, sautéed onions and pan-seared mushrooms on a toasted bun, with crispy fries.", tags: ["cab"], img: "assets/img/food-mushroom-swiss.jpg" }
    ]},
    { id: "desserts", name: "Desserts", items: [
      { name: "Brownie Sundae", price: 8.95, desc: "Warm brownie with vanilla ice cream and whipped cream, drizzled with chocolate syrup.", img: "assets/img/menu/brownie-sundae.jpg", photo: { representative: true, by: "Missvain", license: "CC0", licenseUrl: "http://creativecommons.org/publicdomain/zero/1.0/deed.en", source: "https://commons.wikimedia.org/wiki/File:Little_River_Inn_Restaurant_-_March_2025_-_Sarah_Stierch_06.jpg" } },
      { name: "Fried Oreos", price: 8.95, desc: "Crispy, golden-fried Oreo cookies with vanilla ice cream and plenty of chocolate.", img: "assets/img/menu/fried-oreos.jpg", photo: { representative: true, by: "Cla1402group4", license: "CC BY-SA 4.0", licenseUrl: "https://creativecommons.org/licenses/by-sa/4.0", source: "https://commons.wikimedia.org/wiki/File:Deep_Fried_Oreo.JPG" } }
    ]},
    { id: "drinks", name: "Alcohol-Free Drinks", items: [
      { name: "Surfer's Smoothie", price: 8.00, desc: "Energy-packed: banana, strawberry, pineapple juice and vanilla ice cream." },
      { name: "Tropical Sunset", price: 6.00, desc: "Mango, orange and pineapple juice with grenadine." },
      { name: "Fresh Seasonal Fruit Smoothies", price: 7.00, desc: "Ask your server what's in season: honeydew, cantaloupe, orange, banana." },
      { name: "Peach & Beach Frosty", price: 7.00, desc: "Peach, mango juice and orange juice." },
      { name: "Very Berry Smoothie", price: 7.00, desc: "Strawberry, raspberry, cranberry and strawberry ice cream." },
      { name: "Surf Lemonades", price: 6.00, desc: "Your choice: pineapple, strawberry, raspberry, peach or classic lemonade." },
      { name: "Milkshakes", price: 6.95, desc: "Chocolate, vanilla or strawberry." },
      { name: "Illy Coffee", price: 5.00, desc: "Café latte, cappuccino or café mocha." },
      { name: "Coffee or Decaf", price: 3.00, desc: "" },
      { name: "Bottled Water", price: 2.00, variants: [{ label: "Mineral", price: 2.00 }, { label: "Acqua Panna", price: 4.00 }, { label: "San Pellegrino", price: 5.00 }], desc: "Still or sparkling." }
    ]},
    { id: "cocktails", name: "Cocktails", items: [
      { name: "Habanero Mojito", price: 8.00, desc: "Rum, habanero liqueur and mint with a twist of lemon and lime." },
      { name: "Blue CK", price: 9.00, desc: "Malibu rum, banana liqueur, pineapple juice and coconut syrup." },
      { name: "Lava Flow", price: 10.00, desc: "Malibu rum, pineapple, coconut and vanilla ice cream with a swirl of strawberry purée." },
      { name: "Vodka Cappuccino", price: 8.00, desc: "Vodka, Kahlúa, cacao liqueur and milk." }
    ]},
    { id: "beer", name: "Bottled Beer", items: [
      { name: "Asahi", price: 6.00, desc: "" },
      { name: "Asahi Draft Beer", price: 7.00, desc: "" },
      { name: "Budweiser", price: 7.00, desc: "" },
      { name: "Bud Light", price: 7.00, desc: "" },
      { name: "Corona", price: 7.00, desc: "" },
      { name: "Carlsberg", price: 7.00, desc: "" },
      { name: "Michelob Ultra", price: 7.00, desc: "" },
      { name: "Kona Big Wave", price: 8.00, desc: "" }
    ]},
    { id: "wine", name: "Wines", note: "Glass / bottle.", items: [
      { name: "Aniti Merlot & Cabernet", price: 6.00, variants: [{ label: "Glass", price: 6.00 }, { label: "Bottle", price: 30 }], desc: "Red" },
      { name: "Calvet Merlot & Cabernet", price: 7.00, variants: [{ label: "Glass", price: 7.00 }, { label: "Bottle", price: 30 }], desc: "Red" },
      { name: "Pinot Noir", price: 9.95, variants: [{ label: "Glass", price: 9.95 }], desc: "Red" },
      { name: "Josh Merlot & Cabernet", price: 9.95, variants: [{ label: "Glass", price: 9.95 }, { label: "Bottle", price: 45 }], desc: "Red" },
      { name: "Josh Cabernet Sauvignon", price: 9.95, variants: [{ label: "Glass", price: 9.95 }], desc: "Red · ask for bottle price", confirm: true },
      { name: "Silver Oak Cabernet Sauvignon", price: 9.95, variants: [{ label: "Glass", price: 9.95 }, { label: "Bottle", price: 199 }], desc: "Red", confirm: true },
      { name: "Rodney Strong Cabernet Sauvignon & Merlot", price: 9.95, variants: [{ label: "Glass", price: 9.95 }, { label: "Bottle", price: 45 }], desc: "Red" },
      { name: "Sutter Home Cabernet", price: 6.00, variants: [{ label: "Glass", price: 6.00 }, { label: "Bottle", price: 30 }], desc: "Red" },
      { name: "Aniti Chardonnay", price: 6.00, variants: [{ label: "Glass", price: 6.00 }, { label: "Bottle", price: 30 }], desc: "White" },
      { name: "Calvet Sauvignon Blanc", price: 7.00, variants: [{ label: "Glass", price: 7.00 }, { label: "Bottle", price: 30 }], desc: "White" },
      { name: "Josh Chardonnay", price: 8.95, variants: [{ label: "Glass", price: 8.95 }, { label: "Bottle", price: 40 }], desc: "White" },
      { name: "Rodney Strong Chardonnay", price: 8.95, variants: [{ label: "Glass", price: 8.95 }, { label: "Bottle", price: 40 }], desc: "White" },
      { name: "Sutter Home Chardonnay", price: 6.00, variants: [{ label: "Glass", price: 6.00 }, { label: "Bottle", price: 30 }], desc: "White" },
      { name: "Sparkling Wine", price: 30, variants: [{ label: "Bottle", price: 30 }], desc: "Sparkling" }
    ]}
  ],

  /* Party trays: Thanksgiving 2026 take-out flyer [FB Nov 23, 2026]. Shown on the catering block as examples. */
  platters: [
    ["Chicken Caesar Salad Tray", 42], ["Shrimp Caesar Salad Tray", 44], ["Chicken Kelaguen Tray", 44], ["Shrimp Kelaguen Tray", 54],
    ["Fish & Chips Tray", 42], ["Fisherman's Spaghetti Tray", 54], ["Crabmeat Pasta Tray", 54], ["Salt & Pepper Shrimp Tray", 49],
    ["Chicken Lemongrass Tray", 39], ["Chopsteak Tray", 54], ["Beef Broccoli Tray", 44], ["Spaghetti Bolognese Tray", 43],
    ["Mashed Potato Tray", 34], ["Red Rice Tray", 25], ["Fried Rice Tray", 20]
  ],

  /* Gallery: official photos only. credit says where each came from. */
  gallery: [
    { src: "assets/img/venue-aframe-sail.jpg", alt: "Surf Club's A-frame beach house and its branded catamaran sail under palm trees", caption: "The beach house", credit: "Surfrider Resort Hotel", w: 1600, h: 934 },
    { src: "assets/img/food-surf-and-smoke.jpg", alt: "Surf & Smoke platter with lobster tail, shrimp skewers, Chamorro sausage, baked potato and coleslaw", caption: "Surf & Smoke combo (seasonal)", credit: "Surf Club Facebook", w: 1200, h: 1010 },
    { src: "assets/img/venue-dining-room.jpg", alt: "Surf Club dining room with palm-leaf ceiling fans and folding glass doors open to the beach", caption: "The dining room, doors open to the sand", credit: "Surf Club Facebook", w: 1280, h: 405, wide: true },
    { src: "assets/img/food-fresh-lumpia.jpg", alt: "Fresh lumpia rolls with peanut dipping sauce", caption: "Fresh Lumpia", credit: "Surf Club Facebook", w: 1000, h: 1000 },
    { src: "assets/img/venue-aerial.jpg", alt: "Aerial view of Surf Club on the white-sand beach in Chalan Kanoa", caption: "From above, Chalan Kanoa beach", credit: "Surfrider Resort Hotel", w: 800, h: 494 },
    { src: "assets/img/venue-building-patio.jpg", alt: "Surf Club's patio with blue umbrellas in front of the glass-walled beach house", caption: "The patio", credit: "Surf Club Facebook", w: 946, h: 488 },
    { src: "assets/img/food-sampler.jpg", alt: "Sampler plate with wings, calamari rings, corn chips and spinach artichoke dip", caption: "Wings, calamari & spinach artichoke dip", credit: "Surf Club Facebook", w: 1200, h: 849 },
    { src: "assets/img/venue-beach-sign.jpg", alt: "Surf Club's wooden beach sign among palm trees", caption: "Follow the sign to the sand", credit: "Surfrider Resort Hotel", w: 1400, h: 817 },
    { src: "assets/img/venue-table-flowers.jpg", alt: "Table set with tropical flowers facing the ocean", caption: "A table by the water", credit: "Surfrider Resort Hotel", w: 1000, h: 834 },
    { src: "assets/img/food-escabeche.jpg", alt: "Escabeche with fish, kangkong and rice", caption: "Escabeche", credit: "Surf Club Instagram", w: 560, h: 390 },
    { src: "assets/img/venue-beach-lounge.jpg", alt: "Beach lounge area with Adirondack chair and tent near the A-frame", caption: "The beach lounge", credit: "Surfrider Resort Hotel", w: 1400, h: 681 },
    { src: "assets/img/venue-sail-beach.jpg", alt: "Surf Club catamaran with its logo on the sail, pulled up on the beach", caption: "Surf Club colors on the sand", credit: "Surfrider Resort Hotel", w: 1000, h: 834 }
  ]
};
