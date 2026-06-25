import "./Brands.css";

function Brands() {
  const brands = [
    { name: "Samsung", category: "Electronics" },
    { name: "LG", category: "Electronics" },
    { name: "Sony", category: "Electronics" },
    { name: "Panasonic", category: "Electronics" },
    { name: "Dell", category: "Computers" },
    { name: "HP", category: "Computers" },
    { name: "Lenovo", category: "Computers" },
    { name: "Apple", category: "Computers" },
    { name: "Asus", category: "Computers" },
    { name: "Acer", category: "Computers" },
    { name: "Godrej", category: "Home Appliances" },
    { name: "Whirlpool", category: "Home Appliances" },
    { name: "Voltas", category: "Home Appliances" },
    { name: "Daikin", category: "Home Appliances" },
  ];

  return (
    <section className="brands">
      <h2>Brands We Support</h2>
      <p className="brands-subtitle">Expert service for leading brands</p>

      <div className="brand-container">
        {brands.map((brand, index) => (
          <div key={index} className="brand-card">
            <span className="brand-name">{brand.name}</span>
            <span className="brand-category">{brand.category}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

export default Brands;