import React, { useState } from "react";

const Cards = ({ id, name, info, image, price, removeTour }) => {
    const [readMore, setReadMore] = useState(false);

    return (
        <div
            className="card"
            style={{
                width: "22rem",
                margin: "1rem",
                borderRadius: "15px",
                overflow: "hidden",
                boxShadow: "0 6px 15px rgba(0,0,0,0.1)",
                transition: "transform 0.3s, box-shadow 0.3s",
                cursor: "pointer",
            }}
            onMouseEnter={(e) => {
                e.currentTarget.style.transform = "scale(1.03)";
                e.currentTarget.style.boxShadow = "0 10px 25px rgba(0,0,0,0.2)";
            }}
            onMouseLeave={(e) => {
                e.currentTarget.style.transform = "scale(1)";
                e.currentTarget.style.boxShadow = "0 6px 15px rgba(0,0,0,0.1)";
            }}
        >
            <img
                src={image}
                alt={name}
                style={{ width: "100%", height: "200px", objectFit: "cover" }}
            />
            <div style={{ padding: "1rem" }}>
                <h5 style={{ fontWeight: "600", marginBottom: "0.5rem" }}>{name}</h5>
                <h6 style={{ color: "#555", marginBottom: "1rem" }}>₹ {price}</h6>
                <p style={{ color: "#333", lineHeight: "1.5rem", fontSize: "0.95rem" }}>
                    {readMore ? info : `${info.substring(0, 100)}...`}
                    <span
                        onClick={() => setReadMore(!readMore)}
                        style={{
                            color: "#0d6efd",
                            cursor: "pointer",
                            marginLeft: "5px",
                            fontWeight: "500",
                        }}
                    >
                        {readMore ? " Show Less" : " Read More"}
                    </span>
                </p>
                <button
                    onClick={() => removeTour(id)}
                    style={{
                        backgroundColor: "#ff4d4f",
                        color: "#fff",
                        border: "none",
                        padding: "0.5rem 1rem",
                        borderRadius: "8px",
                        cursor: "pointer",
                        marginTop: "0.5rem",
                        transition: "background-color 0.3s",
                    }}
                    onMouseEnter={(e) => (e.currentTarget.style.backgroundColor = "#ff7875")}
                    onMouseLeave={(e) => (e.currentTarget.style.backgroundColor = "#ff4d4f")}
                >
                    Delete
                </button>
            </div>
        </div>
    );
};

export default Cards;
