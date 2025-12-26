import React from "react";

const productData = [
  { id: 1, name: "Apple MacBook Pro 16", color: "Space Gray", category: "Laptop", price: 2499 },
  { id: 2, name: "Dell XPS 15", color: "Silver", category: "Laptop", price: 1999 },
  { id: 3, name: "HP Spectre x360", color: "Nightfall Black", category: "Laptop", price: 1899 },
  { id: 4, name: "Asus ROG Zephyrus", color: "Black", category: "Gaming Laptop", price: 2199 },
  { id: 5, name: "Lenovo ThinkPad X1", color: "Matte Black", category: "Business Laptop", price: 1799 },
  { id: 6, name: "Microsoft Surface Pro 9", color: "Platinum", category: "2-in-1 Laptop", price: 1599 },
  { id: 7, name: "iPad Pro 12.9", color: "Silver", category: "Tablet", price: 1299 },
  { id: 8, name: "Samsung Galaxy Tab S9", color: "Graphite", category: "Tablet", price: 1199 },
  { id: 9, name: "Magic Mouse 2", color: "White", category: "Accessories", price: 99 },
  { id: 10, name: "Apple Keyboard", color: "Silver", category: "Accessories", price: 149 },
  { id: 11, name: "Logitech MX Master 3S", color: "Black", category: "Accessories", price: 129 },
  { id: 12, name: "Sony WH-1000XM5", color: "Black", category: "Headphones", price: 399 },
  { id: 13, name: "Bose QuietComfort 45", color: "White Smoke", category: "Headphones", price: 349 },
  { id: 14, name: "AirPods Pro 2", color: "White", category: "Headphones", price: 249 },
  { id: 15, name: "Samsung Galaxy Watch 6", color: "Graphite", category: "Smartwatch", price: 329 },
  { id: 16, name: "Apple Watch Ultra", color: "Titanium", category: "Smartwatch", price: 799 },
  { id: 17, name: "GoPro Hero 12", color: "Black", category: "Camera", price: 499 },
  { id: 18, name: "Canon EOS R8", color: "Black", category: "Camera", price: 1499 },
  { id: 19, name: "Sony A7 IV", color: "Black", category: "Camera", price: 2499 },
  { id: 20, name: "DJI Mini 4 Pro", color: "Gray", category: "Drone", price: 999 },
];

const ProductTable = () => {
  return (
    <div className="relative overflow-x-auto shadow-lg sm:rounded-2xl border border-gray-700 bg-gray-900 text-white">
      <table className="w-full text-sm text-left">
        <thead className="uppercase text-gray-400 bg-gray-800">
          <tr>
            <th className="px-6 py-3">Product Name</th>
            <th className="px-6 py-3">Color</th>
            <th className="px-6 py-3">Category</th>
            <th className="px-6 py-3">Price</th>
            <th className="px-6 py-3 text-right">Action</th>
          </tr>
        </thead>

        <tbody>
          {productData.map((item, index) => (
            <tr
              key={item.id}
              className={`transition-colors duration-300 ${
                index % 2 === 0 ? "bg-gray-900" : "bg-gray-800"
              } hover:bg-gray-700`}
            >
              <td className="px-6 py-4 font-medium">{item.name}</td>
              <td className="px-6 py-4">{item.color}</td>
              <td className="px-6 py-4">{item.category}</td>
              <td className="px-6 py-4">${item.price}</td>
              <td className="px-6 py-4 text-right">
                <button className="text-blue-400 hover:text-blue-300 font-semibold">
                  Edit
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
};

export default ProductTable;
