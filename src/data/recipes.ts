import { Recipe } from '../types';

export const RECIPES: Recipe[] = [
  {
    id: 'r-tortellini-sage-butter',
    slug: 'spinach-ricotta-tortellini-sage-butter',
    title: 'Spinach & Ricotta Tortellini with Crispy Sage & Brown Butter',
    subtitle: 'Golden nutty butter, fragrant garden sage, and pillow-soft fresh pasta in under 12 minutes.',
    prepMinutes: 5,
    cookMinutes: 8,
    servings: 4,
    difficulty: 'Easy',
    theme: 'Pasta & Sauces',
    intro: 'The ultimate showcase of artisanal fresh pasta. Browning the butter coaxes out rich hazelnut notes that balance the creamy, grassy filling of fresh ricotta and spinach. A classic Northern Italian preparation that requires minimal effort for extraordinary restaurant results.',
    ingredients: [
      {
        sectionTitle: 'Main Ingredients',
        items: [
          { name: 'Delmaine Spinach & Ricotta Tortellini', amount: 350, unit: 'g', isDelmaineProduct: true, productId: 'p-spinach-ricotta-tortellini' },
          { name: 'Unsalted butter (good quality)', amount: 80, unit: 'g' },
          { name: 'Fresh sage leaves', amount: 16, unit: 'leaves' },
          { name: 'Parmigiano Reggiano or Grana Padano, freshly grated', amount: 45, unit: 'g' },
          { name: 'Delmaine Aged Balsamic Vinegar of Modena IGP', amount: 1, unit: 'tbsp', isDelmaineProduct: true, productId: 'p-aged-balsamic-modena' },
          { name: 'Flaky sea salt & freshly cracked black pepper', amount: 1, unit: 'pinch' },
          { name: 'Toasted pine nuts (optional)', amount: 25, unit: 'g' }
        ]
      }
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Boil the Salted Water',
        instruction: 'Bring a large pot of cold water to a rolling boil. Season generously with coarse rock salt (the water should taste seasoned like clean sea water).',
        tip: 'Fresh pasta absorbs salt during its brief cook, giving the pasta dough essential flavour.'
      },
      {
        stepNumber: 2,
        title: 'Melt & Brown the Butter',
        instruction: 'In a wide, light-coloured heavy skillet over medium heat, melt the butter. As it foams, swirl gently until the milk solids turn a light golden hazelnut hue and smell nutty (about 3 to 4 minutes).',
        tip: 'Watch carefully at this stage—brown butter can turn into burnt butter in 20 seconds!'
      },
      {
        stepNumber: 3,
        title: 'Crisp the Fresh Sage',
        instruction: 'Drop the whole sage leaves directly into the foaming brown butter. Fry for 45 to 60 seconds until they turn dark green and crispy. Immediately remove the pan from direct heat so the leaves do not burn.',
        tip: 'The sage leaves will crisp up further as they cool slightly in the warm butter.'
      },
      {
        stepNumber: 4,
        title: 'Cook the Fresh Tortellini',
        instruction: 'Drop Delmaine Spinach & Ricotta Tortellini into the boiling water. Cook for exactly 3 to 4 minutes until they float to the surface and are tender yet supple.',
        tip: 'Never drain fresh pasta vigorously in a colander. Use a spider strainer to lift directly into the sauce.'
      },
      {
        stepNumber: 5,
        title: 'Emulsify & Finish',
        instruction: 'Transfer the cooked tortellini directly into the skillet with the brown butter. Add 2 tablespoons of starchy pasta water. Swirl the pan over low heat for 30 seconds to create a silky, glossy coating. Divide among warmed shallow bowls.',
        tip: 'Finish each plate with grated Parmigiano, cracked pepper, and a delicate drizzle of Delmaine Aged Balsamic.'
      }
    ],
    pairedProductIds: ['p-spinach-ricotta-tortellini', 'p-aged-balsamic-modena'],
    chefTip: 'Always save a coffee cup of the starchy pasta cooking water before draining—it is liquid gold for binding buttery emulsified sauces.',
    visualType: 'pasta',
    accentColor: '#C94F3D',
    imageSrc: '/images/making_tortellini.jpg',
    featured: true
  },
  {
    id: 'r-fettuccine-napolitana',
    slug: 'fresh-fettuccine-napolitana-stracciatella',
    title: 'Traditional Egg Fettuccine with Rich Napolitana & Stracciatella',
    subtitle: 'Silky bronze-die fresh egg pasta ribbons tossed through slow-simmered vine tomatoes and creamy cheese.',
    prepMinutes: 10,
    cookMinutes: 8,
    servings: 4,
    difficulty: 'Easy',
    theme: 'Pasta & Sauces',
    intro: 'This dish highlights why fresh egg pasta and slow-cooked tomato passata belong together. The delicate texture of bronze-extruded fettuccine hugs the naturally sweet Napolitana sauce, while fresh stracciatella (or torn mozzarella) melts into luxurious pools.',
    ingredients: [
      {
        sectionTitle: 'Main Ingredients',
        items: [
          { name: 'Delmaine Fresh Egg Fettuccine', amount: 300, unit: 'g', isDelmaineProduct: true, productId: 'p-fresh-egg-fettuccine' },
          { name: 'Delmaine Rich Napolitana Pasta Sauce', amount: 400, unit: 'g', isDelmaineProduct: true, productId: 'p-rich-napolitana-sauce' },
          { name: 'Fresh Stracciatella or Buffalo Mozzarella', amount: 150, unit: 'g' },
          { name: 'Fresh sweet basil leaves', amount: 1, unit: 'handful' },
          { name: 'Extra virgin olive oil', amount: 2, unit: 'tbsp' },
          { name: 'Freshly cracked black pepper', amount: 1, unit: 'pinch' }
        ]
      }
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Warm the Napolitana Sauce',
        instruction: 'Pour Delmaine Rich Napolitana Sauce into a wide sauté pan over low-medium heat. Allow it to gently simmer and awaken the aromatic herbs and garlic.'
      },
      {
        stepNumber: 2,
        title: 'Cook the Fresh Fettuccine',
        instruction: 'Drop the fettuccine into a large pot of boiling salted water. Stir once with tongs to separate the ribbons. Cook for just 2 to 3 minutes until al dente.'
      },
      {
        stepNumber: 3,
        title: 'Toss Together in Pan',
        instruction: 'Using tongs, transfer the ribbons directly into the simmering sauce. Toss vigorously over medium heat for 60 seconds with 3 tablespoons of pasta water until every ribbon is richly coated.'
      },
      {
        stepNumber: 4,
        title: 'Plate with Stracciatella',
        instruction: 'Twirl onto wide ceramic plates. Crown with torn pieces of cold creamy stracciatella, fresh whole basil leaves, and a ribbon of extra virgin olive oil.'
      }
    ],
    pairedProductIds: ['p-fresh-egg-fettuccine', 'p-rich-napolitana-sauce'],
    chefTip: 'Never rinse cooked pasta! The natural starch coating on the exterior is what allows the tomato sauce to cling to every single strand.',
    visualType: 'pasta',
    accentColor: '#C94F3D',
    imageSrc: '/images/fresh_fettuccine.jpg',
    featured: true
  },
  {
    id: 'r-antipasto-grazing-board',
    slug: 'mediterranean-antipasto-grazing-board',
    title: 'The Ultimate Mediterranean Antipasto Grazing Board',
    subtitle: 'Stuffed feta peppers, Roman artichokes, Kalamata olives, creamy dips & seeded lavosh.',
    prepMinutes: 15,
    cookMinutes: 0,
    servings: 6,
    difficulty: 'Easy',
    theme: 'Antipasto & Sharing',
    intro: 'The heart and soul of Mediterranean hospitality: a generous table laden with colourful cured olives, sweet marinated peppers, velvety dips, and crisp crackers. Effortless entertaining that allows guests to graze and converse at their own pace.',
    ingredients: [
      {
        sectionTitle: 'Delmaine Antipasto Selection',
        items: [
          { name: 'Delmaine Baby Bell Peppers Stuffed with Feta', amount: 220, unit: 'g', isDelmaineProduct: true, productId: 'p-stuffed-baby-peppers' },
          { name: 'Delmaine Kalamata Olives in Extra Virgin Olive Oil', amount: 200, unit: 'g', isDelmaineProduct: true, productId: 'p-kalamata-olives' },
          { name: 'Delmaine Marinated Roman Artichoke Hearts', amount: 200, unit: 'g', isDelmaineProduct: true, productId: 'p-marinated-artichoke-hearts' },
          { name: 'Delmaine Authentic Traditional Hummus', amount: 200, unit: 'g', isDelmaineProduct: true, productId: 'p-traditional-hummus' },
          { name: 'Delmaine Roasted Beetroot & Danish Feta Dip', amount: 200, unit: 'g', isDelmaineProduct: true, productId: 'p-beetroot-feta-dip' },
          { name: 'Delmaine French-Style Cornichons', amount: 100, unit: 'g', isDelmaineProduct: true, productId: 'p-french-cornichons' }
        ]
      },
      {
        sectionTitle: 'Accompaniments',
        items: [
          { name: 'Artisan seeded lavosh crackers or grissini', amount: 150, unit: 'g' },
          { name: 'Prosciutto di Parma or jamón slices', amount: 120, unit: 'g' },
          { name: 'Aged Manchego or Pecorino cheese wedges', amount: 150, unit: 'g' },
          { name: 'Fresh rosemary sprigs for garnish', amount: 3, unit: 'sprigs' }
        ]
      }
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Anchor with Ceramic Bowls',
        instruction: 'Choose a wide timber board or marble slab. Place shallow ceramic bowls for the dips, olives, and pickled cornichons in an asymmetrical triangle to create visual balance.'
      },
      {
        stepNumber: 2,
        title: 'Swirl the Dips',
        instruction: 'Spoon the Traditional Hummus and Beetroot Feta Dip into their dishes. Use the back of a spoon to create an inviting swirl; drizzle with olive oil and dust hummus with smoked paprika.'
      },
      {
        stepNumber: 3,
        title: 'Arrange Antipasto Clusters',
        instruction: 'Group the Stuffed Baby Peppers, marinated artichokes, and folded ribbons of cured meats around the bowls in organic, generous mounds.'
      },
      {
        stepNumber: 4,
        title: 'Tuck in Crackers & Herbs',
        instruction: 'Fan artisan lavosh crackers and grissini around the edges. Tuck fresh rosemary and flat-leaf parsley sprigs into open gaps for fragrance and colour.'
      }
    ],
    pairedProductIds: ['p-stuffed-baby-peppers', 'p-kalamata-olives', 'p-marinated-artichoke-hearts', 'p-traditional-hummus', 'p-beetroot-feta-dip'],
    chefTip: 'Serve antipasto at room temperature, not chilled straight from the fridge! Cold temperatures dull the aromatic olive oils and cheese flavours.',
    visualType: 'antipasto',
    accentColor: '#596746',
    imageSrc: '/images/antipasto_board.jpg',
    featured: true
  },
  {
    id: 'r-gnocchi-pesto-spinach',
    slug: 'pan-fried-gnocchi-basil-pesto-spinach',
    title: '15-Minute Pan-Fried Gnocchi with Basil Pesto & Crispy Pine Nuts',
    subtitle: 'Golden crisp exterior, pillowy centre, and vibrant sweet basil pesto sauce.',
    prepMinutes: 5,
    cookMinutes: 10,
    servings: 4,
    difficulty: 'Easy',
    theme: 'Quick Weekday',
    intro: 'Forget boiling: pan-frying fresh potato gnocchi straight in olive oil and butter yields a crackly, golden crust with an impossibly fluffy interior. Tossing with aromatic Delmaine Traditional Basil Pesto off the heat creates an instant weeknight masterpiece.',
    ingredients: [
      {
        sectionTitle: 'Main Ingredients',
        items: [
          { name: 'Delmaine Traditional Potato Gnocchi', amount: 400, unit: 'g', isDelmaineProduct: true, productId: 'p-potato-gnocchi' },
          { name: 'Delmaine Traditional Basil Pesto', amount: 150, unit: 'g', isDelmaineProduct: true, productId: 'p-traditional-basil-pesto' },
          { name: 'Baby spinach leaves', amount: 80, unit: 'g' },
          { name: 'Cherry tomatoes, halved', amount: 150, unit: 'g' },
          { name: 'Extra virgin olive oil', amount: 2, unit: 'tbsp' },
          { name: 'Butter', amount: 20, unit: 'g' },
          { name: 'Toasted pine nuts', amount: 30, unit: 'g' },
          { name: 'Shaved parmesan cheese', amount: 40, unit: 'g' }
        ]
      }
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Pan-Fry the Gnocchi',
        instruction: 'Heat olive oil and butter in a large non-stick or cast iron skillet over medium-high heat. Add the gnocchi in a single layer without crowding. Fry undisturbed for 4 minutes until deeply golden underneath.'
      },
      {
        stepNumber: 2,
        title: 'Flip & Add Tomatoes',
        instruction: 'Turn gnocchi over to crisp the other side. Add halved cherry tomatoes to the pan and cook for 3 minutes until slightly blistered and juicy.'
      },
      {
        stepNumber: 3,
        title: 'Wilt Spinach & Remove Heat',
        instruction: 'Toss in fresh baby spinach leaves. Cook for 30 seconds just until wilted. Remove the pan completely from the heat.'
      },
      {
        stepNumber: 4,
        title: 'Fold through Fresh Pesto',
        instruction: 'Spoon Delmaine Traditional Basil Pesto directly over the hot gnocchi. Gently toss to coat without heating the pesto directly (preserving its vibrant green hue and fresh aromatics).'
      }
    ],
    pairedProductIds: ['p-potato-gnocchi', 'p-traditional-basil-pesto'],
    chefTip: 'Never microwave or boil pesto in a pot. Heat dulls the fresh basil aroma and cooks the raw cheese. Always stir through hot pasta off the flame.',
    visualType: 'pesto',
    accentColor: '#596746',
    imageSrc: '/images/potato_gnocchi.jpg'
  },
  {
    id: 'r-braised-cannellini-tomatoes',
    slug: 'slow-braised-cannellini-beans-italian-tomatoes',
    title: 'Slow-Braised Cannellini Beans with Garlic, Herbs & Crushed Tomatoes',
    subtitle: 'Tuscan-style creamy white beans simmered with sweet Italian tomatoes, rosemary & crusty bread.',
    prepMinutes: 10,
    cookMinutes: 25,
    servings: 4,
    difficulty: 'Easy',
    theme: 'Pantry Feast',
    intro: 'Fagioli all’Uccelletto—a quintessential Florentine pantry staple. Tender white cannellini beans cooked gently with rich crushed Italian tomatoes, sweet garlic cloves, and fresh rosemary. Spoon onto charred garlic toast for pure rustic comfort.',
    ingredients: [
      {
        sectionTitle: 'Pantry Ingredients',
        items: [
          { name: 'Delmaine Organic Cannellini Beans, drained', amount: 2, unit: 'tins (800g total)', isDelmaineProduct: true, productId: 'p-cannellini-beans' },
          { name: 'Delmaine Italian Chopped Tomatoes in Rich Juice', amount: 1, unit: 'tin (400g)', isDelmaineProduct: true, productId: 'p-chopped-tomatoes' },
          { name: 'Garlic cloves, lightly crushed', amount: 4, unit: 'cloves' },
          { name: 'Fresh rosemary sprigs', amount: 2, unit: 'sprigs' },
          { name: 'Extra virgin olive oil', amount: 3, unit: 'tbsp' },
          { name: 'Flaky sea salt & black pepper', amount: 1, unit: 'pinch' },
          { name: 'Rustic country bread or sourdough slices', amount: 4, unit: 'thick slices' }
        ]
      }
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Scent the Olive Oil',
        instruction: 'Heat olive oil in a wide heavy-based saucepan over gentle heat. Add crushed garlic cloves and fresh rosemary sprigs. Let sizzle gently for 2 minutes to infuse the oil with aromatics.'
      },
      {
        stepNumber: 2,
        title: 'Add Tomatoes & Simmer',
        instruction: 'Pour in Delmaine Chopped Italian Tomatoes. Season with half a teaspoon of sea salt and freshly cracked black pepper. Simmer gently for 10 minutes until slightly thickened.'
      },
      {
        stepNumber: 3,
        title: 'Braise Cannellini Beans',
        instruction: 'Add the drained cannellini beans. Reduce heat to low, cover with a lid, and simmer gently for 15 minutes, allowing the creamy beans to drink in the rich tomato broth.'
      },
      {
        stepNumber: 4,
        title: 'Serve with Charred Toast',
        instruction: 'Grill thick sourdough slices over an open flame or griddle pan; rub with a raw garlic clove. Ladle the braised beans over the toast and finish with a lavish swirl of extra virgin olive oil.'
      }
    ],
    pairedProductIds: ['p-cannellini-beans', 'p-chopped-tomatoes'],
    chefTip: 'Cannellini beans have a delicate creamy texture. Stir gently with a wooden spoon so the tender beans remain whole and plush.',
    visualType: 'beans',
    accentColor: '#C94F3D',
    imageSrc: '/images/cannellini_beans.jpg'
  },
  {
    id: 'r-focaccia-olives-artichokes',
    slug: 'rustic-focaccia-kalamata-olives-artichokes',
    title: 'Rustic Focaccia with Kalamata Olives, Artichokes & Sea Salt',
    subtitle: 'Golden dimpled olive oil bread studded with purple olives, Roman artichokes and rosemary.',
    prepMinutes: 20,
    cookMinutes: 25,
    servings: 8,
    difficulty: 'Medium',
    theme: 'Slow Weekend',
    intro: 'Baking focaccia is one of the most tactile pleasures in home cooking. Pressing plump Greek Kalamata olives and tender artichoke hearts into billowy, olive-oil soaked dough creates pockets of sweet, savoury goodness in every slice.',
    ingredients: [
      {
        sectionTitle: 'Topping Selection',
        items: [
          { name: 'Delmaine Greek Kalamata Olives, pitted and halved', amount: 150, unit: 'g', isDelmaineProduct: true, productId: 'p-kalamata-olives' },
          { name: 'Delmaine Marinated Roman Artichoke Hearts, quartered', amount: 150, unit: 'g', isDelmaineProduct: true, productId: 'p-marinated-artichoke-hearts' },
          { name: 'Delmaine Sun-Dried Tomato Pesto (for dipping)', amount: 100, unit: 'g', isDelmaineProduct: true, productId: 'p-sun-dried-tomato-pesto' },
          { name: 'Extra virgin olive oil', amount: 60, unit: 'ml' },
          { name: 'Flaky Maldon or Marlborough sea salt', amount: 1, unit: 'tbsp' },
          { name: 'Fresh rosemary needles', amount: 2, unit: 'tbsp' }
        ]
      }
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Dimple the Risen Dough',
        instruction: 'Pour generous extra virgin olive oil over risen focaccia dough in a large baking sheet. Using your fingertips, press deeply into the dough to create signature craters.'
      },
      {
        stepNumber: 2,
        title: 'Press in Olives & Artichokes',
        instruction: 'Press Delmaine Kalamata Olives and marinated artichoke pieces firmly into the dimples so they stay nestled during baking. Scatter with fresh rosemary and flaky sea salt.'
      },
      {
        stepNumber: 3,
        title: 'Bake Until Golden',
        instruction: 'Bake at 220°C (430°F) for 22 to 25 minutes until the crust is deeply golden brown and crisp on the bottom, with a soft airy crumb inside.'
      },
      {
        stepNumber: 4,
        title: 'Cool & Slice',
        instruction: 'Brush with another tablespoon of olive oil while warm. Cool for 15 minutes before slicing. Serve alongside Delmaine Sun-Dried Tomato Pesto.'
      }
    ],
    pairedProductIds: ['p-kalamata-olives', 'p-marinated-artichoke-hearts', 'p-sun-dried-tomato-pesto'],
    chefTip: 'Push the olives right into the dough until your fingers hit the metal pan—this prevents the olives from popping out and scorching while baking.',
    visualType: 'olives',
    accentColor: '#596746',
    imageSrc: '/images/rustic_focaccia.jpg'
  },
  {
    id: 'r-sicilian-penne-capers',
    slug: 'sicilian-penne-capers-anchovies-passata',
    title: 'Sicilian Penne with Nonpareil Capers, Anchovy & Rustic Passata',
    subtitle: 'A bold, punchy coastal pasta infused with garlic, briny capers, sweet tomatoes and wild oregano.',
    prepMinutes: 10,
    cookMinutes: 15,
    servings: 4,
    difficulty: 'Easy',
    theme: 'Quick Weekday',
    intro: 'Inspired by the vibrant ports of Sicily. Salty anchovy fillets melt into sweet garlic and extra virgin olive oil, creating a profound umami backbone for Delmaine Passata Rustica and piquant Nonpareil capers.',
    ingredients: [
      {
        sectionTitle: 'Main Ingredients',
        items: [
          { name: 'Delmaine Passata Rustica 700g', amount: 500, unit: 'g', isDelmaineProduct: true, productId: 'p-passata-rustica' },
          { name: 'Delmaine Nonpareil Capers in Brine, rinsed', amount: 3, unit: 'tbsp', isDelmaineProduct: true, productId: 'p-nonpareil-capers' },
          { name: 'Delmaine Kalamata Olives, pitted', amount: 80, unit: 'g', isDelmaineProduct: true, productId: 'p-kalamata-olives' },
          { name: 'Anchovy fillets in olive oil', amount: 6, unit: 'fillets' },
          { name: 'Garlic cloves, thinly sliced', amount: 3, unit: 'cloves' },
          { name: 'Dried penne rigate or spaghetti', amount: 400, unit: 'g' },
          { name: 'Pinch of red chilli flakes', amount: 1, unit: 'pinch' },
          { name: 'Fresh flat-leaf parsley, roughly chopped', amount: 1, unit: 'small bunch' }
        ]
      }
    ],
    steps: [
      {
        stepNumber: 1,
        title: 'Melt the Anchovies',
        instruction: 'In a wide skillet, warm 3 tablespoons of olive oil over medium-low heat. Add sliced garlic and anchovy fillets. Stir gently with a wooden spoon until the anchovies melt into the oil.'
      },
      {
        stepNumber: 2,
        title: 'Simmer the Sauce',
        instruction: 'Add chilli flakes, rinsed Delmaine Nonpareil Capers, and Kalamata olives. Pour in Delmaine Passata Rustica. Simmer gently for 12 minutes until glossy and fragrant.'
      },
      {
        stepNumber: 3,
        title: 'Cook & Toss Pasta',
        instruction: 'Boil pasta in salted water until al dente. Drain, reserving half a cup of cooking water. Toss pasta into the simmering Sicilian sauce for 1 minute.'
      },
      {
        stepNumber: 4,
        title: 'Finish & Garnish',
        instruction: 'Scatter with chopped flat-leaf parsley and a final splash of raw olive oil. Serve immediately.'
      }
    ],
    pairedProductIds: ['p-passata-rustica', 'p-nonpareil-capers', 'p-kalamata-olives'],
    chefTip: 'Rinsing capers lightly removes harsh surface brine while preserving their deep floral pungency.',
    visualType: 'tomatoes',
    accentColor: '#C94F3D',
    imageSrc: '/images/napolitana_sauce.jpg'
  }
];
