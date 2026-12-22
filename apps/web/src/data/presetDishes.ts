export type DishCategory =
  | 'Starter'
  | 'Punjabi'
  | 'Gujarati'
  | 'Rice'
  | 'Desserts'
  | 'Drinks';

export interface PresetDish {
  id: string;
  categoryName: DishCategory;
  name: string;
  description: string;
  defaultPriceRupees: number;
  dietaryType: 'VEG' | 'NON_VEG';
}

export const PRESET_DISHES: PresetDish[] = [
  // Starter
  { id: 'st-1', categoryName: 'Starter', name: 'Paneer Tikka', description: 'Made with paneer cubes, bell peppers, onions, yogurt & tandoori spices', defaultPriceRupees: 280, dietaryType: 'VEG' },
  { id: 'st-2', categoryName: 'Starter', name: 'Crispy Corn', description: 'Made with sweet corn kernels, spring onions, capsicum & black pepper', defaultPriceRupees: 210, dietaryType: 'VEG' },
  { id: 'st-3', categoryName: 'Starter', name: 'Veg Manchurian Dry', description: 'Made with cabbage, carrots, capsicum, garlic, ginger & soy-chilli sauce', defaultPriceRupees: 220, dietaryType: 'VEG' },
  { id: 'st-4', categoryName: 'Starter', name: 'Hara Bhara Kabab', description: 'Made with spinach, green peas, boiled potatoes, ginger & green chillies', defaultPriceRupees: 240, dietaryType: 'VEG' },
  { id: 'st-5', categoryName: 'Starter', name: 'Chilli Paneer', description: 'Made with crispy paneer, bell peppers, onions, garlic & chilli-soy glaze', defaultPriceRupees: 270, dietaryType: 'VEG' },
  { id: 'st-6', categoryName: 'Starter', name: 'Tomato Soup', description: 'Made with ripe tomatoes, carrots, garlic, fresh cream & herbs', defaultPriceRupees: 140, dietaryType: 'VEG' },
  { id: 'st-7', categoryName: 'Starter', name: 'Chicken Tikka', description: 'Made with boneless chicken, yogurt marinade, ginger-garlic & roasted spices', defaultPriceRupees: 340, dietaryType: 'NON_VEG' },
  { id: 'st-8', categoryName: 'Starter', name: 'Tandoori Chicken (Half)', description: 'Made with bone-in chicken, hung curd, lemon, garlic & smoky tandoori masala', defaultPriceRupees: 360, dietaryType: 'NON_VEG' },
  { id: 'st-9', categoryName: 'Starter', name: 'Chilli Chicken', description: 'Made with diced chicken, capsicum, onions, spring onions & spicy soy sauce', defaultPriceRupees: 320, dietaryType: 'NON_VEG' },

  // Punjabi
  { id: 'pj-1', categoryName: 'Punjabi', name: 'Paneer Butter Masala', description: 'Made with paneer, rich tomato-cashew gravy, butter & kasuri methi', defaultPriceRupees: 310, dietaryType: 'VEG' },
  { id: 'pj-2', categoryName: 'Punjabi', name: 'Kadai Paneer', description: 'Made with paneer, bell peppers, onions, tomatoes & freshly pounded kadai spices', defaultPriceRupees: 300, dietaryType: 'VEG' },
  { id: 'pj-3', categoryName: 'Punjabi', name: 'Dal Makhani', description: 'Made with slow-simmered black urad lentils, rajma, tomatoes, butter & cream', defaultPriceRupees: 260, dietaryType: 'VEG' },
  { id: 'pj-4', categoryName: 'Punjabi', name: 'Palak Paneer', description: 'Made with fresh spinach puree, soft paneer, garlic, ginger & cumin', defaultPriceRupees: 290, dietaryType: 'VEG' },
  { id: 'pj-5', categoryName: 'Punjabi', name: 'Chole Bhature', description: 'Made with spiced chickpeas, onions, tomatoes, ginger & fluffy fried bhature', defaultPriceRupees: 220, dietaryType: 'VEG' },
  { id: 'pj-6', categoryName: 'Punjabi', name: 'Butter Naan', description: 'Made with refined flour dough baked in tandoor & brushed with butter', defaultPriceRupees: 60, dietaryType: 'VEG' },
  { id: 'pj-7', categoryName: 'Punjabi', name: 'Garlic Naan', description: 'Made with tandoor-baked naan topped with chopped garlic, coriander & butter', defaultPriceRupees: 75, dietaryType: 'VEG' },
  { id: 'pj-8', categoryName: 'Punjabi', name: 'Butter Chicken', description: 'Made with tandoori chicken simmered in creamy tomato-butter makhani gravy', defaultPriceRupees: 380, dietaryType: 'NON_VEG' },
  { id: 'pj-9', categoryName: 'Punjabi', name: 'Chicken Tikka Masala', description: 'Made with roasted chicken tikka, onion-tomato gravy, cream & aromatic spices', defaultPriceRupees: 360, dietaryType: 'NON_VEG' },
  { id: 'pj-10', categoryName: 'Punjabi', name: 'Mutton Rogan Josh', description: 'Made with tender mutton, caramelized onions, yogurt & Kashmiri spices', defaultPriceRupees: 460, dietaryType: 'NON_VEG' },

  // Gujarati
  { id: 'gj-1', categoryName: 'Gujarati', name: 'Undhiyu', description: 'Made with purple yam, surti papdi, brinjal, raw banana, fenugreek muthiya & spices', defaultPriceRupees: 260, dietaryType: 'VEG' },
  { id: 'gj-2', categoryName: 'Gujarati', name: 'Sev Tameta Nu Shaak', description: 'Made with tangy tomatoes, crispy gram-flour sev, mustard seeds & curry leaves', defaultPriceRupees: 180, dietaryType: 'VEG' },
  { id: 'gj-3', categoryName: 'Gujarati', name: 'Ringan No Oro', description: 'Made with roasted smoky brinjal (eggplant), green garlic, tomatoes & peas', defaultPriceRupees: 190, dietaryType: 'VEG' },
  { id: 'gj-4', categoryName: 'Gujarati', name: 'Gujarati Dal', description: 'Made with toor dal, tomatoes, kokum, jaggery, peanuts & curry leaves', defaultPriceRupees: 150, dietaryType: 'VEG' },
  { id: 'gj-5', categoryName: 'Gujarati', name: 'Gujarati Kadhi', description: 'Made with sour curd, gram flour, ginger, green chillies & cumin tempering', defaultPriceRupees: 150, dietaryType: 'VEG' },
  { id: 'gj-6', categoryName: 'Gujarati', name: 'Khaman Dhokla', description: 'Made with steamed gram flour, mustard seeds, curry leaves & green chillies', defaultPriceRupees: 120, dietaryType: 'VEG' },
  { id: 'gj-7', categoryName: 'Gujarati', name: 'Thepla (3 pcs)', description: 'Made with whole wheat flour, fresh fenugreek leaves (methi), yogurt & spices', defaultPriceRupees: 90, dietaryType: 'VEG' },
  { id: 'gj-8', categoryName: 'Gujarati', name: 'Rotli (Ghee)', description: 'Made with soft whole wheat flatbread brushed with pure ghee', defaultPriceRupees: 30, dietaryType: 'VEG' },
  { id: 'gj-9', categoryName: 'Gujarati', name: 'Farsan Patra', description: 'Made with colocasia (arbi) leaves, spiced gram flour paste, sesame & coconut', defaultPriceRupees: 130, dietaryType: 'VEG' },

  // Rice
  { id: 'rc-1', categoryName: 'Rice', name: 'Jeera Rice', description: 'Made with aged basmati rice tempered with roasted cumin seeds & ghee', defaultPriceRupees: 180, dietaryType: 'VEG' },
  { id: 'rc-2', categoryName: 'Rice', name: 'Steamed Basmati Rice', description: 'Made with long-grain fragrant steamed basmati rice', defaultPriceRupees: 140, dietaryType: 'VEG' },
  { id: 'rc-3', categoryName: 'Rice', name: 'Veg Pulao', description: 'Made with basmati rice, green peas, carrots, beans, potatoes & whole spices', defaultPriceRupees: 210, dietaryType: 'VEG' },
  { id: 'rc-4', categoryName: 'Rice', name: 'Veg Dum Biryani', description: 'Made with basmati rice, mixed vegetables, mint, saffron & caramelized onions', defaultPriceRupees: 260, dietaryType: 'VEG' },
  { id: 'rc-5', categoryName: 'Rice', name: 'Khichdi Kadhi', description: 'Made with rice, moong dal, turmeric, ghee served with spiced yogurt kadhi', defaultPriceRupees: 190, dietaryType: 'VEG' },
  { id: 'rc-6', categoryName: 'Rice', name: 'Chicken Dum Biryani', description: 'Made with basmati rice, marinated chicken, saffron, mint & fried onions', defaultPriceRupees: 340, dietaryType: 'NON_VEG' },
  { id: 'rc-7', categoryName: 'Rice', name: 'Mutton Biryani', description: 'Made with basmati rice, slow-cooked spiced mutton, saffron & aromatic herbs', defaultPriceRupees: 420, dietaryType: 'NON_VEG' },

  // Desserts
  { id: 'ds-1', categoryName: 'Desserts', name: 'Gulab Jamun (2 pcs)', description: 'Made with khoya (milk solids), cardamom & warm rose-scented sugar syrup', defaultPriceRupees: 100, dietaryType: 'VEG' },
  { id: 'ds-2', categoryName: 'Desserts', name: 'Rasmalai', description: 'Made with soft paneer patties soaked in saffron & pistachio-flavored milk', defaultPriceRupees: 130, dietaryType: 'VEG' },
  { id: 'ds-3', categoryName: 'Desserts', name: 'Moong Dal Halwa', description: 'Made with roasted yellow moong dal, pure ghee, milk, cardamom & dry fruits', defaultPriceRupees: 160, dietaryType: 'VEG' },
  { id: 'ds-4', categoryName: 'Desserts', name: 'Kesar Shrikhand', description: 'Made with strained creamy yogurt, saffron strands, cardamom & nuts', defaultPriceRupees: 120, dietaryType: 'VEG' },
  { id: 'ds-5', categoryName: 'Desserts', name: 'Vanilla Ice Cream', description: 'Made with fresh cream, milk & natural vanilla bean flavor', defaultPriceRupees: 90, dietaryType: 'VEG' },

  // Drinks
  { id: 'dr-1', categoryName: 'Drinks', name: 'Masala Chaas (Buttermilk)', description: 'Made with churned curd, roasted cumin, coriander, ginger & black salt', defaultPriceRupees: 60, dietaryType: 'VEG' },
  { id: 'dr-2', categoryName: 'Drinks', name: 'Sweet Lassi', description: 'Made with thick creamy yogurt, sugar & a hint of cardamom', defaultPriceRupees: 110, dietaryType: 'VEG' },
  { id: 'dr-3', categoryName: 'Drinks', name: 'Masala Chai', description: 'Made with Assam tea leaves, milk, fresh ginger, cardamom & tea spices', defaultPriceRupees: 50, dietaryType: 'VEG' },
  { id: 'dr-4', categoryName: 'Drinks', name: 'Cold Coffee', description: 'Made with espresso coffee, chilled milk, sugar & ice cream', defaultPriceRupees: 150, dietaryType: 'VEG' },
  { id: 'dr-5', categoryName: 'Drinks', name: 'Fresh Lime Soda', description: 'Made with fresh lemon juice, sparkling soda, sugar & black salt', defaultPriceRupees: 90, dietaryType: 'VEG' },
  { id: 'dr-6', categoryName: 'Drinks', name: 'Mineral Water', description: 'Sealed 1L packaged drinking water bottle', defaultPriceRupees: 30, dietaryType: 'VEG' },
];
