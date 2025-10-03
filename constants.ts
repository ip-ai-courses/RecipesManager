import React from 'react';
import { type Recipe } from './types';

export const INITIAL_RECIPES: Recipe[] = [
  {
    id: 1,
    name: 'Classic Chocolate Chip Cookies',
    ingredients: [
      '1 cup (2 sticks) unsalted butter, softened',
      '3/4 cup granulated sugar',
      '3/4 cup packed brown sugar',
      '1 tsp vanilla extract',
      '2 large eggs',
      '2 1/4 cups all-purpose flour',
      '1 tsp baking soda',
      '1/2 tsp salt',
      '2 cups semi-sweet chocolate chips'
    ],
    instructions: [
      'Preheat oven to 375°F (190°C). Line baking sheets with parchment paper.',
      'In a large bowl, cream together the butter, granulated sugar, and brown sugar until light and fluffy.',
      'Beat in the vanilla and eggs, one at a time.',
      'In a separate bowl, whisk together the flour, baking soda, and salt. Gradually add to the wet ingredients and mix until just combined.',
      'Stir in the chocolate chips.',
      'Drop rounded tablespoons of dough onto the prepared baking sheets.',
      'Bake for 10-12 minutes, or until golden brown. Let cool on the baking sheets for a few minutes before transferring to wire racks to cool completely.'
    ],
    imageUrl: 'https://picsum.photos/seed/cookies/600/400'
  },
  {
    id: 2,
    name: 'Simple Tomato Pasta',
    ingredients: [
      '1 lb spaghetti',
      '2 tbsp olive oil',
      '3 cloves garlic, minced',
      '1 (28-ounce) can crushed tomatoes',
      '1 tsp dried oregano',
      'Salt and pepper to taste',
      'Fresh basil, for garnish',
      'Grated Parmesan cheese, for serving'
    ],
    instructions: [
      'Cook spaghetti according to package directions. Drain, reserving 1 cup of pasta water.',
      'While pasta is cooking, heat olive oil in a large skillet over medium heat. Add garlic and cook until fragrant, about 1 minute.',
      'Stir in the crushed tomatoes, oregano, salt, and pepper. Bring to a simmer and cook for 10-15 minutes, stirring occasionally.',
      'Add the cooked pasta to the skillet with the sauce. Toss to combine, adding a splash of reserved pasta water if the sauce is too thick.',
      'Serve immediately, garnished with fresh basil and grated Parmesan cheese.'
    ],
    imageUrl: 'https://picsum.photos/seed/pasta/600/400'
  },
  {
    id: 3,
    name: 'Lemon Herb Roasted Chicken',
    ingredients: [
        '1 (4-pound) whole chicken',
        '1 lemon, halved',
        '4 sprigs fresh thyme',
        '4 sprigs fresh rosemary',
        '2 tbsp olive oil',
        'Salt and freshly ground black pepper'
    ],
    instructions: [
        'Preheat oven to 425°F (220°C).',
        'Remove any giblets from the chicken and pat it dry with paper towels.',
        'Place the lemon halves, thyme, and rosemary inside the chicken cavity.',
        'Rub the outside of the chicken with olive oil and season generously with salt and pepper.',
        'Place the chicken in a roasting pan and roast for 1 hour to 1 hour 15 minutes, or until the juices run clear and a thermometer inserted into the thickest part of the thigh reads 165°F (74°C).',
        'Let the chicken rest for 10-15 minutes before carving. Serve with your favorite side dishes.'
    ],
    imageUrl: 'https://picsum.photos/seed/chicken/600/400'
  }
];

// FIX: Rewrote CookBookIcon using React.createElement to be compatible with a .ts file extension and avoid JSX parsing errors.
export const CookBookIcon: React.FC<React.SVGProps<SVGSVGElement>> = (props) => (
  React.createElement('svg', {
    xmlns: "http://www.w3.org/2000/svg",
    className: "h-6 w-6",
    fill: "none",
    viewBox: "0 0 24 24",
    stroke: "currentColor",
    strokeWidth: 2,
    ...props
  },
  React.createElement('path', {
    strokeLinecap: "round",
    strokeLinejoin: "round",
    d: "M12 6.253v13m0-13C10.832 5.477 9.246 5 7.5 5S4.168 5.477 3 6.253v13C4.168 18.477 5.754 18 7.5 18s3.332.477 4.5 1.253m0-13C13.168 5.477 14.754 5 16.5 5c1.747 0 3.332.477 4.5 1.253v13C19.832 18.477 18.246 18 16.5 18c-1.746 0-3.332.477-4.5 1.253"
  }))
);
