import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { restaurants } from '@/data/restaurants';

export const useAINavigationDetection = (conversationText: string) => {
  const navigate = useNavigate();
  const processedTextRef = useRef<string>('');

  useEffect(() => {
    // Only process new text
    if (conversationText === processedTextRef.current || !conversationText) return;
    
    const newText = conversationText.slice(processedTextRef.current.length).toLowerCase();
    console.log('🧭 Analyzing navigation intent:', newText);
    processedTextRef.current = conversationText;

    // Check for restaurant navigation
    restaurants.forEach(restaurant => {
      const restaurantNameLower = restaurant.name.toLowerCase();
      const restaurantWords = restaurantNameLower.split(/[''\s]+/).filter(word => word.length > 2);
      
      // Navigation patterns for restaurants
      const navigationPatterns = [
        `show me ${restaurantNameLower}`,
        `take me to ${restaurantNameLower}`,
        `go to ${restaurantNameLower}`,
        `open ${restaurantNameLower}`,
        `${restaurantNameLower} menu`,
        `see ${restaurantNameLower}`,
        `view ${restaurantNameLower}`,
      ];

      // Also check if key words from the restaurant name are mentioned with navigation intent
      const hasNavigationIntent = 
        navigationPatterns.some(pattern => newText.includes(pattern)) ||
        (
          restaurantWords.some(word => word.length > 3 && newText.includes(word)) &&
          (newText.includes('menu') || newText.includes('show') || newText.includes('take me') || 
           newText.includes('go to') || newText.includes('open') || newText.includes('see'))
        );

      if (hasNavigationIntent) {
        console.log(`✅ Navigating to ${restaurant.name}`);
        navigate(`/restaurant/${restaurant.id}`);
      }
    });

    // Check for general navigation patterns
    const generalNavigations: { [key: string]: string } = {
      'cart': '/cart',
      'basket': '/cart',
      'shopping cart': '/cart',
      'my cart': '/cart',
      'checkout': '/cart',
      
      'home': '/',
      'main page': '/',
      'home page': '/',
      
      'restaurants': '/restaurants',
      'all restaurants': '/restaurants',
      'restaurant list': '/restaurants',
      
      'orders': '/orders',
      'my orders': '/orders',
      'order history': '/orders',
      
      'profile': '/profile',
      'my profile': '/profile',
      'account': '/profile',
    };

    Object.entries(generalNavigations).forEach(([keyword, path]) => {
      const patterns = [
        `show ${keyword}`,
        `show me ${keyword}`,
        `go to ${keyword}`,
        `take me to ${keyword}`,
        `open ${keyword}`,
        `see ${keyword}`,
        `view ${keyword}`,
        `check ${keyword}`,
        `my ${keyword}`,
      ];

      if (patterns.some(pattern => newText.includes(pattern)) || 
          (keyword.length > 4 && newText.includes(keyword) && 
           (newText.includes('show') || newText.includes('go') || newText.includes('take me')))) {
        console.log(`✅ Navigating to ${path}`);
        navigate(path);
      }
    });

    // Category navigation
    const categories = [
      { name: 'breakfast', path: '/category/breakfast' },
      { name: 'lunch', path: '/category/lunch' },
      { name: 'dinner', path: '/category/dinner' },
    ];

    categories.forEach(category => {
      const patterns = [
        `show ${category.name}`,
        `${category.name} options`,
        `${category.name} restaurants`,
        `see ${category.name}`,
        `view ${category.name}`,
      ];

      if (patterns.some(pattern => newText.includes(pattern))) {
        console.log(`✅ Navigating to ${category.name} category`);
        navigate(category.path);
      }
    });

  }, [conversationText, navigate]);
};
