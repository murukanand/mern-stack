
// import { useState } from "react";
// import { useState } from "react";
// import "./App.css";
//  import "./compounts/Home"
//  import Home from "./compounts/Home";
//  import About from "./compounts/About";
//  import Info from "./compounts/Info";
//  import Product from "./compounts/Product";
//  import "./App.css";
//  function App() {
//  return (
//  <div name="website" className="website">
//  <div name="info-box" className="info-box">
//  <p>
//  <img src="https://www.svgrepo.com/show/524807/phone.svg" alt="ph-1" />
//  <span>PH</span> 6547684546
//  </p>
//  <p>
//  <img src="https://www.svgrepo.com/show/522171/mail.svg" alt="mail-i" />
//  <span>MAIL :</span> ruban@gmail.com
//  </p>
//  <div className="icon-group">
//  <img src="https://www.svgrepo.com/show/521654/facebook.svg" alt="fb" />
//  <img src="https://www.svgrepo.com/show/506685/twitter.svg" alt="twitter" />
//  <img src="https://www.svgrepo.com/show/503359/github.svg" alt="gh" />
//  </div>
//  </div>
//  <div name="root" className = "root">
//  <div name="M-bar">
//  <ul>
//  <li>HOME</li>
//  <li>ABOUT</li>
//  <li>SERVICES</li>
//  <li>BLOG</li>
//  <li>CONTACT</li>
//  </ul>
//  </div>
//  </div>q2
//  </div>
//  );
//  }
//  export default App;

//  function App(){
//    return (
//  <>
//  <Home/>
//  <About/>
//  <Info name="murukanand" />
//  <Product name="(t-shirt)" color="(Black)" price="(250rs)" sizes=" sizes(s,m,l,xl,xxl)" />
//  </>
//    );
//  }
//  import { useState } from "react";
//  function App() {
//    const [color, setColor] = useState("black");
//    return (
//      <div style={{ backgroundColor: color,height: "100vh", padding: "50px" }}>
    
//       <h1>My favorite color is {color}!</h1>
//        <button type="button" onClick={() => setColor("Blue")}>Blue</button>
//        <button type="button" onClick={() => setColor("Red")}>Red</button>
//        <button type="button" onClick={() => setColor("Green")}>Green</button>
//      </div>
//    );
//  }
//  import { useState } from "react";
//  function App() {
//    const [showText, setShowText] = useState(false);   
//    return (
//      <div>
//      <input type= {showText ? "text" : "password"} placeholder="Password" />
//      <button onClick={() => setShowText(!showText)}>
//        {showText ? "Hide" : "Show"}
//      </button>
//      </div>
//    );
//  }

// import { useState } from "react";

// function App() {
//   const [name, setName] = useState("");
//   const [gmail, setGmail] = useState("");
//   const [password, setPassword] = useState("");

//   return (
//     <div>
//       <h2>Register</h2>
//       <input
//         type="text"
//         placeholder="Enter your name"
//         value={name}
//         onChange={(event) => setName(event.target.value)}
//       />
//       <input
//         type="email"
//         placeholder="Enter your Gmail ID"
//         value={gmail}
//         onChange={(event) => setGmail(event.target.value)}
//       />
//       <input
//         type="password"
//         placeholder="Enter your password"
//         value={password}
//         onChange={(event) => setPassword(event.target.value)}
//       />
//       <button onClick={() => alert(`Registered: ${name}, ${gmail}`)}>Register</button>
//     </div>
//   );
// }

// export default App;
// import { useState } from "react";
// import "./App.css";

// function App() {
//   const [formData, setFormData] = useState({
//     name: "",
//     email: "",
//     password: "",
//   });
//   const [submittedData, setSubmittedData] = useState(null);

//   const handleChange = (event) => {
//     const { name, value } = event.target;
//     setFormData((current) => ({ ...current, [name]: value }));
//   };

//   const handleSubmit = (event) => {
//     event.preventDefault();
//     setSubmittedData({ name: formData.name, email: formData.email });
//   };

//   return (
//     <main className="register-page">
//       <form className="register-box" onSubmit={handleSubmit}>
//         <h1>Register</h1>

//         <label htmlFor="name">Name</label>
//         <input
//           id="name"
//           name="name"
//           type="text"
//           value={formData.name}
//           onChange={handleChange}
//           required
//         />

//         <label htmlFor="email">Email</label>
//         <input
//           id="email"
//           name="email"
//           type="email"
//           value={formData.email}
//           onChange={handleChange}
//           required
//         />

//         <label htmlFor="password">Password</label>
//         <input
//           id="password"
//           name="password"
//           type="password"
//           value={formData.password}
//           onChange={handleChange}
//           required
//         />

//         <button type="submit">Submit</button>
//       </form>

//       {submittedData && (
//         <section className="submitted-data" aria-live="polite">
//           <h2>Submitted data</h2>
//           <p>Name: {submittedData.name}</p>
//           <p>Email: {submittedData.email}</p>
//         </section>
//       )}
//     </main>
//   );
// }

// export default App;

// function App() {
//   function handleSubmit(event) {
//     event.preventDefault();
//     alert("Form submitted!");
    
//   }
//   return (
//     <form onSubmit={handleSubmit}>
//       <input type="text" placeholder="Enter your name" />
//       <input type="email" placeholder="Enter your email" />
//       <input type="password" placeholder="Enter your password" />
//       <button type="submit">Submit</button>
//     </form>
//   );
// }
// export default App;

// import { useState } from "react";

// function App() {
//   const [products, setProducts] = useState({ "t-shirt": 10, shirt: 10, pant: 10 });
//   const [cart, setCart] = useState({ "t-shirt": 0, shirt: 0, pant: 0 });

//   const addToCart = (product) => {
//     if (products[product] === 0) return;
//     setProducts((current) => ({ ...current, [product]: current[product] - 1 }));
//     setCart((current) => ({ ...current, [product]: current[product] + 1 }));
//   };

//   const removeFromCart = (product) => {
//     if (cart[product] === 0) return;
//     setCart((current) => ({ ...current, [product]: current[product] - 1 }));
//     setProducts((current) => ({ ...current, [product]: current[product] + 1 }));
//   };

//   const cartCount = cart["t-shirt"] + cart.shirt + cart.pant;

//   return (
//     <>
//       <div className="t-shirt">
//         <h2>t shirt: {products["t-shirt"]}</h2>
//         <button onClick={() => addToCart("t-shirt")} disabled={products["t-shirt"] === 0}>Add to cart</button>
//         <button onClick={() => removeFromCart("t-shirt")} disabled={cart["t-shirt"] === 0}>Remove from cart</button>
//       </div>
//       <div className="shirt">
//         <h2>shirt: {products.shirt}</h2>
//         <button onClick={() => addToCart("shirt")} disabled={products.shirt === 0}>Add to cart</button>
//         <button onClick={() => removeFromCart("shirt")} disabled={cart.shirt === 0}>Remove from cart</button>
//       </div>
//       <div className="pant">
//         <h2>pant: {products.pant}</h2>
//         <button onClick={() => addToCart("pant")} disabled={products.pant === 0}>Add to cart</button>
//         <button onClick={() => removeFromCart("pant")} disabled={cart.pant === 0}>Remove from cart</button>
//       </div>

//       <section className="cart-details">
//         <h2>Cart: {cartCount}</h2>
//         <p>t shirt: {cart["t-shirt"]}</p>
//         <p>shirt: {cart.shirt}</p>
//         <p>pant: {cart.pant}</p>
//       </section>
//     </>
//   );
// }

// // export default App;
// import { useState } from "react";

// function App() {
//   const isLoggedIn = false; 
//   if (isLoggedIn) {
//     return <h1>Welcome back!</h1>;
//   } else {
//     return <h1>Please sign up.</h1>;
//   }
// }

// export default App;

// import { useState } from "react";
// function App() {
//   const [mark, setMark] = useState("");
//   const markValue = Number(mark);

//   let result = "Enter your mark";
//   if (mark !== "") {
//     if (markValue >= 90) {
//       result = `Mark: ${markValue} — you are A grade`;
//     } else if (markValue >= 75) {
//       result = `Mark: ${markValue} — you are B grade`;
//     } else if (markValue >= 50) {
//       result = `Mark: ${markValue} — you are C grade`;
//     } else {
//       result = `Mark: ${markValue} — you are fail.`;
//     }
//   }

//   return (
//     <div>
//       <label>
//         Enter mark: {" "}
//         <input
//           type="number"
//           value={mark}
//           onChange={(event) => setMark(event.target.value)}
//         />
//       </label>
//       <h1>{result}</h1>
//     </div>
//   );
// }

// export default App;

// import { useState } from "react";
// function App() {
//   const [purchase, setPurchase] = useState("");
//   const amount = Number(purchase);

//   let discountPercent = 0;
//   let discountLabel = "no discount";
//   if (amount >= 5000) {
//     discountPercent = 20;
//     discountLabel = "20% discount";
//   } else if (amount >= 3000) {
//     discountPercent = 10;
//     discountLabel = "10% discount";
//   } else if (amount >= 1000) {
//     discountPercent = 5;
//     discountLabel = "5% discount";
//   }

//   const discountAmount = amount * discountPercent / 100;

//   return (
//     <div>
//       <label>
//         Purchase amount: {" "}
//         <input
//           type="number"
//           value={purchase}
//           onChange={(event) => setPurchase(event.target.value)}
//         />
//       </label>
//       {purchase !== "" && (
//         <>
//           <h1>Purchase: {amount} — {discountLabel}</h1>
//           <h1>Discount amount: {discountAmount}</h1>
//           <h1>Balance amount: {amount - discountAmount}</h1>
//         </>
//       )}
//     </div>
//   );
// }

// export default App;

// import { useState } from "react";
// function App() {
//   const [password, setPassword] = useState("");
//   const isStrong =
//     password.length >= 8 &&
//     /[A-Z]/.test(password) &&
//     /[a-z]/.test(password) &&
//     /\d/.test(password) &&
//     /[^A-Za-z0-9]/.test(password);

//   return (
//     <div>
//       <label>
//         Enter password: {" "}
//         <input
//           type="password"
//           value={password}
//           onChange={(event) => setPassword(event.target.value)}
//         />
//       </label>
//       {password !== "" && (
//         <h1>{isStrong ? "Strong password" : "Weak password"}</h1>
//       )}
//       <p>Use at least 8 characters, including uppercase and lowercase letters, a number, and a symbol.</p>
//     </div>
//   );
// }

// export default App;

import { BrowserRouter, Routes, Route, Link } from "react-router-dom";
import Home from "./compounts/Home";
import About from "./compounts/About";
import Contact from "./compounts/contact";
import Product from "./compounts/Login";
function App() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/home">Home</Link> <br />
        <Link to="/about">About</Link> <br />
        <Link to="/contact">Contact</Link> <br />
        <Link to="/login">Login</Link> 
      </nav>
      <Routes>
        
        <Route path="/home" element={<Home />} /> 
        <Route path="/about" element={<About />} /> 
        <Route path="/contact" element={<Contact />} /> 
        <Route path="/login" element={<Product />} /> 
      </Routes>
    </BrowserRouter>
  );
}
export default App;