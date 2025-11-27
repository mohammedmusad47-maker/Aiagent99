import { useEffect, useRef } from 'react';
import { useCart } from '@/contexts/CartContext';
import { restaurants } from '@/data/restaurants';
import { toast } from '@/hooks/use-toast';

interface Message {
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

export const useAIOrderDetection = (conversationText: string, messages: Message[] = []) => {
  const { addItem, clearCart } = useCart();
  const lastAIMessageRef = useRef<string>('');
  const awaitingConfirmationRef = useRef<boolean>(false);
  const pendingOrderSummaryRef = useRef<string>('');

  useEffect(() => {
    if (messages.length === 0) return;

    // Get the last AI message
    const lastAIMessage = messages.filter(m => m.role === 'assistant').pop();
    const lastUserMessage = messages.filter(m => m.role === 'user').pop();

    // Check if AI sent final confirmation
    if (lastAIMessage && lastAIMessage.content !== lastAIMessageRef.current) {
      lastAIMessageRef.current = lastAIMessage.content;

      // Check for final confirmation pattern: "Final confirmation: {{order_summary}}. Shall I place it in your cart?"
      const confirmationMatch = lastAIMessage.content.match(/final confirmation:\s*(.+?)\.\s*shall i place it in your cart\??/i);
      
      if (confirmationMatch) {
        const orderSummary = confirmationMatch[1].trim();
        console.log('✅ Final confirmation detected:', orderSummary);
        awaitingConfirmationRef.current = true;
        pendingOrderSummaryRef.current = orderSummary;
        return;
      }
    }

    // Check for user confirmation
    if (awaitingConfirmationRef.current && lastUserMessage) {
      const userResponse = lastUserMessage.content.toLowerCase().trim();
      const positiveConfirmations = ['yes', 'yeah', 'yes please', 'confirm', 'go ahead', 'okay', 'ok', 'sure'];
      const negativeResponses = ['no', 'cancel', 'stop', 'nope', 'don\'t'];

      // Check for negative response
      if (negativeResponses.some(word => userResponse.includes(word))) {
        console.log('❌ User declined order');
        awaitingConfirmationRef.current = false;
        pendingOrderSummaryRef.current = '';
        return;
      }

      // Check for positive confirmation
      if (positiveConfirmations.some(word => userResponse === word || userResponse.includes(word))) {
        console.log('✅ User confirmed order - processing cart update');
        processOrderSummary(pendingOrderSummaryRef.current);
        awaitingConfirmationRef.current = false;
        pendingOrderSummaryRef.current = '';
      }
    }
  }, [messages]);

  const processOrderSummary = (orderSummary: string) => {
    console.log('🛒 Processing order summary:', orderSummary);
    
    // Clear the cart first
    clearCart();
    console.log('🗑️ Cart cleared');

    // Parse the order summary to extract items
    const items = parseOrderSummary(orderSummary);
    
    if (items.length === 0) {
      console.log('⚠️ No items found in order summary');
      toast({
        title: 'Order Error',
        description: 'Could not parse items from order summary',
        variant: 'destructive',
      });
      return;
    }

    // Add all items to cart with their quantities
    items.forEach(item => {
      console.log('➕ Adding to cart:', item.menuItemName, 'x', item.quantity);
      // Add item the correct number of times based on quantity
      for (let i = 0; i < item.quantity; i++) {
        addItem({
          id: item.menuItemId,
          name: item.menuItemName,
          price: item.price,
          image: item.image,
          restaurant: item.restaurant,
          specialInstructions: item.specialInstructions,
        });
      }
    });

    toast({
      title: 'Order Added!',
      description: `${items.length} item(s) added to your cart`,
    });
  };

  const parseOrderSummary = (summary: string): Array<{
    menuItemId: string;
    menuItemName: string;
    quantity: number;
    restaurant: string;
    price: number;
    image: string;
    specialInstructions?: string;
  }> => {
    const items: Array<{
      menuItemId: string;
      menuItemName: string;
      quantity: number;
      restaurant: string;
      price: number;
      image: string;
      specialInstructions?: string;
    }> = [];

    // Convert word numbers to digits
    const wordToNumber: { [key: string]: number } = {
      'one': 1, 'two': 2, 'three': 3, 'four': 4, 'five': 5,
      'six': 6, 'seven': 7, 'eight': 8, 'nine': 9, 'ten': 10
    };

    // Parse format like: "2 Big Mac Meals from McDonald's with no pickles, 1 Zinger Meal from KFC"
    // Also supports: "three Chicken Biryani with instructions: Spicy"
    // Split on both commas and " and " to handle different formats
    const itemPatterns = summary.split(/(?:,\s*|\s+and\s+)(?=(?:one|two|three|four|five|six|seven|eight|nine|ten|\d+)\s+)/i);
    
    itemPatterns.forEach(pattern => {
      const patternTrimmed = pattern.trim();
      
      // Extract quantity (number or word)
      const numericQuantityMatch = patternTrimmed.match(/^(\d+)\s+/);
      const wordQuantityMatch = patternTrimmed.match(/^(one|two|three|four|five|six|seven|eight|nine|ten)\s+/i);
      
      let quantity = 1;
      let remainingPattern = patternTrimmed;
      
      if (numericQuantityMatch) {
        quantity = parseInt(numericQuantityMatch[1]);
        remainingPattern = patternTrimmed.slice(numericQuantityMatch[0].length);
      } else if (wordQuantityMatch) {
        quantity = wordToNumber[wordQuantityMatch[1].toLowerCase()] || 1;
        remainingPattern = patternTrimmed.slice(wordQuantityMatch[0].length);
      }
      
      // Extract restaurant name (if "from [restaurant]" is present)
      const fromMatch = remainingPattern.match(/from\s+([^,]+?)(?:\s+with|\s*$)/i);
      const restaurantName = fromMatch ? fromMatch[1].trim() : null;
      
      // Extract special instructions - handle multiple formats
      let specialInstructions: string | undefined = undefined;

      // Normalize for matching
      const lowerPattern = remainingPattern.toLowerCase();

      // 1) Prefer explicit negative/positive phrases first
      const withoutMatches = Array.from(lowerPattern.matchAll(/\b(?:without|no)\s+([a-z\s-]+?)(?=(?:\s+and\s+|,|\s+from\s+|$))/gi));
      const withMatches = Array.from(lowerPattern.matchAll(/\bwith\s+(?!out\b)([a-z\s-]+?)(?=(?:\s+and\s+|,|\s+from\s+|$))/gi));

      const instructions: string[] = [];
      if (withoutMatches.length) {
        instructions.push(...withoutMatches.map((m) => `without ${m[1].trim()}`));
      }
      if (withMatches.length) {
        instructions.push(...withMatches.map((m) => `with ${m[1].trim()}`));
      }

      if (instructions.length) {
        specialInstructions = instructions.join(', ');
        console.log('📝 Extracted structured instructions:', specialInstructions);
      } else {
        // 2) Fallback to keyword detection but avoid false positives like "without spicy"
        const instructionKeywords = [
          'without cheese', 'without pickles', 'without onions', 'without sauce', 'without mayo',
          'no pickles', 'no onions', 'no sauce', 'no ice', 'no sugar', 'no cheese', 'no mayo',
          'extra spicy', 'extra cheese', 'extra hot', 'extra ice',
          'well done', 'sugar free', 'spicy', 'mild', 'rare', 'medium', 'hot'
        ];

        for (const keyword of instructionKeywords) {
          if (!lowerPattern.includes(keyword)) continue;
          // Skip single-word heat keywords if negated in text
          const singleWordHeat = ['spicy', 'hot', 'medium', 'mild'];
          if (singleWordHeat.includes(keyword) && /\b(?:without|no)\s+spicy\b/i.test(lowerPattern)) {
            continue;
          }
          specialInstructions = keyword;
          console.log('📝 Detected special instruction keyword:', specialInstructions);
          break;
        }

        // 3) As last resort, try generic structured patterns (e.g., "with instructions: spicy")
        if (!specialInstructions) {
          const instructionPatterns = [
            /with\s+instructions?:\s*(.+?)(?:\s+from\s+|\s*$)/i,  // "with instructions: spicy"
            /,\s*(.+?)(?:\s+from\s+|\s*$)/i,                       // ", spicy" or ", extra spicy"
          ];

          for (const pattern of instructionPatterns) {
            const match = remainingPattern.match(pattern);
            if (match && match[1] && !match[1].toLowerCase().includes('from')) {
              let extracted = match[1].trim();
              extracted = extracted.replace(/\bno\s+/gi, 'without '); // normalize "no" -> "without"
              specialInstructions = extracted;
              console.log('📝 Extracted special instructions (pattern match):', specialInstructions);
              break;
            }
          }
        }
      }
      
      // Extract item name
      let itemName = remainingPattern;
      
      // Remove "from [restaurant]" part if present
      if (fromMatch) {
        itemName = remainingPattern.replace(/\s+from\s+.+$/i, '');
      }
      
      // Remove "with..." part
      itemName = itemName.replace(/\s+with\s+.+$/i, '').trim();
      
      // Remove special instruction keywords if they were detected
      if (specialInstructions) {
        const keywordRegex = new RegExp(`\\s*\\b${specialInstructions.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}\\b\\s*`, 'gi');
        itemName = itemName.replace(keywordRegex, ' ').trim();
      }
      
      if (!itemName) {
        console.log('⚠️ Could not extract item name from:', patternTrimmed);
        return;
      }
      
      console.log(`🔍 Searching for item: "${itemName}", quantity: ${quantity}, restaurant: ${restaurantName || 'any'}`);
      
      // Find matching menu item and restaurant
      let foundItem = false;
      restaurants.forEach(restaurant => {
        // If restaurant name is specified, only search in that restaurant
        if (restaurantName && !restaurant.name.toLowerCase().includes(restaurantName.toLowerCase())) {
          return;
        }
        
        restaurant.menu.forEach(menuItem => {
          // Fuzzy match: check if item name contains menu item name or vice versa
          const itemNameLower = itemName.toLowerCase();
          const menuItemNameLower = menuItem.name.toLowerCase();
          
          if (menuItemNameLower.includes(itemNameLower) || 
              itemNameLower.includes(menuItemNameLower)) {
            console.log(`✅ Found match: ${menuItem.name} in ${restaurant.name} (quantity: ${quantity})`);
            // Add item once with the correct quantity
            items.push({
              menuItemId: menuItem.id,
              menuItemName: menuItem.name,
              quantity: quantity,
              restaurant: restaurant.name,
              price: menuItem.price,
              image: menuItem.image,
              specialInstructions,
            });
            foundItem = true;
          }
        });
      });

      if (!foundItem) {
        console.log('⚠️ Could not find menu item for:', itemName);
      }
    });

    return items;
  };

  const clearDetectedOrders = () => {
    awaitingConfirmationRef.current = false;
    pendingOrderSummaryRef.current = '';
    lastAIMessageRef.current = '';
  };

  return { clearDetectedOrders };
};
