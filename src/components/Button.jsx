import React from "react";
import fig1 from "../assets/images/button2.png";
import fig2 from "../assets/images/button3.jpg";
import fig3 from "../assets/images/applewatch.jpg";
import fig4 from "../assets/images/airpods.png";
import fig5 from "../assets/images/macbook.jpeg";
import fig6 from "../assets/images/iphone.jpg";

const cardData = [
  {
    title: "Using them together sets them apart",
    description:
      "Apple devices work together so seamlessly, it almost feels like magic.",
    bg: "bg-gray-50 text-black",
    buttons: [{ text: "Learn more", style: "filled" }],
    img: fig1,
  },
  {
    title: "iPad Pro",
    description: "Advanced AI performance and game-changing capabilities.",
    bg: "bg-black text-white",
    buttons: [
      { text: "Learn more", style: "filled" },
      { text: "Buy", style: "outline" },
    ],
    img: fig2,
  },
  {
    title: "WATCH SERIES 11",
    description: "The ultimate watch for a healthy life.",
    bg: "bg-gray-50 text-black",
    buttons: [
      { text: "Learn more", style: "filled" },
      { text: "Buy", style: "outline" },
    ],
    img: fig3,
  },
  {
    title: "AirPods Pro 3",
    description: "The world's best in-ear Active Noise Cancellation.",
    bg: "bg-gray-100 text-black",
    buttons: [
      { text: "Learn more", style: "filled" },
      { text: "Buy", style: "outline" },
    ],
    img: fig4,
  },
  {
    title: "MacBook Air",
    description: "Sky blue colour. Sky high performance with M4.",
    bg: "bg-blue-50 text-black",
    buttons: [
      { text: "Learn more", style: "filled" },
      { text: "Buy", style: "outline" },
    ],
    img: fig5,
  },
  {
    title: "Trade In",
    description: "Upgrade and save. It's that easy.",
    bg: "bg-black text-white",
    buttons: [{ text: "Get your estimate", style: "filled" }],
    img: fig6,
  },
];

const Button = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 p-5">
      {cardData.map((item, index) => (
        <div
          key={index}
          className={`text-center mt-2 p-5 rounded-lg ${item.bg}`}
        >
          <h1 className="text-3xl font-semibold pt-6">{item.title}</h1>
          <p className="text-lg font-normal">{item.description}</p>

          <div className="flex flex-row justify-center items-center gap-3 flex-wrap">
            {item.buttons.map((btn, i) => (
              <button
                key={i}
                className={`rounded-full px-3 py-1 mt-4 ${
                  btn.style === "filled"
                    ? "bg-blue-500 hover:bg-blue-400 text-white"
                    : "border border-blue-700 hover:bg-blue-400 hover:text-white"
                }`}
              >
                {btn.text}
              </button>
            ))}
          </div>

          <img
            src={item.img}
            alt={item.title}
            className="mx-auto mt-6 object-contain"
          />
        </div>
      ))}
    </div>
  );
};

export default Button;
