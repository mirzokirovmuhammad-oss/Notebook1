import { useState } from "react";
import axios from "axios";
import './Input.css'

function Inputs({ setReload }) {
    const [product, setProduct] = useState({
        url: "",
        name: " ",
        inch: "",
        memory: "",
        ssd: "",
        gpu: "",
        cycle: "",
        price: "",
    });

    function handleChange(e) {
        setProduct({
            ...product,
            [e.target.name]: e.target.value,
        });
    }

    async function handleSubmit(e) {
        e.preventDefault();

        try {
            const response = await axios.post(
                "http://localhost:4000/users",
                product,
            );

            console.log("Product added:", response.data);

            setProduct({
                url: "",
                name: "",
                inch: "",
                memory: "",
                ssd: "",
                gpu: "",
                cycle: "",
                price: "",
            });

            setReload(prev => !prev);
        } catch (error) {
            console.error("Error:", error);
        }
    }

    return (
        <form onSubmit={handleSubmit} className="input_card">
            <div className="inp__box">
                <input
                    name="url"
                    value={product.url}
                    onChange={handleChange}
                    placeholder="Url"
                />

                <input
                    name="name"
                    value={product.name}
                    onChange={handleChange}
                    placeholder="Name"
                />

                <input
                    name="inch"
                    value={product.inch}
                    onChange={handleChange}
                    placeholder="Inch"
                />

                <input
                    name="memory"
                    value={product.memory}
                    onChange={handleChange}
                    placeholder="Memory"
                />
            </div>


            <div  className="inp__box2">
                <input
                    name="ssd"
                    value={product.ssd}
                    onChange={handleChange}
                    placeholder="Ssd"
                />

                <input
                    name="gpu"
                    value={product.gpu}
                    onChange={handleChange}
                    placeholder="Gpu"
                />

                <input
                    name="cycle"
                    value={product.cycle}
                    onChange={handleChange}
                    placeholder="Cycle"
                />

                <input
                    name="price"
                    value={product.price}
                    onChange={handleChange}
                    placeholder="Price"
                />
            </div>



            <button className="btn" type="submit">Add product</button>
        </form>
    );
}

export default Inputs;