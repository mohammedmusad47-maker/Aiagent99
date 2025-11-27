// Import category images
import breakfastImage from '@/assets/breakfast-category.jpg';
import lunchImage from '@/assets/lunch-category.jpg';
import dinnerImage from '@/assets/dinner-category.jpg';

// Import food images
import margheritaPizza from '@/assets/margherita-pizza.jpg';
import bbqChickenPizza from '@/assets/bbq-chicken-pizza.jpg';
import hawaiianPizza from '@/assets/hawaiian-pizza.jpg';
import supremePizza from '@/assets/supreme-pizza.jpg';
import cappuccino from '@/assets/cappuccino.jpg';
import avocadoToast from '@/assets/avocado-toast.jpg';
import croissant from '@/assets/croissant.jpg';
import arabicCoffee from '@/assets/arabic-coffee.jpg';
import shakshuka from '@/assets/shakshuka.jpg';

// Import burger meal and sandwich images
import bigMacMeal from '@/assets/big-mac-meal.jpg';
import quarterPounderMeal from '@/assets/quarter-pounder-meal.jpg';
import mcnuggetsMeal from '@/assets/mcnuggets-meal.jpg';
import mcchickenSandwich from '@/assets/mcchicken-sandwich.jpg';
import filetOFish from '@/assets/filet-o-fish.jpg';
import thickburgerMeal from '@/assets/thickburger-meal.jpg';
import monsterMeal from '@/assets/monster-meal.jpg';
import chickenTendersMeal from '@/assets/chicken-tenders-meal.jpg';
import chickenSandwich from '@/assets/chicken-sandwich.jpg';
import fishSandwich from '@/assets/fish-sandwich.jpg';
import zingerMeal from '@/assets/zinger-meal.jpg';
import originalRecipeMeal from '@/assets/original-recipe-meal.jpg';
import familyFeast from '@/assets/family-feast.jpg';
import zingerSandwich from '@/assets/zinger-sandwich.jpg';
import kfcChickenSandwich from '@/assets/kfc-chicken-sandwich.jpg';

// Import offer images
import mixedGrillPlatter from '@/assets/mixed-grill-platter.jpg';
import breakfastSpecial from '@/assets/breakfast-special.jpg';

// Import additional menu item images
import chocolateMocha from '@/assets/chocolate-mocha.jpg';
import freshBaklava from '@/assets/fresh-baklava.jpg';
import stuffedCrustPizza from '@/assets/stuffed-crust-pizza.jpg';
import cheeseBreadsticks from '@/assets/cheese-breadsticks.jpg';

// Import restaurant logos
import mcdonaldsLogo from '@/assets/mcdonalds-logo.png';

export interface MenuItem {
  id: string;
  name: string;
  description: string;
  price: number;
  image: string;
}

export interface Restaurant {
  id: string;
  name: string;
  category: 'breakfast' | 'lunch' | 'dinner';
  rating: number;
  description: string;
  deliveryFee: number;
  deliveryTime: string;
  closedTime: string;
  isOpen: boolean;
  image: string;
  logo: string;
  location: string;
  phone: string;
  menu: MenuItem[];
  offer?: {
    title: string;
    description: string;
    discount?: string;
    badge: string;
    image?: string;
    isActive: boolean;
  };
}

// Mock data for restaurants and their menus
export const restaurants: Restaurant[] = [
  // Pizza Restaurants
  {
    id: 'dominos',
    name: "Domino's Pizza",
    category: 'lunch',
    rating: 4.5,
    description: 'Hot & fresh pizza delivered fast',
    deliveryFee: 0.8,
    deliveryTime: '25-35 min',
    closedTime: '11:00 PM',
    isOpen: true,
    location: 'Manama, Bahrain',
    phone: '+97317123456',
    image: 'https://images.seeklogo.com/logo-png/25/1/dominos-pizza-logo-png_seeklogo-255785.png',
    logo: '/src/assets/dominos-logo.png',
    offer: {
      title: 'Free Delivery',
      description: 'Free delivery on orders over BHD 15',
      badge: '🚚 FREE DELIVERY',
      image: supremePizza,
      isActive: true
    },
    menu: [
      {
        id: 'margherita',
        name: 'Margherita Pizza',
        description: 'Fresh tomato sauce, mozzarella cheese, basil',
        price: 5.50,
        image: margheritaPizza
      },
      {
        id: 'pepperoni',
        name: 'Pepperoni Pizza',
        description: 'Classic pepperoni with mozzarella cheese',
        price: 6.75,
        image: 'https://images.unsplash.com/photo-1628840042765-356cda07504e?w=200&h=150&fit=crop'
      },
      {
        id: 'supreme',
        name: 'Supreme Pizza',
        description: 'Pepperoni, sausage, peppers, onions, mushrooms',
        price: 7.25,
        image: supremePizza
      },
      {
        id: 'bbq-chicken',
        name: 'BBQ Chicken Pizza',
        description: 'Grilled chicken, BBQ sauce, red onions, cilantro',
        price: 6.50,
        image: bbqChickenPizza
      },
      {
        id: 'veggie',
        name: 'Veggie Deluxe',
        description: 'Mushrooms, peppers, onions, tomatoes, olives',
        price: 5.75,
        image: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?w=200&h=150&fit=crop'
      }
    ]
  },
  {
    id: 'pizza-hut',
    name: 'Pizza Hut',
    category: 'lunch',
    rating: 4.2,
    description: 'America\'s favorite pizza since 1958',
    deliveryFee: 0.9,
    deliveryTime: '30-40 min',
    closedTime: '12:00 AM',
    isOpen: true,
    location: 'Seef District, Bahrain',
    phone: '+97317234567',
    image: 'https://cdn.mos.cms.futurecdn.net/AxH8zPoAMccDHmsebjjgvP.jpg',
    logo: 'https://logos-world.net/wp-content/uploads/2020/09/Pizza-Hut-Logo.png',
    menu: [
      {
        id: 'pan-pizza',
        name: 'Original Pan Pizza',
        description: 'Thick crust pizza with premium toppings',
        price: 6.99,
        image: 'https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?w=200&h=150&fit=crop'
      },
      {
        id: 'stuffed-crust',
        name: 'Stuffed Crust Pizza',
        description: 'Pizza with cheese-stuffed crust',
        price: 7.99,
        image: stuffedCrustPizza
      },
      {
        id: 'wings',
        name: 'Buffalo Wings',
        description: 'Spicy buffalo chicken wings with ranch',
        price: 5.99,
        image: 'https://images.unsplash.com/photo-1527477396000-e27163b481c2?w=200&h=150&fit=crop'
      },
      {
        id: 'breadsticks',
        name: 'Cheese Breadsticks',
        description: 'Warm breadsticks with melted cheese',
        price: 3.99,
        image: cheeseBreadsticks
      },
      {
        id: 'pasta',
        name: 'Chicken Alfredo Pasta',
        description: 'Creamy alfredo pasta with grilled chicken',
        price: 6.99,
        image: 'https://images.unsplash.com/photo-1551183053-bf91a1d81141?w=200&h=150&fit=crop'
      }
    ]
  },
  {
    id: 'al-abraj',
    name: "AlAbraj Restaurant",
    category: 'lunch',
    rating: 4.6,
    description: 'Authentic Middle Eastern rice dishes and grills',
    deliveryFee: 0.8,
    deliveryTime: '25-35 min',
    closedTime: '12:00 AM',
    isOpen: true,
    location: 'Seef District, Bahrain',
    phone: '+97317345678',
    image: 'https://www.alabraajgroup.com/media/uploads/general/Al-ABRAAJ-LOGO-03.png',
    logo: 'https://images.unsplash.com/photo-1544537150-6e4ded57c936?w=100&h=100&fit=crop',
    offer: {
      title: 'Mixed Grill Platter',
      description: '25% off mixed grill platters',
      discount: '25%',
      badge: '🍛 25% OFF',
      image: mixedGrillPlatter,
      isActive: true
    },
    menu: [
      {
        id: 'ab-biryani',
        name: 'Chicken Biryani',
        description: 'Fragrant basmati rice with tender chicken, aromatic spices and saffron',
        price: 5.50,
        image: 'https://images.unsplash.com/photo-1512058564366-18510be2db19?w=200&h=150&fit=crop'
      },
      {
        id: 'ab-tikka',
        name: 'Chicken Tikka Grill',
        description: 'Marinated chicken pieces grilled to perfection with mint chutney',
        price: 5.75,
        image: 'https://images.unsplash.com/photo-1599487488170-d11ec9c172f0?w=200&h=150&fit=crop'
      },
      {
        id: 'ab-seekh',
        name: 'Seekh Kebab Grill',
        description: 'Spiced minced meat skewers grilled over charcoal with fresh naan',
        price: 5.25,
        image: 'https://images.unsplash.com/photo-1529692236671-f1f6cf9683ba?w=200&h=150&fit=crop'
      },
      {
        id: 'ab-mansaf',
        name: 'Mansaf Rice Bowl',
        description: 'Lamb cooked in fermented yogurt sauce over fragrant rice with nuts',
        price: 6.00,
        image: 'https://images.unsplash.com/photo-1574894709920-11b28e7367e3?w=200&h=150&fit=crop'
      },
      {
        id: 'ab-mixed-grill',
        name: 'Mixed Grill Platter',
        description: 'Assorted grilled meats: chicken, lamb, and kofta with rice and salad',
        price: 6.00,
        image: 'https://images.unsplash.com/photo-1544025162-d76694265947?w=200&h=150&fit=crop'
      }
    ]
  },
  
  // Burger Restaurants
  {
    id: 'mcdonalds',
    name: "McDonald's",
    category: 'dinner',
    rating: 4.3,
    description: 'Fast food favorites and McCafé',
    deliveryFee: 1.0,
    deliveryTime: '15-25 min',
    closedTime: '2:00 AM',
    isOpen: true,
    location: 'City Centre Bahrain',
    phone: '+97317456789',
    image: 'https://logos-world.net/wp-content/uploads/2020/04/McDonalds-Logo.png',
    logo: mcdonaldsLogo,
    offer: {
      title: '20% Off Burgers',
      description: '20% off all burger meals',
      discount: '20%',
      badge: '🍔 20% OFF',
      image: bigMacMeal,
      isActive: true
    },
    menu: [
      {
        id: 'big-mac-meal',
        name: 'Big Mac Meal',
        description: 'Big Mac burger with fries and drink',
        price: 4.75,
        image: bigMacMeal
      },
      {
        id: 'quarter-pounder-meal',
        name: 'Quarter Pounder Meal',
        description: 'Quarter Pounder with fries and drink',
        price: 4.95,
        image: quarterPounderMeal
      },
      {
        id: 'mcnuggets-meal',
        name: 'McNuggets Meal',
        description: '10 piece McNuggets with fries and drink',
        price: 4.25,
        image: mcnuggetsMeal
      },
      {
        id: 'mcchicken-sandwich',
        name: 'McChicken Sandwich',
        description: 'Crispy chicken sandwich with lettuce and mayo',
        price: 2.75,
        image: mcchickenSandwich
      },
      {
        id: 'filet-o-fish',
        name: 'Filet-O-Fish',
        description: 'Fish sandwich with tartar sauce',
        price: 2.50,
        image: filetOFish
      }
    ]
  },
  {
    id: 'hardees',
    name: "Hardee's",
    category: 'dinner',
    rating: 4.1,
    description: 'Charbroiled burgers made to order',
    deliveryFee: 0.8,
    deliveryTime: '20-30 min',
    closedTime: '1:00 AM',
    isOpen: true,
    location: 'Juffair, Bahrain',
    phone: '+97317567890',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQ3AZIBqT24dS-nHtCr2f5hpRzMYen2Nn_xyA&s',
    logo: 'https://logos-world.net/wp-content/uploads/2020/09/Hardees-Logo.png',
    menu: [
      {
        id: 'thickburger-meal',
        name: 'Thickburger Meal',
        description: 'Charbroiled Thickburger with fries and drink',
        price: 4.50,
        image: thickburgerMeal
      },
      {
        id: 'monster-meal',
        name: 'Monster Meal',
        description: 'Monster Thickburger with fries and drink',
        price: 4.95,
        image: monsterMeal
      },
      {
        id: 'chicken-tenders-meal',
        name: 'Chicken Tenders Meal',
        description: 'Hand-breaded tenders with fries and drink',
        price: 4.25,
        image: chickenTendersMeal
      },
      {
        id: 'chicken-sandwich',
        name: 'Chicken Sandwich',
        description: 'Hand-breaded chicken with mayo and pickles',
        price: 2.75,
        image: chickenSandwich
      },
      {
        id: 'fish-sandwich',
        name: 'Fish Sandwich',
        description: 'Crispy fish fillet with tartar sauce',
        price: 2.50,
        image: fishSandwich
      }
    ]
  },
  {
    id: 'kfc',
    name: 'KFC',
    category: 'dinner',
    rating: 4.4,
    description: "Finger lickin' good chicken",
    deliveryFee: 0.9,
    deliveryTime: '20-30 min',
    closedTime: '11:00 PM',
    isOpen: true,
    location: 'The Avenues, Bahrain',
    phone: '+97317678901',
    image: 'https://logos-world.net/wp-content/uploads/2020/04/KFC-Logo.png',
    logo: 'https://logos-world.net/wp-content/uploads/2020/09/KFC-Logo.png',
    menu: [
      {
        id: 'zinger-meal',
        name: 'Zinger Meal',
        description: 'Spicy chicken burger with fries and drink',
        price: 4.50,
        image: zingerMeal
      },
      {
        id: 'chicken-meal',
        name: 'Original Recipe Meal',
        description: '2 pieces chicken with fries and coleslaw',
        price: 4.25,
        image: originalRecipeMeal
      },
      {
        id: 'family-feast',
        name: 'Family Feast',
        description: '8 pieces chicken with large sides',
        price: 4.95,
        image: familyFeast
      },
      {
        id: 'zinger-sandwich',
        name: 'Zinger Sandwich',
        description: 'Spicy chicken fillet sandwich',
        price: 2.50,
        image: zingerSandwich
      },
      {
        id: 'chicken-sandwich',
        name: 'Chicken Fillet Sandwich',
        description: 'Crispy chicken fillet with lettuce and mayo',
        price: 2.25,
        image: kfcChickenSandwich
      }
    ]
  },

  // Coffee Restaurants  
  {
    id: 'starbucks',
    name: 'Starbucks',
    category: 'breakfast',
    rating: 4.6,
    description: 'Premium coffee and handcrafted beverages',
    deliveryFee: 0.9,
    deliveryTime: '10-20 min',
    closedTime: '10:00 PM',
    isOpen: true,
    location: 'Bahrain Bay, Bahrain',
    phone: '+97317789012',
    image: 'https://upload.wikimedia.org/wikipedia/sco/thumb/d/d3/Starbucks_Corporation_Logo_2011.svg/2034px-Starbucks_Corporation_Logo_2011.svg.png',
    logo: 'https://logos-world.net/wp-content/uploads/2020/09/Starbucks-Logo.png',
    menu: [
      {
        id: 'cappuccino',
        name: 'Cappuccino',
        description: 'Espresso with steamed milk and foam',
        price: 3.25,
        image: cappuccino
      },
      {
        id: 'latte',
        name: 'Caffè Latte',
        description: 'Espresso with steamed milk',
        price: 3.50,
        image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=200&h=150&fit=crop'
      },
      {
        id: 'americano',
        name: 'Caffè Americano',
        description: 'Espresso shots with hot water',
        price: 2.50,
        image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=200&h=150&fit=crop'
      },
      {
        id: 'croissant',
        name: 'Butter Croissant',
        description: 'Flaky, buttery French pastry',
        price: 2.25,
        image: croissant
      },
      {
        id: 'avocado-toast',
        name: 'Avocado Toast',
        description: 'Fresh avocado on sourdough with cherry tomatoes',
        price: 4.50,
        image: avocadoToast
      }
    ]
  },
  {
    id: 'caribou',
    name: 'Caribou Coffee',
    category: 'breakfast',
    rating: 4.4,
    description: 'Life is short. Stay awake for it.',
    deliveryFee: 0.8,
    deliveryTime: '15-25 min',
    closedTime: '9:00 PM',
    isOpen: true,
    location: 'Riffa, Bahrain',
    phone: '+97317890123',
    image: 'https://upload.wikimedia.org/wikipedia/en/f/ff/Caribou1.svg',
    logo: 'https://logos-world.net/wp-content/uploads/2020/09/Caribou-Coffee-Logo.png',
    menu: [
      {
        id: 'vanilla-latte',
        name: 'Vanilla Latte',
        description: 'Espresso with steamed milk and vanilla syrup',
        price: 3.50,
        image: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=200&h=150&fit=crop'
      },
      {
        id: 'mocha',
        name: 'Chocolate Mocha',
        description: 'Rich chocolate and espresso with steamed milk',
        price: 3.75,
        image: chocolateMocha
      },
      {
        id: 'cold-brew',
        name: 'Cold Brew Coffee',
        description: 'Smooth, slow-steeped cold brew',
        price: 2.75,
        image: 'https://images.unsplash.com/photo-1517701604599-bb29b565090c?w=200&h=150&fit=crop'
      },
      {
        id: 'bagel',
        name: 'Bagel with Cream Cheese',
        description: 'Fresh bagel with cream cheese',
        price: 2.50,
        image: 'https://images.unsplash.com/photo-1509440159596-0249088772ff?w=200&h=150&fit=crop'
      },
      {
        id: 'breakfast-sandwich',
        name: 'Breakfast Sandwich',
        description: 'Egg, cheese and bacon on English muffin',
        price: 4.25,
        image: 'https://images.unsplash.com/photo-1481070555726-e2fe8357725c?w=200&h=150&fit=crop'
      }
    ]
  },
  {
    id: 'dose-cafe',
    name: 'Dose Cafe',
    category: 'breakfast',
    rating: 4.7,
    description: 'Local specialty coffee and artisan pastries',
    deliveryFee: 0.7,
    deliveryTime: '12-22 min',
    closedTime: '8:00 PM',
    isOpen: true,
    location: 'Muharraq, Bahrain',
    phone: '+97317901234',
    image: 'https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQp6oO83AHuFxJuJpoPnOf_b5TiaBW8lsVPoA&s',
    logo: 'https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=100&h=100&fit=crop',
    offer: {
      title: 'Breakfast Special',
      description: '30% off all breakfast items',
      discount: '30%',
      badge: '🍳 30% OFF',
      image: breakfastSpecial,
      isActive: true
    },
    menu: [
      {
        id: 'signature-blend',
        name: 'Dose Signature Blend',
        description: 'House special coffee blend with rich flavor',
        price: 2.95,
        image: 'https://images.unsplash.com/photo-1514432324607-a09d9b4aefdd?w=200&h=150&fit=crop'
      },
      {
        id: 'arabic-coffee',
        name: 'Traditional Arabic Coffee',
        description: 'Authentic Arabic coffee with cardamom',
        price: 2.25,
        image: arabicCoffee
      },
      {
        id: 'iced-caramel',
        name: 'Iced Caramel Macchiato',
        description: 'Iced espresso with caramel and vanilla',
        price: 3.75,
        image: 'https://images.unsplash.com/photo-1572490122747-3968b75cc699?w=200&h=150&fit=crop'
      },
      {
        id: 'baklava',
        name: 'Fresh Baklava',
        description: 'Traditional Middle Eastern pastry with nuts',
        price: 3.50,
        image: freshBaklava
      },
      {
        id: 'shakshuka',
        name: 'Shakshuka',
        description: 'Eggs poached in spiced tomato sauce with bread',
        price: 4.75,
        image: shakshuka
      }
    ]
  }
];

export const categories = [
  {
    id: 'breakfast',
    name: 'Breakfast',
    icon: '🍳',
    image: breakfastImage,
    restaurants: restaurants.filter(r => r.category === 'breakfast')
  },
  {
    id: 'lunch', 
    name: 'Lunch',
    icon: '🍕',
    image: lunchImage,
    restaurants: restaurants.filter(r => r.category === 'lunch')
  },
  {
    id: 'dinner',
    name: 'Dinner',
    icon: '🍔',
    image: dinnerImage,
    restaurants: restaurants.filter(r => r.category === 'dinner')
  }
];