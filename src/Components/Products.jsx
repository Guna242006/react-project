import { useEffect, useState } from "react";
import axios from "axios";

export const Products = () => {
  const [product, setProduct] = useState([]);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        const res = await axios.get("http://localhost:5000/products");
        setProduct(res.data);
      } catch (err) {
        console.log(err);
      }
    };

    fetchProducts();
  }, []);
  return (
    <div className="flex gap-5 flex-wrap py-5 justify-center">
      {product.map((item) => (
        <div key={item.id} className="bg-white shadow w-60 p-5 rounded-lg">
          <img src={item.image} className="w-full h-40 object-contain " />
          <div className="pt-10 flex justify-between">
            <button className="bg-green-500 px-3 py-2 rounded-sm ">
              {item.price}
            </button>
            <button className="bg-green-500 px-3 py-2 rounded-sm flex gap-2 ">
              <div>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  width="24"
                  height="24"
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  stroke-width="2"
                  stroke-linecap="round"
                  stroke-linejoin="round"
                  class="lucide lucide-shopping-basket-icon lucide-shopping-basket"
                >
                  <path d="m15 11-1 9" />
                  <path d="m19 11-4-7" />
                  <path d="M2 11h20" />
                  <path d="m3.5 11 1.6 7.4a2 2 0 0 0 2 1.6h9.8a2 2 0 0 0 2-1.6l1.7-7.4" />
                  <path d="M4.5 15.5h15" />
                  <path d="m5 11 4-7" />
                  <path d="m9 11 1 9" />
                </svg>
              </div>
              Add
            </button>
          </div>
        </div>
      ))}
    </div>
  );
};

//   return (

//       <div className="flex gap-5 flex-wrap py-5">
//         {products.map((guna) => (
//           <div key={guna.id} className="bg-white shadow-lg rounded-xl p-4 w-64">
//             <img
//               src={guna.image}
//               className="w-full h-40 object-contain mb-3"
//             />

//             <h1 className="text-sm font-semibold line-clamp-2">{guna.title}</h1>

//             <p className="text-green-600 font-bold mt-2">₹{guna.rating.count}</p>
//           </div>
//         ))}
//       </div>

//   );
// };
