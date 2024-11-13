import axios from "@crema/services/axios";
import { useState } from "react";

const FormInput = () => {
    const [userId, setUserId] = useState("");
    const [title, setTitle] = useState("");
    const [body, setBody] = useState("");

    const handleSubmit = async () => {
        const formData = {
            userId: Number(userId),
            title,
            body

        };
        console.log(formData , "gdgdgdg")

        try {
            const response = await axios.post(
                "https://jsonplaceholder.typicode.com/posts",
                formData
            );
            console.log("Response Data:", response.data);
        } catch (error) {
            console.error("Error posting data:", error);
        }
        {console.log( " form data ### " , body , title)}
    };

    return (
        <div>
           
            <div  className="text-4xl text-green-800 font-bold text-center ">
                Simple Form: (for API data post request)
            </div>
            <div style={{
                gap: '10px',
                textAlign: 'center',
                alignItems: 'center',
                display: 'flex',
                flexDirection: 'column',
                justifyContent: 'center',
                marginTop: '30px'
            }}>
                <label>User iD</label>
                <input
                    type="number"
                    placeholder="Enter User ID"
                    // value={userId}
                    onChange={(e) => setUserId(e.target.value)}
                />
                <label>Title</label>
                <input
                    type="text"
                    placeholder="Enter Title"
                    // value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    
                />
                <label>Body</label>
                <textarea
                    placeholder="Enter Body"
                    // value={body}
                    onChange={(e) => setBody(e.target.value)}
                />
                <button onClick={handleSubmit}>Submit</button>
            </div>
        </div>
    );
};

export default FormInput;
