
// import "./App.css";

// function App(){
//     return(
//         <>
//         <br/><br/> <br/><br/> <br/><br/> <br/><br/>
//         <div className="contact-container">
//       <h2>Contact Us</h2>
//       <form onSubmit={handleSubmit}  className="contact-form">
//         {/* onSubmit={handleSubmit} */}
//         <label htmlFor="name">Name</label>
//         <input 
//           type="text" 
//           name="name" 
//          placeholder="name"
//          onChange={(e)=> SetName(e.target.value)}
//           required 
//         />

//         <label htmlFor="email">Email</label>
//         <input 
//           type="email" 
//           name="email" 
//           placeholder="email"
//           onChange={(e)=> SetName(e.target.value)}
//         //   value={formData.email} 
//         //   onChange={handleChange} 
//           required 
//         />

//         <label htmlFor="message">Message</label>
//         <textarea 
//           name="message" 
//           placeholder="message"
//           onChange={(e)=> SetName(e.target.value)}
//         //   value={formData.message} 
//         //   onChange={handleChange} 
//           required 
//         ></textarea>

//         <button type="submit" >Send Message</button>
//          {/* type="submit" */}
//       </form>
//     </div>

//         </>
//     )
// }
// export default App;

import { useState } from "react";
import "./App.css";

function App() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");

  const handleSubmit = (e) => {
    e.preventDefault();

    console.log({ name, email, message });

    // yahan fetch bhi laga sakti ho backend ke liye
  };

  return (
    <>
      <div className="contact-container">
        <h2>Contact Us</h2>

        <form onSubmit={handleSubmit} className="contact-form">

          <label>Name</label>
          <input
            type="text"
            placeholder="name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />

          <label>Email</label>
          <input
            type="email"
            placeholder="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
          />

          <label>Message</label>
          <textarea
            placeholder="message"
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            required
          ></textarea>

          <button type="submit">Send Message</button>
        </form>
      </div>
    </>
  );
}

export default App;