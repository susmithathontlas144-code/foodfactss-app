import { useParams, useNavigate } from 'react-router-dom'
import { useEffect, useState, useContext } from 'react'
import axios from 'axios'
import { SavedContext } from '../context/SavedContext' // make sure path is correct

function DetailPage() {
  const { barcode } = useParams()
  const navigate = useNavigate()

  const { saved, dispatch } = useContext(SavedContext)

  const [product, setProduct] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchProduct = async () => {
      const res = await axios.get(
        `https://world.openfoodfacts.org/api/v0/product/${barcode}.json`
      )
      setProduct(res.data.product)
      setLoading(false)
    }

    fetchProduct()
  }, [barcode])

  // ✅ check if already saved
  const isSaved = saved.some(p => p.code === barcode)

  if (loading) return <p>Loading...</p>

  return (
    <div>
      <button onClick={() => navigate(-1)}>Back</button>

      <h2>{product.product_name}</h2>
      <p>{product.brands}</p>

      <p>Calories: {product.nutriments?.['energy-kcal_100g']}</p>
      <p>Protein: {product.nutriments?.proteins_100g}</p>

      {/* ✅ Save / Remove button */}
      <button
        onClick={() => {
          if (isSaved) {
            dispatch({ type: 'REMOVE', code: barcode })
          } else {
            dispatch({ type: 'ADD', product })
          }
        }}
      >
        {isSaved ? "Remove" : "Save"}
      </button>
    </div>
  )
}

export default DetailPage