export type Game = {
  id: number;
  name: string;
  slug: string;
  liveUrl: string;
  thumbnail: string;
  categories: string[];
  tags: string[];
};

export const CATEGORIES = [
  'All',
  'Racing',
  'Action',
  'Runner',
  'Puzzle',
  'Sports',
  'Space',
  'Adventure',
  'Cartoon',
  'Arcade',
] as const;

export type Category = (typeof CATEGORIES)[number];

export const GAMES: Game[] = [
  {
    "id": 1,
    "name": "5fruit",
    "slug": "5fruit",
    "liveUrl": "https://htmlgames.play365game.com/5fruit/",
    "thumbnail": "/thumbnails/1.jpeg",
    "categories": [
      "Arcade"
    ],
    "tags": [
      "arcade"
    ]
  },
  {
    "id": 2,
    "name": "Aircraft",
    "slug": "aircraft",
    "liveUrl": "https://htmlgames.play365game.com/Aircraft/",
    "thumbnail": "/thumbnails/2.jpeg",
    "categories": [
      "Space"
    ],
    "tags": [
      "space"
    ]
  },
  {
    "id": 3,
    "name": "Airhockey",
    "slug": "airhockey",
    "liveUrl": "https://htmlgames.play365game.com/airhockey/",
    "thumbnail": "/thumbnails/3.jpeg",
    "categories": [
      "Sports"
    ],
    "tags": [
      "sports"
    ]
  },
  {
    "id": 4,
    "name": "Airportrush",
    "slug": "airportrush",
    "liveUrl": "https://htmlgames.play365game.com/airportrush/",
    "thumbnail": "/thumbnails/4.jpeg",
    "categories": [
      "Runner"
    ],
    "tags": [
      "runner"
    ]
  },
  {
    "id": 5,
    "name": "Avenger",
    "slug": "avenger",
    "liveUrl": "https://htmlgames.play365game.com/avenger/",
    "thumbnail": "/thumbnails/5.jpeg",
    "categories": [
      "Action"
    ],
    "tags": [
      "action"
    ]
  },
  {
    "id": 6,
    "name": "Avengerhydrarush",
    "slug": "avengerhydrarush",
    "liveUrl": "https://htmlgames.play365game.com/avengerhydrarush/",
    "thumbnail": "/thumbnails/6.jpeg",
    "categories": [
      "Action",
      "Runner"
    ],
    "tags": [
      "action",
      "runner"
    ]
  },
  {
    "id": 7,
    "name": "Babel",
    "slug": "babel",
    "liveUrl": "https://htmlgames.play365game.com/babel/",
    "thumbnail": "/thumbnails/7.jpeg",
    "categories": [
      "Puzzle"
    ],
    "tags": [
      "puzzle"
    ]
  },
  {
    "id": 8,
    "name": "Babelic",
    "slug": "babelic",
    "liveUrl": "https://htmlgames.play365game.com/Babelic/",
    "thumbnail": "/thumbnails/8.jpeg",
    "categories": [
      "Puzzle"
    ],
    "tags": [
      "puzzle"
    ]
  },
  {
    "id": 9,
    "name": "Ball Jump",
    "slug": "ball-jump",
    "liveUrl": "https://htmlgames.play365game.com/Ball-Jump/",
    "thumbnail": "/thumbnails/9.jpeg",
    "categories": [
      "Runner",
      "Sports"
    ],
    "tags": [
      "runner",
      "sports"
    ]
  },
  {
    "id": 10,
    "name": "Ball Rush",
    "slug": "ball-rush",
    "liveUrl": "https://htmlgames.play365game.com/Ball-Rush/",
    "thumbnail": "/thumbnails/10.jpeg",
    "categories": [
      "Runner",
      "Sports"
    ],
    "tags": [
      "runner",
      "sports"
    ]
  },
  {
    "id": 11,
    "name": "Balloonparadise",
    "slug": "balloonparadise",
    "liveUrl": "https://htmlgames.play365game.com/balloonparadise/",
    "thumbnail": "/thumbnails/11.jpeg",
    "categories": [
      "Arcade"
    ],
    "tags": [
      "arcade"
    ]
  },
  {
    "id": 12,
    "name": "Ballup",
    "slug": "ballup",
    "liveUrl": "https://htmlgames.play365game.com/ballup/",
    "thumbnail": "/thumbnails/12.jpeg",
    "categories": [
      "Arcade"
    ],
    "tags": [
      "arcade"
    ]
  },
  {
    "id": 13,
    "name": "Barbie Sparkle",
    "slug": "barbie-sparkle",
    "liveUrl": "https://htmlgames.play365game.com/Barbie%20Sparkle/",
    "thumbnail": "/thumbnails/13.jpeg",
    "categories": [
      "Cartoon"
    ],
    "tags": [
      "cartoon"
    ]
  },
  {
    "id": 14,
    "name": "Barbie Cooking",
    "slug": "barbie-cooking",
    "liveUrl": "https://htmlgames.play365game.com/barbie-cooking/",
    "thumbnail": "/thumbnails/14.jpeg",
    "categories": [
      "Cartoon"
    ],
    "tags": [
      "cartoon"
    ]
  },
  {
    "id": 15,
    "name": "BarbieMakeUp",
    "slug": "barbiemakeup",
    "liveUrl": "https://htmlgames.play365game.com/BarbieMakeUp/",
    "thumbnail": "/thumbnails/15.jpeg",
    "categories": [
      "Cartoon"
    ],
    "tags": [
      "cartoon"
    ]
  },
  {
    "id": 16,
    "name": "Bearchase",
    "slug": "bearchase",
    "liveUrl": "https://htmlgames.play365game.com/bearchase/",
    "thumbnail": "/thumbnails/16.jpeg",
    "categories": [
      "Arcade"
    ],
    "tags": [
      "arcade"
    ]
  },
  {
    "id": 17,
    "name": "Beerpushing",
    "slug": "beerpushing",
    "liveUrl": "https://htmlgames.play365game.com/beerpushing/",
    "thumbnail": "/thumbnails/17.jpeg",
    "categories": [
      "Arcade"
    ],
    "tags": [
      "arcade"
    ]
  },
  {
    "id": 18,
    "name": "Bikespeed",
    "slug": "bikespeed",
    "liveUrl": "https://htmlgames.play365game.com/bikespeed/",
    "thumbnail": "/thumbnails/18.jpeg",
    "categories": [
      "Racing"
    ],
    "tags": [
      "racing"
    ]
  },
  {
    "id": 19,
    "name": "Bingo",
    "slug": "bingo",
    "liveUrl": "https://htmlgames.play365game.com/bingo/",
    "thumbnail": "/thumbnails/19.jpeg",
    "categories": [
      "Puzzle"
    ],
    "tags": [
      "puzzle"
    ]
  },
  {
    "id": 20,
    "name": "Birds Jump",
    "slug": "birds-jump",
    "liveUrl": "https://htmlgames.play365game.com/Birds-Jump/",
    "thumbnail": "/thumbnails/20.jpeg",
    "categories": [
      "Runner"
    ],
    "tags": [
      "runner"
    ]
  },
  {
    "id": 21,
    "name": "Blockit",
    "slug": "blockit",
    "liveUrl": "https://htmlgames.play365game.com/blockit/",
    "thumbnail": "/thumbnails/21.jpeg",
    "categories": [
      "Puzzle"
    ],
    "tags": [
      "puzzle"
    ]
  },
  {
    "id": 22,
    "name": "Bluestory",
    "slug": "bluestory",
    "liveUrl": "https://htmlgames.play365game.com/bluestory/",
    "thumbnail": "/thumbnails/22.jpeg",
    "categories": [
      "Arcade"
    ],
    "tags": [
      "arcade"
    ]
  },
  {
    "id": 23,
    "name": "Boom Car",
    "slug": "boom-car",
    "liveUrl": "https://htmlgames.play365game.com/Boom-Car/",
    "thumbnail": "/thumbnails/23.jpeg",
    "categories": [
      "Racing"
    ],
    "tags": [
      "racing"
    ]
  },
  {
    "id": 24,
    "name": "Bottle Shoot",
    "slug": "bottle-shoot",
    "liveUrl": "https://htmlgames.play365game.com/bottle-shoot/",
    "thumbnail": "/thumbnails/24.jpeg",
    "categories": [
      "Action"
    ],
    "tags": [
      "action"
    ]
  },
  {
    "id": 25,
    "name": "Bottle Shoot Copy",
    "slug": "bottle-shoot-copy",
    "liveUrl": "https://htmlgames.play365game.com/bottle-shoot%20copy/",
    "thumbnail": "/thumbnails/25.jpeg",
    "categories": [
      "Action"
    ],
    "tags": [
      "action"
    ]
  },
  {
    "id": 26,
    "name": "Bubbles",
    "slug": "bubbles",
    "liveUrl": "https://htmlgames.play365game.com/Bubbles/",
    "thumbnail": "/thumbnails/26.jpeg",
    "categories": [
      "Arcade"
    ],
    "tags": [
      "arcade"
    ]
  },
  {
    "id": 27,
    "name": "Bugs Bunny - Carrot Chase",
    "slug": "bugs-bunny-carrot-chase",
    "liveUrl": "https://htmlgames.play365game.com/Bugs%20Bunny%20-%20Carrot%20Chase/",
    "thumbnail": "/thumbnails/27.jpeg",
    "categories": [
      "Racing",
      "Cartoon"
    ],
    "tags": [
      "racing",
      "cartoon"
    ]
  },
  {
    "id": 28,
    "name": "Bugs Bunny - Dare Diver",
    "slug": "bugs-bunny-dare-diver",
    "liveUrl": "https://htmlgames.play365game.com/Bugs%20Bunny%20-%20Dare%20Diver/",
    "thumbnail": "/thumbnails/28.jpeg",
    "categories": [
      "Cartoon"
    ],
    "tags": [
      "cartoon"
    ]
  },
  {
    "id": 29,
    "name": "Bunnicula - Crop Control",
    "slug": "bunnicula-crop-control",
    "liveUrl": "https://htmlgames.play365game.com/Bunnicula%20-%20Crop%20Control/",
    "thumbnail": "/thumbnails/29.jpeg",
    "categories": [
      "Cartoon"
    ],
    "tags": [
      "cartoon"
    ]
  },
  {
    "id": 30,
    "name": "Bunnicula - Juicy Bites",
    "slug": "bunnicula-juicy-bites",
    "liveUrl": "https://htmlgames.play365game.com/Bunnicula%20-%20Juicy%20Bites/",
    "thumbnail": "/thumbnails/30.jpeg",
    "categories": [
      "Cartoon"
    ],
    "tags": [
      "cartoon"
    ]
  },
  {
    "id": 31,
    "name": "Bunnicula - Kaotic Kitchen",
    "slug": "bunnicula-kaotic-kitchen",
    "liveUrl": "https://htmlgames.play365game.com/Bunnicula%20-%20Kaotic%20Kitchen/",
    "thumbnail": "/thumbnails/31.jpeg",
    "categories": [
      "Cartoon"
    ],
    "tags": [
      "cartoon"
    ]
  },
  {
    "id": 32,
    "name": "Bunnicula - Monster Match",
    "slug": "bunnicula-monster-match",
    "liveUrl": "https://htmlgames.play365game.com/Bunnicula%20-%20Monster%20Match/",
    "thumbnail": "/thumbnails/32.jpeg",
    "categories": [
      "Puzzle",
      "Cartoon"
    ],
    "tags": [
      "puzzle",
      "cartoon"
    ]
  },
  {
    "id": 33,
    "name": "Bunnicula - Rescuing Harold",
    "slug": "bunnicula-rescuing-harold",
    "liveUrl": "https://htmlgames.play365game.com/Bunnicula%20-%20Rescuing%20Harold/",
    "thumbnail": "/thumbnails/33.jpeg",
    "categories": [
      "Cartoon"
    ],
    "tags": [
      "cartoon"
    ]
  },
  {
    "id": 34,
    "name": "Bunnicula And The Cursed Diamond",
    "slug": "bunnicula-and-the-cursed-diamond",
    "liveUrl": "https://htmlgames.play365game.com/Bunnicula%20And%20The%20Cursed%20Diamond/",
    "thumbnail": "/thumbnails/34.jpeg",
    "categories": [
      "Cartoon"
    ],
    "tags": [
      "cartoon"
    ]
  },
  {
    "id": 35,
    "name": "Burgermaker",
    "slug": "burgermaker",
    "liveUrl": "https://htmlgames.play365game.com/burgermaker/",
    "thumbnail": "/thumbnails/35.jpeg",
    "categories": [
      "Arcade"
    ],
    "tags": [
      "arcade"
    ]
  },
  {
    "id": 36,
    "name": "C&B - Crash & Bernball",
    "slug": "c-b-crash-bernball",
    "liveUrl": "https://htmlgames.play365game.com/C&B%20-%20Crash%20&%20Bernball/",
    "thumbnail": "/thumbnails/36.jpeg",
    "categories": [
      "Arcade"
    ],
    "tags": [
      "arcade"
    ]
  },
  {
    "id": 37,
    "name": "Candyfusion",
    "slug": "candyfusion",
    "liveUrl": "https://htmlgames.play365game.com/candyfusion/",
    "thumbnail": "/thumbnails/37.jpeg",
    "categories": [
      "Puzzle"
    ],
    "tags": [
      "puzzle"
    ]
  },
  {
    "id": 38,
    "name": "Candyrush",
    "slug": "candyrush",
    "liveUrl": "https://htmlgames.play365game.com/candyrush/",
    "thumbnail": "/thumbnails/38.jpeg",
    "categories": [
      "Runner",
      "Puzzle"
    ],
    "tags": [
      "runner",
      "puzzle"
    ]
  },
  {
    "id": 39,
    "name": "Candysuperlines",
    "slug": "candysuperlines",
    "liveUrl": "https://htmlgames.play365game.com/candysuperlines/",
    "thumbnail": "/thumbnails/39.jpeg",
    "categories": [
      "Puzzle"
    ],
    "tags": [
      "puzzle"
    ]
  },
  {
    "id": 40,
    "name": "Car Race",
    "slug": "car-race",
    "liveUrl": "https://htmlgames.play365game.com/Car-Race/",
    "thumbnail": "/thumbnails/40.jpeg",
    "categories": [
      "Racing"
    ],
    "tags": [
      "racing"
    ]
  },
  {
    "id": 41,
    "name": "Cars",
    "slug": "cars",
    "liveUrl": "https://htmlgames.play365game.com/cars/",
    "thumbnail": "/thumbnails/41.jpeg",
    "categories": [
      "Racing"
    ],
    "tags": [
      "racing"
    ]
  },
  {
    "id": 42,
    "name": "Cat Action",
    "slug": "cat-action",
    "liveUrl": "https://htmlgames.play365game.com/Cat-action/",
    "thumbnail": "/thumbnails/42.jpeg",
    "categories": [
      "Arcade"
    ],
    "tags": [
      "arcade"
    ]
  },
  {
    "id": 43,
    "name": "Cat Candy",
    "slug": "cat-candy",
    "liveUrl": "https://htmlgames.play365game.com/cat-candy/",
    "thumbnail": "/thumbnails/43.jpeg",
    "categories": [
      "Puzzle"
    ],
    "tags": [
      "puzzle"
    ]
  },
  {
    "id": 44,
    "name": "Cat Flap",
    "slug": "cat-flap",
    "liveUrl": "https://htmlgames.play365game.com/Cat-flap/",
    "thumbnail": "/thumbnails/44.jpeg",
    "categories": [
      "Runner"
    ],
    "tags": [
      "runner"
    ]
  },
  {
    "id": 45,
    "name": "Catchthemonster",
    "slug": "catchthemonster",
    "liveUrl": "https://htmlgames.play365game.com/catchthemonster/",
    "thumbnail": "/thumbnails/45.jpeg",
    "categories": [
      "Arcade"
    ],
    "tags": [
      "arcade"
    ]
  },
  {
    "id": 46,
    "name": "Chimney Port",
    "slug": "chimney-port",
    "liveUrl": "https://htmlgames.play365game.com/Chimney-Port/",
    "thumbnail": "/thumbnails/46.jpeg",
    "categories": [
      "Adventure"
    ],
    "tags": [
      "adventure"
    ]
  },
  {
    "id": 47,
    "name": "Chippolino",
    "slug": "chippolino",
    "liveUrl": "https://htmlgames.play365game.com/chippolino/",
    "thumbnail": "/thumbnails/47.jpeg",
    "categories": [
      "Arcade"
    ],
    "tags": [
      "arcade"
    ]
  },
  {
    "id": 48,
    "name": "Circletraffic",
    "slug": "circletraffic",
    "liveUrl": "https://htmlgames.play365game.com/circletraffic/",
    "thumbnail": "/thumbnails/48.jpeg",
    "categories": [
      "Racing"
    ],
    "tags": [
      "racing"
    ]
  },
  {
    "id": 49,
    "name": "Clansamurai",
    "slug": "clansamurai",
    "liveUrl": "https://htmlgames.play365game.com/clansamurai/",
    "thumbnail": "/thumbnails/49.jpeg",
    "categories": [
      "Action"
    ],
    "tags": [
      "action"
    ]
  },
  {
    "id": 50,
    "name": "Coil Chaining",
    "slug": "coil-chaining",
    "liveUrl": "https://htmlgames.play365game.com/coil-chaining/",
    "thumbnail": "/thumbnails/50.jpeg",
    "categories": [
      "Puzzle"
    ],
    "tags": [
      "puzzle"
    ]
  },
  {
    "id": 51,
    "name": "Colorvalley",
    "slug": "colorvalley",
    "liveUrl": "https://htmlgames.play365game.com/colorvalley/",
    "thumbnail": "/thumbnails/51.jpeg",
    "categories": [
      "Puzzle"
    ],
    "tags": [
      "puzzle"
    ]
  },
  {
    "id": 52,
    "name": "Copter",
    "slug": "copter",
    "liveUrl": "https://htmlgames.play365game.com/Copter/",
    "thumbnail": "/thumbnails/52.jpeg",
    "categories": [
      "Space"
    ],
    "tags": [
      "space"
    ]
  },
  {
    "id": 53,
    "name": "Crazycar",
    "slug": "crazycar",
    "liveUrl": "https://htmlgames.play365game.com/crazycar/",
    "thumbnail": "/thumbnails/53.jpeg",
    "categories": [
      "Racing"
    ],
    "tags": [
      "racing"
    ]
  },
  {
    "id": 54,
    "name": "Crazyrunner",
    "slug": "crazyrunner",
    "liveUrl": "https://htmlgames.play365game.com/crazyrunner/",
    "thumbnail": "/thumbnails/54.jpeg",
    "categories": [
      "Runner"
    ],
    "tags": [
      "runner"
    ]
  },
  {
    "id": 55,
    "name": "Dark Country",
    "slug": "dark-country",
    "liveUrl": "https://htmlgames.play365game.com/Dark-Country/",
    "thumbnail": "/thumbnails/55.jpeg",
    "categories": [
      "Adventure"
    ],
    "tags": [
      "adventure"
    ]
  },
  {
    "id": 56,
    "name": "Dennis & Gnasher Unleashed Clone Ranger",
    "slug": "dennis-gnasher-unleashed-clone-ranger",
    "liveUrl": "https://htmlgames.play365game.com/Dennis%20&%20Gnasher%20Unleashed%20Clone%20Ranger/",
    "thumbnail": "/thumbnails/56.jpeg",
    "categories": [
      "Cartoon"
    ],
    "tags": [
      "cartoon"
    ]
  },
  {
    "id": 57,
    "name": "Descendants 2 - Mal Vs Uma",
    "slug": "descendants-2-mal-vs-uma",
    "liveUrl": "https://htmlgames.play365game.com/Descendants%202%20-%20Mal%20Vs%20Uma/",
    "thumbnail": "/thumbnails/57.jpeg",
    "categories": [
      "Cartoon"
    ],
    "tags": [
      "cartoon"
    ]
  },
  {
    "id": 58,
    "name": "Dinobubbles",
    "slug": "dinobubbles",
    "liveUrl": "https://htmlgames.play365game.com/dinobubbles/",
    "thumbnail": "/thumbnails/58.jpeg",
    "categories": [
      "Arcade"
    ],
    "tags": [
      "arcade"
    ]
  },
  {
    "id": 59,
    "name": "DisneyNOW - Cart Blaster",
    "slug": "disneynow-cart-blaster",
    "liveUrl": "https://htmlgames.play365game.com/DisneyNOW%20-%20Cart%20Blaster/",
    "thumbnail": "/thumbnails/59.jpeg",
    "categories": [
      "Racing"
    ],
    "tags": [
      "racing"
    ]
  },
  {
    "id": 60,
    "name": "Dontmiss",
    "slug": "dontmiss",
    "liveUrl": "https://htmlgames.play365game.com/dontmiss/",
    "thumbnail": "/thumbnails/60.jpeg",
    "categories": [
      "Arcade"
    ],
    "tags": [
      "arcade"
    ]
  },
  {
    "id": 61,
    "name": "Dora",
    "slug": "dora",
    "liveUrl": "https://htmlgames.play365game.com/dora/",
    "thumbnail": "/thumbnails/61.jpeg",
    "categories": [
      "Adventure"
    ],
    "tags": [
      "adventure"
    ]
  },
  {
    "id": 62,
    "name": "Dora and Friends - Legend of the Lost Horses",
    "slug": "dora-and-friends-legend-of-the-lost-horses",
    "liveUrl": "https://htmlgames.play365game.com/Dora%20and%20Friends%20-%20Legend%20of%20the%20Lost%20Horses/",
    "thumbnail": "/thumbnails/62.jpeg",
    "categories": [
      "Adventure"
    ],
    "tags": [
      "adventure"
    ]
  },
  {
    "id": 63,
    "name": "Duckshooter",
    "slug": "duckshooter",
    "liveUrl": "https://htmlgames.play365game.com/duckshooter/",
    "thumbnail": "/thumbnails/63.jpeg",
    "categories": [
      "Action"
    ],
    "tags": [
      "action"
    ]
  },
  {
    "id": 64,
    "name": "Duetto",
    "slug": "duetto",
    "liveUrl": "https://htmlgames.play365game.com/Duetto/",
    "thumbnail": "/thumbnails/64.jpeg",
    "categories": [
      "Arcade"
    ],
    "tags": [
      "arcade"
    ]
  },
  {
    "id": 65,
    "name": "Egggo",
    "slug": "egggo",
    "liveUrl": "https://htmlgames.play365game.com/egggo/",
    "thumbnail": "/thumbnails/65.jpeg",
    "categories": [
      "Arcade"
    ],
    "tags": [
      "arcade"
    ]
  },
  {
    "id": 66,
    "name": "Elena Of Avalor - Adventures In Avalor",
    "slug": "elena-of-avalor-adventures-in-avalor",
    "liveUrl": "https://htmlgames.play365game.com/Elena%20Of%20Avalor%20-%20Adventures%20In%20Avalor/",
    "thumbnail": "/thumbnails/66.jpeg",
    "categories": [
      "Adventure"
    ],
    "tags": [
      "adventure"
    ]
  },
  {
    "id": 67,
    "name": "Experiment",
    "slug": "experiment",
    "liveUrl": "https://htmlgames.play365game.com/Experiment/",
    "thumbnail": "/thumbnails/67.jpeg",
    "categories": [
      "Arcade"
    ],
    "tags": [
      "arcade"
    ]
  },
  {
    "id": 68,
    "name": "Firetruck",
    "slug": "firetruck",
    "liveUrl": "https://htmlgames.play365game.com/firetruck/",
    "thumbnail": "/thumbnails/68.jpeg",
    "categories": [
      "Arcade"
    ],
    "tags": [
      "arcade"
    ]
  },
  {
    "id": 69,
    "name": "Fishingfrenzy",
    "slug": "fishingfrenzy",
    "liveUrl": "https://htmlgames.play365game.com/fishingfrenzy/",
    "thumbnail": "/thumbnails/69.jpeg",
    "categories": [
      "Arcade"
    ],
    "tags": [
      "arcade"
    ]
  },
  {
    "id": 70,
    "name": "Flipthegun",
    "slug": "flipthegun",
    "liveUrl": "https://htmlgames.play365game.com/flipthegun/",
    "thumbnail": "/thumbnails/70.jpeg",
    "categories": [
      "Action"
    ],
    "tags": [
      "action"
    ]
  },
  {
    "id": 71,
    "name": "Flyingbird",
    "slug": "flyingbird",
    "liveUrl": "https://htmlgames.play365game.com/flyingbird/",
    "thumbnail": "/thumbnails/71.jpeg",
    "categories": [
      "Arcade"
    ],
    "tags": [
      "arcade"
    ]
  },
  {
    "id": 72,
    "name": "Foodfight",
    "slug": "foodfight",
    "liveUrl": "https://htmlgames.play365game.com/foodfight/",
    "thumbnail": "/thumbnails/72.jpeg",
    "categories": [
      "Action",
      "Cartoon"
    ],
    "tags": [
      "action",
      "cartoon"
    ]
  },
  {
    "id": 73,
    "name": "Forestgame",
    "slug": "forestgame",
    "liveUrl": "https://htmlgames.play365game.com/forestgame/",
    "thumbnail": "/thumbnails/73.jpeg",
    "categories": [
      "Adventure"
    ],
    "tags": [
      "adventure"
    ]
  },
  {
    "id": 74,
    "name": "Freakymath",
    "slug": "freakymath",
    "liveUrl": "https://htmlgames.play365game.com/freakymath/",
    "thumbnail": "/thumbnails/74.jpeg",
    "categories": [
      "Puzzle"
    ],
    "tags": [
      "puzzle"
    ]
  },
  {
    "id": 75,
    "name": "Frozen Rush",
    "slug": "frozen-rush",
    "liveUrl": "https://htmlgames.play365game.com/Frozen%20Rush/",
    "thumbnail": "/thumbnails/75.jpeg",
    "categories": [
      "Runner",
      "Cartoon"
    ],
    "tags": [
      "runner",
      "cartoon"
    ]
  },
  {
    "id": 76,
    "name": "Ghost Country",
    "slug": "ghost-country",
    "liveUrl": "https://htmlgames.play365game.com/Ghost-Country/",
    "thumbnail": "/thumbnails/76.jpeg",
    "categories": [
      "Adventure"
    ],
    "tags": [
      "adventure"
    ]
  },
  {
    "id": 77,
    "name": "Ghost Dropper",
    "slug": "ghost-dropper",
    "liveUrl": "https://htmlgames.play365game.com/Ghost-Dropper/",
    "thumbnail": "/thumbnails/77.jpeg",
    "categories": [
      "Arcade"
    ],
    "tags": [
      "arcade"
    ]
  },
  {
    "id": 78,
    "name": "Goldie & Bear - Fairy Tale Forest Adventures",
    "slug": "goldie-bear-fairy-tale-forest-adventures",
    "liveUrl": "https://htmlgames.play365game.com/Goldie%20&%20Bear%20-%20Fairy%20Tale%20Forest%20Adventures/",
    "thumbnail": "/thumbnails/78.jpeg",
    "categories": [
      "Adventure"
    ],
    "tags": [
      "adventure"
    ]
  },
  {
    "id": 79,
    "name": "Goofrunner",
    "slug": "goofrunner",
    "liveUrl": "https://htmlgames.play365game.com/goofrunner/",
    "thumbnail": "/thumbnails/79.jpeg",
    "categories": [
      "Runner"
    ],
    "tags": [
      "runner"
    ]
  },
  {
    "id": 80,
    "name": "Greatairbattles",
    "slug": "greatairbattles",
    "liveUrl": "https://htmlgames.play365game.com/greatairbattles/",
    "thumbnail": "/thumbnails/80.jpeg",
    "categories": [
      "Action"
    ],
    "tags": [
      "action"
    ]
  },
  {
    "id": 81,
    "name": "Guardians - Defenders Of Mathematica",
    "slug": "guardians-defenders-of-mathematica",
    "liveUrl": "https://htmlgames.play365game.com/Guardians%20-%20Defenders%20Of%20Mathematica/",
    "thumbnail": "/thumbnails/81.jpeg",
    "categories": [
      "Action",
      "Puzzle"
    ],
    "tags": [
      "action",
      "puzzle"
    ]
  },
  {
    "id": 82,
    "name": "Hanuman",
    "slug": "hanuman",
    "liveUrl": "https://htmlgames.play365game.com/Hanuman/",
    "thumbnail": "/thumbnails/82.jpeg",
    "categories": [
      "Adventure"
    ],
    "tags": [
      "adventure"
    ]
  },
  {
    "id": 83,
    "name": "Henry Danger - Whats Your Danger Ous Power",
    "slug": "henry-danger-whats-your-danger-ous-power",
    "liveUrl": "https://htmlgames.play365game.com/Henry%20Danger%20-%20Whats%20Your%20Danger%20Ous%20Power/",
    "thumbnail": "/thumbnails/83.jpeg",
    "categories": [
      "Cartoon"
    ],
    "tags": [
      "cartoon"
    ]
  },
  {
    "id": 84,
    "name": "Henry Danger - Whos Your Enemy",
    "slug": "henry-danger-whos-your-enemy",
    "liveUrl": "https://htmlgames.play365game.com/Henry%20Danger%20-%20Whos%20Your%20Enemy/",
    "thumbnail": "/thumbnails/84.jpeg",
    "categories": [
      "Cartoon"
    ],
    "tags": [
      "cartoon"
    ]
  },
  {
    "id": 85,
    "name": "Heroinsuperactionadventure",
    "slug": "heroinsuperactionadventure",
    "liveUrl": "https://htmlgames.play365game.com/heroinsuperactionadventure/",
    "thumbnail": "/thumbnails/85.jpeg",
    "categories": [
      "Adventure"
    ],
    "tags": [
      "adventure"
    ]
  },
  {
    "id": 86,
    "name": "Hiddenmistry",
    "slug": "hiddenmistry",
    "liveUrl": "https://htmlgames.play365game.com/hiddenmistry/",
    "thumbnail": "/thumbnails/86.jpeg",
    "categories": [
      "Puzzle"
    ],
    "tags": [
      "puzzle"
    ]
  },
  {
    "id": 87,
    "name": "Hurdles",
    "slug": "hurdles",
    "liveUrl": "https://htmlgames.play365game.com/hurdles/",
    "thumbnail": "/thumbnails/87.jpeg",
    "categories": [
      "Sports"
    ],
    "tags": [
      "sports"
    ]
  },
  {
    "id": 88,
    "name": "Indiaraandtheskullgold",
    "slug": "indiaraandtheskullgold",
    "liveUrl": "https://htmlgames.play365game.com/indiaraandtheskullgold/",
    "thumbnail": "/thumbnails/88.jpeg",
    "categories": [
      "Adventure"
    ],
    "tags": [
      "adventure"
    ]
  },
  {
    "id": 89,
    "name": "Isleofthe",
    "slug": "isleofthe",
    "liveUrl": "https://htmlgames.play365game.com/isleofthe/",
    "thumbnail": "/thumbnails/89.jpeg",
    "categories": [
      "Arcade"
    ],
    "tags": [
      "arcade"
    ]
  },
  {
    "id": 90,
    "name": "Jackadventures",
    "slug": "jackadventures",
    "liveUrl": "https://htmlgames.play365game.com/jackadventures/",
    "thumbnail": "/thumbnails/90.jpeg",
    "categories": [
      "Adventure"
    ],
    "tags": [
      "adventure"
    ]
  },
  {
    "id": 91,
    "name": "Kill Rabbit",
    "slug": "kill-rabbit",
    "liveUrl": "https://htmlgames.play365game.com/Kill-Rabbit/",
    "thumbnail": "/thumbnails/91.jpeg",
    "categories": [
      "Action"
    ],
    "tags": [
      "action"
    ]
  },
  {
    "id": 92,
    "name": "Kim Possible - Mission Improbable",
    "slug": "kim-possible-mission-improbable",
    "liveUrl": "https://htmlgames.play365game.com/Kim%20Possible%20-%20Mission%20Improbable/",
    "thumbnail": "/thumbnails/92.jpeg",
    "categories": [
      "Cartoon"
    ],
    "tags": [
      "cartoon"
    ]
  },
  {
    "id": 93,
    "name": "Kung Fu Panda - PawSome Panda",
    "slug": "kung-fu-panda-pawsome-panda",
    "liveUrl": "https://htmlgames.play365game.com/Kung%20Fu%20Panda%20-%20PawSome%20Panda/",
    "thumbnail": "/thumbnails/93.jpeg",
    "categories": [
      "Cartoon"
    ],
    "tags": [
      "cartoon"
    ]
  },
  {
    "id": 94,
    "name": "LEGO Star Wars Battle Run",
    "slug": "lego-star-wars-battle-run",
    "liveUrl": "https://htmlgames.play365game.com/LEGO%20Star%20Wars%20Battle%20Run/",
    "thumbnail": "/thumbnails/94.jpeg",
    "categories": [
      "Action",
      "Runner"
    ],
    "tags": [
      "action",
      "runner"
    ]
  },
  {
    "id": 95,
    "name": "Looney Tunes - Acme Rocket Dash",
    "slug": "looney-tunes-acme-rocket-dash",
    "liveUrl": "https://htmlgames.play365game.com/Looney%20Tunes%20-%20Acme%20Rocket%20Dash/",
    "thumbnail": "/thumbnails/95.jpeg",
    "categories": [
      "Runner",
      "Space"
    ],
    "tags": [
      "runner",
      "space"
    ]
  },
  {
    "id": 96,
    "name": "Looney Tunes - Recess",
    "slug": "looney-tunes-recess",
    "liveUrl": "https://htmlgames.play365game.com/Looney%20Tunes%20-%20Recess/",
    "thumbnail": "/thumbnails/96.jpeg",
    "categories": [
      "Cartoon"
    ],
    "tags": [
      "cartoon"
    ]
  },
  {
    "id": 97,
    "name": "Looney Tunes - Snap",
    "slug": "looney-tunes-snap",
    "liveUrl": "https://htmlgames.play365game.com/Looney%20Tunes%20-%20Snap/",
    "thumbnail": "/thumbnails/97.jpeg",
    "categories": [
      "Puzzle",
      "Cartoon"
    ],
    "tags": [
      "puzzle",
      "cartoon"
    ]
  },
  {
    "id": 98,
    "name": "Looney Tunes - Tweety Takes Off",
    "slug": "looney-tunes-tweety-takes-off",
    "liveUrl": "https://htmlgames.play365game.com/Looney%20Tunes%20-%20Tweety%20Takes%20Off/",
    "thumbnail": "/thumbnails/98.jpeg",
    "categories": [
      "Cartoon"
    ],
    "tags": [
      "cartoon"
    ]
  },
  {
    "id": 99,
    "name": "Malvsuma",
    "slug": "malvsuma",
    "liveUrl": "https://htmlgames.play365game.com/malvsuma/",
    "thumbnail": "/thumbnails/99.jpeg",
    "categories": [
      "Arcade"
    ],
    "tags": [
      "arcade"
    ]
  },
  {
    "id": 100,
    "name": "Match Color",
    "slug": "match-color",
    "liveUrl": "https://htmlgames.play365game.com/Match-color/",
    "thumbnail": "/thumbnails/100.jpeg",
    "categories": [
      "Puzzle"
    ],
    "tags": [
      "puzzle"
    ]
  },
  {
    "id": 101,
    "name": "Mickyminnie",
    "slug": "mickyminnie",
    "liveUrl": "https://htmlgames.play365game.com/mickyminnie/",
    "thumbnail": "/thumbnails/101.jpeg",
    "categories": [
      "Cartoon"
    ],
    "tags": [
      "cartoon"
    ]
  },
  {
    "id": 102,
    "name": "Mind Grands",
    "slug": "mind-grands",
    "liveUrl": "https://htmlgames.play365game.com/mind-grands/",
    "thumbnail": "/thumbnails/102.jpeg",
    "categories": [
      "Puzzle"
    ],
    "tags": [
      "puzzle"
    ]
  },
  {
    "id": 103,
    "name": "Minigolfworld",
    "slug": "minigolfworld",
    "liveUrl": "https://htmlgames.play365game.com/minigolfworld/",
    "thumbnail": "/thumbnails/103.jpeg",
    "categories": [
      "Sports"
    ],
    "tags": [
      "sports"
    ]
  },
  {
    "id": 104,
    "name": "Mr Bean - Backyard Junk",
    "slug": "mr-bean-backyard-junk",
    "liveUrl": "https://htmlgames.play365game.com/Mr%20Bean%20-%20Backyard%20Junk/",
    "thumbnail": "/thumbnails/104.jpeg",
    "categories": [
      "Cartoon"
    ],
    "tags": [
      "cartoon"
    ]
  },
  {
    "id": 105,
    "name": "Mr Bean - Bean Skidding",
    "slug": "mr-bean-bean-skidding",
    "liveUrl": "https://htmlgames.play365game.com/Mr%20Bean%20-%20Bean%20Skidding/",
    "thumbnail": "/thumbnails/105.jpeg",
    "categories": [
      "Racing",
      "Cartoon"
    ],
    "tags": [
      "racing",
      "cartoon"
    ]
  },
  {
    "id": 106,
    "name": "Mr Bean - Goldfish Loopy Loopy",
    "slug": "mr-bean-goldfish-loopy-loopy",
    "liveUrl": "https://htmlgames.play365game.com/Mr%20Bean%20-%20Goldfish%20Loopy%20Loopy/",
    "thumbnail": "/thumbnails/106.jpeg",
    "categories": [
      "Cartoon"
    ],
    "tags": [
      "cartoon"
    ]
  },
  {
    "id": 107,
    "name": "Mr Bean - Matching Pairs",
    "slug": "mr-bean-matching-pairs",
    "liveUrl": "https://htmlgames.play365game.com/Mr%20Bean%20-%20Matching%20Pairs/",
    "thumbnail": "/thumbnails/107.jpeg",
    "categories": [
      "Puzzle",
      "Cartoon"
    ],
    "tags": [
      "puzzle",
      "cartoon"
    ]
  },
  {
    "id": 108,
    "name": "Ninja Jumper",
    "slug": "ninja-jumper",
    "liveUrl": "https://htmlgames.play365game.com/ninja-jumper/",
    "thumbnail": "/thumbnails/108.jpeg",
    "categories": [
      "Action",
      "Runner"
    ],
    "tags": [
      "action",
      "runner"
    ]
  },
  {
    "id": 109,
    "name": "Ninjarun",
    "slug": "ninjarun",
    "liveUrl": "https://htmlgames.play365game.com/ninjarun/",
    "thumbnail": "/thumbnails/109.jpeg",
    "categories": [
      "Action",
      "Runner"
    ],
    "tags": [
      "action",
      "runner"
    ]
  },
  {
    "id": 110,
    "name": "Pancakepileup",
    "slug": "pancakepileup",
    "liveUrl": "https://htmlgames.play365game.com/pancakepileup/",
    "thumbnail": "/thumbnails/110.jpeg",
    "categories": [
      "Arcade"
    ],
    "tags": [
      "arcade"
    ]
  },
  {
    "id": 111,
    "name": "Pin The Ball",
    "slug": "pin-the-ball",
    "liveUrl": "https://htmlgames.play365game.com/pin-the-ball/",
    "thumbnail": "/thumbnails/111.jpeg",
    "categories": [
      "Sports"
    ],
    "tags": [
      "sports"
    ]
  },
  {
    "id": 112,
    "name": "Plane",
    "slug": "plane",
    "liveUrl": "https://htmlgames.play365game.com/Plane/",
    "thumbnail": "/thumbnails/112.jpeg",
    "categories": [
      "Space"
    ],
    "tags": [
      "space"
    ]
  },
  {
    "id": 113,
    "name": "Platformer",
    "slug": "platformer",
    "liveUrl": "https://htmlgames.play365game.com/Platformer/",
    "thumbnail": "/thumbnails/113.jpeg",
    "categories": [
      "Runner"
    ],
    "tags": [
      "runner"
    ]
  },
  {
    "id": 114,
    "name": "Pond",
    "slug": "pond",
    "liveUrl": "https://htmlgames.play365game.com/Pond/",
    "thumbnail": "/thumbnails/114.jpeg",
    "categories": [
      "Adventure"
    ],
    "tags": [
      "adventure"
    ]
  },
  {
    "id": 115,
    "name": "Popsbilliards",
    "slug": "popsbilliards",
    "liveUrl": "https://htmlgames.play365game.com/popsbilliards/",
    "thumbnail": "/thumbnails/115.jpeg",
    "categories": [
      "Sports"
    ],
    "tags": [
      "sports"
    ]
  },
  {
    "id": 116,
    "name": "Princessgoldblade",
    "slug": "princessgoldblade",
    "liveUrl": "https://htmlgames.play365game.com/princessgoldblade/",
    "thumbnail": "/thumbnails/116.jpeg",
    "categories": [
      "Adventure"
    ],
    "tags": [
      "adventure"
    ]
  },
  {
    "id": 117,
    "name": "Racer",
    "slug": "racer",
    "liveUrl": "https://htmlgames.play365game.com/Racer/",
    "thumbnail": "/thumbnails/117.jpeg",
    "categories": [
      "Racing"
    ],
    "tags": [
      "racing"
    ]
  },
  {
    "id": 118,
    "name": "Rafting",
    "slug": "rafting",
    "liveUrl": "https://htmlgames.play365game.com/Rafting/",
    "thumbnail": "/thumbnails/118.jpeg",
    "categories": [
      "Adventure"
    ],
    "tags": [
      "adventure"
    ]
  },
  {
    "id": 119,
    "name": "Railrush",
    "slug": "railrush",
    "liveUrl": "https://htmlgames.play365game.com/railrush/",
    "thumbnail": "/thumbnails/119.jpeg",
    "categories": [
      "Racing",
      "Runner"
    ],
    "tags": [
      "racing",
      "runner"
    ]
  },
  {
    "id": 120,
    "name": "Reasoning",
    "slug": "reasoning",
    "liveUrl": "https://htmlgames.play365game.com/Reasoning/",
    "thumbnail": "/thumbnails/120.jpeg",
    "categories": [
      "Puzzle"
    ],
    "tags": [
      "puzzle"
    ]
  },
  {
    "id": 121,
    "name": "Robberrun",
    "slug": "robberrun",
    "liveUrl": "https://htmlgames.play365game.com/robberrun/",
    "thumbnail": "/thumbnails/121.jpeg",
    "categories": [
      "Runner"
    ],
    "tags": [
      "runner"
    ]
  },
  {
    "id": 122,
    "name": "Save Life",
    "slug": "save-life",
    "liveUrl": "https://htmlgames.play365game.com/save-life/",
    "thumbnail": "/thumbnails/122.jpeg",
    "categories": [
      "Arcade"
    ],
    "tags": [
      "arcade"
    ]
  },
  {
    "id": 123,
    "name": "Scooby-Doo - Snap",
    "slug": "scooby-doo-snap",
    "liveUrl": "https://htmlgames.play365game.com/Scooby-Doo%20-%20Snap/",
    "thumbnail": "/thumbnails/123.jpeg",
    "categories": [
      "Puzzle",
      "Cartoon"
    ],
    "tags": [
      "puzzle",
      "cartoon"
    ]
  },
  {
    "id": 124,
    "name": "Scooby-Doo and Guess Who - Ghost Creator",
    "slug": "scooby-doo-and-guess-who-ghost-creator",
    "liveUrl": "https://htmlgames.play365game.com/Scooby-Doo%20and%20Guess%20Who%20-%20Ghost%20Creator/",
    "thumbnail": "/thumbnails/124.jpeg",
    "categories": [
      "Cartoon"
    ],
    "tags": [
      "cartoon"
    ]
  },
  {
    "id": 125,
    "name": "Scooby-Doo and Guess Who - Midnight Munchies",
    "slug": "scooby-doo-and-guess-who-midnight-munchies",
    "liveUrl": "https://htmlgames.play365game.com/Scooby-Doo%20and%20Guess%20Who%20-%20Midnight%20Munchies/",
    "thumbnail": "/thumbnails/125.jpeg",
    "categories": [
      "Cartoon"
    ],
    "tags": [
      "cartoon"
    ]
  },
  {
    "id": 126,
    "name": "Side Chain",
    "slug": "side-chain",
    "liveUrl": "https://htmlgames.play365game.com/Side-Chain/",
    "thumbnail": "/thumbnails/126.jpeg",
    "categories": [
      "Puzzle"
    ],
    "tags": [
      "puzzle"
    ]
  },
  {
    "id": 127,
    "name": "Sky War",
    "slug": "sky-war",
    "liveUrl": "https://htmlgames.play365game.com/sky-war/",
    "thumbnail": "/thumbnails/127.jpeg",
    "categories": [
      "Action"
    ],
    "tags": [
      "action"
    ]
  },
  {
    "id": 128,
    "name": "Spider-Man - Mysterio Rush Game",
    "slug": "spider-man-mysterio-rush-game",
    "liveUrl": "https://htmlgames.play365game.com/Spider-Man%20-%20Mysterio%20Rush%20Game/",
    "thumbnail": "/thumbnails/128.jpeg",
    "categories": [
      "Action",
      "Runner"
    ],
    "tags": [
      "action",
      "runner"
    ]
  },
  {
    "id": 129,
    "name": "SpongeBob Squarepants - Bikini Bottom Mysteries Search",
    "slug": "spongebob-squarepants-bikini-bottom-mysteries-search",
    "liveUrl": "https://htmlgames.play365game.com/SpongeBob%20Squarepants%20-%20Bikini%20Bottom%20Mysteries%20Search/",
    "thumbnail": "/thumbnails/129.jpeg",
    "categories": [
      "Cartoon"
    ],
    "tags": [
      "cartoon"
    ]
  },
  {
    "id": 130,
    "name": "SpongeBob SquarePants - Lost Treasures",
    "slug": "spongebob-squarepants-lost-treasures",
    "liveUrl": "https://htmlgames.play365game.com/SpongeBob%20SquarePants%20-%20Lost%20Treasures/",
    "thumbnail": "/thumbnails/130.jpeg",
    "categories": [
      "Cartoon"
    ],
    "tags": [
      "cartoon"
    ]
  },
  {
    "id": 131,
    "name": "Spongebob Squarepants - Marble Bash",
    "slug": "spongebob-squarepants-marble-bash",
    "liveUrl": "https://htmlgames.play365game.com/Spongebob%20Squarepants%20-%20Marble%20Bash/",
    "thumbnail": "/thumbnails/131.jpeg",
    "categories": [
      "Cartoon"
    ],
    "tags": [
      "cartoon"
    ]
  },
  {
    "id": 132,
    "name": "SpongeBob SquarePants - Which Krabby Patty Are You",
    "slug": "spongebob-squarepants-which-krabby-patty-are-you",
    "liveUrl": "https://htmlgames.play365game.com/SpongeBob%20SquarePants%20-%20Which%20Krabby%20Patty%20Are%20You/",
    "thumbnail": "/thumbnails/132.jpeg",
    "categories": [
      "Cartoon"
    ],
    "tags": [
      "cartoon"
    ]
  },
  {
    "id": 133,
    "name": "Star Wars Arcade",
    "slug": "star-wars-arcade",
    "liveUrl": "https://htmlgames.play365game.com/Star%20Wars%20Arcade/",
    "thumbnail": "/thumbnails/133.jpeg",
    "categories": [
      "Action",
      "Space"
    ],
    "tags": [
      "action",
      "space"
    ]
  },
  {
    "id": 134,
    "name": "Star Wars Rebels - Chopper Chase",
    "slug": "star-wars-rebels-chopper-chase",
    "liveUrl": "https://htmlgames.play365game.com/Star%20Wars%20Rebels%20-%20Chopper%20Chase/",
    "thumbnail": "/thumbnails/134.jpeg",
    "categories": [
      "Action",
      "Space"
    ],
    "tags": [
      "action",
      "space"
    ]
  },
  {
    "id": 135,
    "name": "Star Wars Rebels - Special Ops",
    "slug": "star-wars-rebels-special-ops",
    "liveUrl": "https://htmlgames.play365game.com/Star%20Wars%20Rebels%20-%20Special%20Ops/",
    "thumbnail": "/thumbnails/135.jpeg",
    "categories": [
      "Action",
      "Space"
    ],
    "tags": [
      "action",
      "space"
    ]
  },
  {
    "id": 136,
    "name": "Star Wars Rebels - Team Tactics",
    "slug": "star-wars-rebels-team-tactics",
    "liveUrl": "https://htmlgames.play365game.com/Star%20Wars%20Rebels%20-%20Team%20Tactics/",
    "thumbnail": "/thumbnails/136.jpeg",
    "categories": [
      "Action",
      "Space"
    ],
    "tags": [
      "action",
      "space"
    ]
  },
  {
    "id": 137,
    "name": "Star Wars Rogue One - Boots On The Ground",
    "slug": "star-wars-rogue-one-boots-on-the-ground",
    "liveUrl": "https://htmlgames.play365game.com/Star%20Wars%20Rogue%20One%20-%20Boots%20On%20The%20Ground/",
    "thumbnail": "/thumbnails/137.jpeg",
    "categories": [
      "Action",
      "Space"
    ],
    "tags": [
      "action",
      "space"
    ]
  },
  {
    "id": 138,
    "name": "Star Rocket",
    "slug": "star-rocket",
    "liveUrl": "https://htmlgames.play365game.com/Star-Rocket/",
    "thumbnail": "/thumbnails/138.jpeg",
    "categories": [
      "Space"
    ],
    "tags": [
      "space"
    ]
  },
  {
    "id": 139,
    "name": "Stormshadowrunner",
    "slug": "stormshadowrunner",
    "liveUrl": "https://htmlgames.play365game.com/stormshadowrunner/",
    "thumbnail": "/thumbnails/139.jpeg",
    "categories": [
      "Runner"
    ],
    "tags": [
      "runner"
    ]
  },
  {
    "id": 140,
    "name": "Swing",
    "slug": "swing",
    "liveUrl": "https://htmlgames.play365game.com/swing/",
    "thumbnail": "/thumbnails/140.jpeg",
    "categories": [
      "Runner"
    ],
    "tags": [
      "runner"
    ]
  },
  {
    "id": 141,
    "name": "Table Tennis Ultra Mega Tournament",
    "slug": "table-tennis-ultra-mega-tournament",
    "liveUrl": "https://htmlgames.play365game.com/Table%20Tennis%20Ultra%20Mega%20Tournament/",
    "thumbnail": "/thumbnails/141.jpeg",
    "categories": [
      "Sports"
    ],
    "tags": [
      "sports"
    ]
  },
  {
    "id": 142,
    "name": "Tankdefender",
    "slug": "tankdefender",
    "liveUrl": "https://htmlgames.play365game.com/tankdefender/",
    "thumbnail": "/thumbnails/142.jpeg",
    "categories": [
      "Action"
    ],
    "tags": [
      "action"
    ]
  },
  {
    "id": 143,
    "name": "Teenage Mutant Ninja Turtles - Bumper Bros",
    "slug": "teenage-mutant-ninja-turtles-bumper-bros",
    "liveUrl": "https://htmlgames.play365game.com/Teenage%20Mutant%20Ninja%20Turtles%20-%20Bumper%20Bros/",
    "thumbnail": "/thumbnails/143.jpeg",
    "categories": [
      "Action",
      "Cartoon"
    ],
    "tags": [
      "action",
      "cartoon"
    ]
  },
  {
    "id": 144,
    "name": "Teenage Mutant Ninja Turtles - City Showdown",
    "slug": "teenage-mutant-ninja-turtles-city-showdown",
    "liveUrl": "https://htmlgames.play365game.com/Teenage%20Mutant%20Ninja%20Turtles%20-%20City%20Showdown/",
    "thumbnail": "/thumbnails/144.jpeg",
    "categories": [
      "Action",
      "Cartoon"
    ],
    "tags": [
      "action",
      "cartoon"
    ]
  },
  {
    "id": 145,
    "name": "Teenage Mutant Ninja Turtles - Epic Mutant Missions",
    "slug": "teenage-mutant-ninja-turtles-epic-mutant-missions",
    "liveUrl": "https://htmlgames.play365game.com/Teenage%20Mutant%20Ninja%20Turtles%20-%20Epic%20Mutant%20Missions/",
    "thumbnail": "/thumbnails/145.jpeg",
    "categories": [
      "Action",
      "Cartoon"
    ],
    "tags": [
      "action",
      "cartoon"
    ]
  },
  {
    "id": 146,
    "name": "Terror Attack",
    "slug": "terror-attack",
    "liveUrl": "https://htmlgames.play365game.com/Terror-Attack/",
    "thumbnail": "/thumbnails/146.jpeg",
    "categories": [
      "Action"
    ],
    "tags": [
      "action"
    ]
  },
  {
    "id": 147,
    "name": "The Adventures of Puss In Boots - Barrel Run",
    "slug": "the-adventures-of-puss-in-boots-barrel-run",
    "liveUrl": "https://htmlgames.play365game.com/The%20Adventures%20of%20Puss%20In%20Boots%20-%20Barrel%20Run/",
    "thumbnail": "/thumbnails/147.jpeg",
    "categories": [
      "Runner",
      "Adventure"
    ],
    "tags": [
      "runner",
      "adventure"
    ]
  },
  {
    "id": 148,
    "name": "The Adventures of Puss In Boots - Catch The Thief",
    "slug": "the-adventures-of-puss-in-boots-catch-the-thief",
    "liveUrl": "https://htmlgames.play365game.com/The%20Adventures%20of%20Puss%20In%20Boots%20-%20Catch%20The%20Thief/",
    "thumbnail": "/thumbnails/148.jpeg",
    "categories": [
      "Adventure"
    ],
    "tags": [
      "adventure"
    ]
  },
  {
    "id": 149,
    "name": "The Incredible Hulk - Chitauri Takedown",
    "slug": "the-incredible-hulk-chitauri-takedown",
    "liveUrl": "https://htmlgames.play365game.com/The%20Incredible%20Hulk%20-%20Chitauri%20Takedown/",
    "thumbnail": "/thumbnails/149.jpeg",
    "categories": [
      "Action"
    ],
    "tags": [
      "action"
    ]
  },
  {
    "id": 150,
    "name": "The Powerpuff Girls - Hypno Bliss",
    "slug": "the-powerpuff-girls-hypno-bliss",
    "liveUrl": "https://htmlgames.play365game.com/The%20Powerpuff%20Girls%20-%20Hypno%20Bliss/",
    "thumbnail": "/thumbnails/150.jpeg",
    "categories": [
      "Cartoon"
    ],
    "tags": [
      "cartoon"
    ]
  },
  {
    "id": 151,
    "name": "The Powerpuff Girls - Mech Mayhem",
    "slug": "the-powerpuff-girls-mech-mayhem",
    "liveUrl": "https://htmlgames.play365game.com/The%20Powerpuff%20Girls%20-%20Mech%20Mayhem/",
    "thumbnail": "/thumbnails/151.jpeg",
    "categories": [
      "Cartoon"
    ],
    "tags": [
      "cartoon"
    ]
  },
  {
    "id": 152,
    "name": "The Powerpuff Girls - Morning Mix Up",
    "slug": "the-powerpuff-girls-morning-mix-up",
    "liveUrl": "https://htmlgames.play365game.com/The%20Powerpuff%20Girls%20-%20Morning%20Mix%20Up/",
    "thumbnail": "/thumbnails/152.jpeg",
    "categories": [
      "Cartoon"
    ],
    "tags": [
      "cartoon"
    ]
  },
  {
    "id": 153,
    "name": "Thundercats - Roar Character Creator",
    "slug": "thundercats-roar-character-creator",
    "liveUrl": "https://htmlgames.play365game.com/Thundercats%20-%20Roar%20Character%20Creator/",
    "thumbnail": "/thumbnails/153.jpeg",
    "categories": [
      "Cartoon"
    ],
    "tags": [
      "cartoon"
    ]
  },
  {
    "id": 154,
    "name": "Timeball",
    "slug": "timeball",
    "liveUrl": "https://htmlgames.play365game.com/timeball/",
    "thumbnail": "/thumbnails/154.jpeg",
    "categories": [
      "Sports"
    ],
    "tags": [
      "sports"
    ]
  },
  {
    "id": 155,
    "name": "Tom and Jerry - Backyard Hoops",
    "slug": "tom-and-jerry-backyard-hoops",
    "liveUrl": "https://htmlgames.play365game.com/Tom%20and%20Jerry%20-%20Backyard%20Hoops/",
    "thumbnail": "/thumbnails/155.jpeg",
    "categories": [
      "Sports",
      "Cartoon"
    ],
    "tags": [
      "sports",
      "cartoon"
    ]
  },
  {
    "id": 156,
    "name": "Tom and Jerry - Blast Off",
    "slug": "tom-and-jerry-blast-off",
    "liveUrl": "https://htmlgames.play365game.com/Tom%20and%20Jerry%20-%20Blast%20Off/",
    "thumbnail": "/thumbnails/156.jpeg",
    "categories": [
      "Cartoon"
    ],
    "tags": [
      "cartoon"
    ]
  },
  {
    "id": 157,
    "name": "Tom and Jerry - Broom Riders",
    "slug": "tom-and-jerry-broom-riders",
    "liveUrl": "https://htmlgames.play365game.com/Tom%20and%20Jerry%20-%20Broom%20Riders/",
    "thumbnail": "/thumbnails/157.jpeg",
    "categories": [
      "Cartoon"
    ],
    "tags": [
      "cartoon"
    ]
  },
  {
    "id": 158,
    "name": "Tom and Jerry - Cats Gone Bats",
    "slug": "tom-and-jerry-cats-gone-bats",
    "liveUrl": "https://htmlgames.play365game.com/Tom%20and%20Jerry%20-%20Cats%20Gone%20Bats/",
    "thumbnail": "/thumbnails/158.jpeg",
    "categories": [
      "Cartoon"
    ],
    "tags": [
      "cartoon"
    ]
  },
  {
    "id": 159,
    "name": "Tom and Jerry - Chasing Jerry",
    "slug": "tom-and-jerry-chasing-jerry",
    "liveUrl": "https://htmlgames.play365game.com/Tom%20and%20Jerry%20-%20Chasing%20Jerry/",
    "thumbnail": "/thumbnails/159.jpeg",
    "categories": [
      "Cartoon"
    ],
    "tags": [
      "cartoon"
    ]
  },
  {
    "id": 160,
    "name": "Tom and Jerry - Dont Make A Mess",
    "slug": "tom-and-jerry-dont-make-a-mess",
    "liveUrl": "https://htmlgames.play365game.com/Tom%20and%20Jerry%20-%20Dont%20Make%20A%20Mess/",
    "thumbnail": "/thumbnails/160.jpeg",
    "categories": [
      "Cartoon"
    ],
    "tags": [
      "cartoon"
    ]
  },
  {
    "id": 161,
    "name": "Tom and Jerry - Dress Up",
    "slug": "tom-and-jerry-dress-up",
    "liveUrl": "https://htmlgames.play365game.com/Tom%20and%20Jerry%20-%20Dress%20Up/",
    "thumbnail": "/thumbnails/161.jpeg",
    "categories": [
      "Cartoon"
    ],
    "tags": [
      "cartoon"
    ]
  },
  {
    "id": 162,
    "name": "Tom and Jerry - Freefalling Tom",
    "slug": "tom-and-jerry-freefalling-tom",
    "liveUrl": "https://htmlgames.play365game.com/Tom%20and%20Jerry%20-%20Freefalling%20Tom/",
    "thumbnail": "/thumbnails/162.jpeg",
    "categories": [
      "Cartoon"
    ],
    "tags": [
      "cartoon"
    ]
  },
  {
    "id": 163,
    "name": "Tom and Jerry - Matching Pairs",
    "slug": "tom-and-jerry-matching-pairs",
    "liveUrl": "https://htmlgames.play365game.com/Tom%20and%20Jerry%20-%20Matching%20Pairs/",
    "thumbnail": "/thumbnails/163.jpeg",
    "categories": [
      "Puzzle",
      "Cartoon"
    ],
    "tags": [
      "puzzle",
      "cartoon"
    ]
  },
  {
    "id": 164,
    "name": "Tom and Jerry - River Recycle",
    "slug": "tom-and-jerry-river-recycle",
    "liveUrl": "https://htmlgames.play365game.com/Tom%20and%20Jerry%20-%20River%20Recycle/",
    "thumbnail": "/thumbnails/164.jpeg",
    "categories": [
      "Cartoon"
    ],
    "tags": [
      "cartoon"
    ]
  },
  {
    "id": 165,
    "name": "Tom Jump",
    "slug": "tom-jump",
    "liveUrl": "https://htmlgames.play365game.com/tom-jump/",
    "thumbnail": "/thumbnails/165.jpeg",
    "categories": [
      "Runner"
    ],
    "tags": [
      "runner"
    ]
  },
  {
    "id": 166,
    "name": "Trafficracer",
    "slug": "trafficracer",
    "liveUrl": "https://htmlgames.play365game.com/trafficracer/",
    "thumbnail": "/thumbnails/166.jpeg",
    "categories": [
      "Racing"
    ],
    "tags": [
      "racing"
    ]
  },
  {
    "id": 167,
    "name": "Trickshotball",
    "slug": "trickshotball",
    "liveUrl": "https://htmlgames.play365game.com/trickshotball/",
    "thumbnail": "/thumbnails/167.jpeg",
    "categories": [
      "Sports"
    ],
    "tags": [
      "sports"
    ]
  },
  {
    "id": 168,
    "name": "Violencerun",
    "slug": "violencerun",
    "liveUrl": "https://htmlgames.play365game.com/violencerun/",
    "thumbnail": "/thumbnails/168.jpeg",
    "categories": [
      "Runner"
    ],
    "tags": [
      "runner"
    ]
  },
  {
    "id": 169,
    "name": "X-Wing Fighter",
    "slug": "x-wing-fighter",
    "liveUrl": "https://htmlgames.play365game.com/X-Wing%20Fighter/",
    "thumbnail": "/thumbnails/169.jpeg",
    "categories": [
      "Action",
      "Space"
    ],
    "tags": [
      "action",
      "space"
    ]
  },
  {
    "id": 170,
    "name": "Zombieworld",
    "slug": "zombieworld",
    "liveUrl": "https://htmlgames.play365game.com/zombieworld/",
    "thumbnail": "/thumbnails/170.jpeg",
    "categories": [
      "Arcade"
    ],
    "tags": [
      "arcade"
    ]
  }
];
