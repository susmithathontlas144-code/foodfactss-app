import FoodList from './components/FoodList'

const fakeProducts = [
  {
    code: "1",
    product_name: "Banana",
    brands: "Nature",
    nutriments: {
      "energy-kcal_100g": 89,
      proteins_100g: 1.1,
      carbohydrates_100g: 23,
      fat_100g: 0.3
    }
  }
]

function App() {
  return <FoodList products={fakeProducts} />
}
