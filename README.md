# DCIT 324 — Assignment 3
## Product Catalogue with Props, State, and Navigation

**Student GitHub username:** `PKasamoah360`

This Expo React Native project implements the requirements in the DCIT 324 Assignment 3 brief:

- Reusable `ProductCard` component receiving image, name, price and rating through props.
- Home/product listing screen using an array of product data and `.map`-style FlatList rendering.
- Bottom tab navigation for Home, Cart and Profile.
- Stack navigation from Home to Product Details.
- Selected product passed to Product Details through route params.
- Quantity selector using React state.
- Add to Cart functionality.
- Cart screen with quantity updates, item removal, subtotal and total.
- Simple, clean styling using flat colours and icons.

### Run the project

```bash
npm install
npx expo start
```

Then open it with Expo Go, an Android emulator, iOS simulator, or the web preview.

### GitHub submission

Create a repository under the GitHub account `PKasamoah360`, upload this project, commit and push it, then use GitHub's **Code → Download ZIP** option for the Sakai submission.

### Reference design

The assignment brief references the ShopEase eCommerce mobile UI kit on Figma. The implementation follows the brief's direction to use the reference for structure, colour and spacing without copying every illustration or decorative detail.

### Important note

Product photos are loaded from public Unsplash image URLs, so the catalogue images require an internet connection when the app runs.
