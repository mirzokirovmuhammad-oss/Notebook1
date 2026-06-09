import { useEffect, useState } from "react"
import { Link } from "react-router-dom"
import axios from "axios"
import { toast } from "react-toastify"
import 'react-toastify/dist/ReactToastify.css'
import './Home1.css'

function Home1({ reload }) {
    const [users, setUsers] = useState([])
    const url = 'http://localhost:4000/users'


    const fetchData = async () => {
        try {
            const { data } = await axios.get(url)
            setUsers(data)
        } catch (err) {
            toast.error(err.message)
        }
    }

    useEffect(() => {
        fetchData()
    }, [reload])

    
    const handleEditPrompt = async (user) => {

        const newName = prompt("Yangi nomni kiriting:", user.name)
        if (newName === null) return 

        const newPrice = prompt("Yangi narxni kiriting:", user.price)
        if (newPrice === null) return

        const newMemory = prompt("Yangi xotirani kiriting:", user.memory)
        if (newMemory === null) return

        const newSsd = prompt("Yangi SSD hajmini kiriting (GB):", user.ssd)
        if (newSsd === null) return

      
        const updatedUser = {
            ...user,         
            name: newName,   
            price: newPrice,
            memory: newMemory,
            ssd: newSsd
        }

        try {
            await axios.put(`${url}/${user.id}`, updatedUser)
            toast.success("Ma'lumotlar muvaffaqiyatli o'zgartirildi!")
            fetchData() 
        } catch (err) {
            toast.error("Xatolik yuz berdi: " + err.message)
        }
    }

    const handleDelete = async (id) =>{
        const tasdiqlash = confirm("Haqiqattan ham ushbu ma'lumotni ochirmoqchimisiz?")

        if (tasdiqlash) {
            try{
                await axios.delete(`${url}/${id}`)
                toast.success("Ma'lumotni muvaffaqiyatli ochirildi!")
                fetchData()
            }catch(err){
                toast.error("Ochirishda hatolik: + err.message")
            }
        }
    }

    return (
        <>
            <div className="konteyner">
                <div className="setka">
                    {users.map((user) => (
                        <div key={user.id} className="ota box">
                            <img loading="lazy" src={user.avatar} alt={user.name} className="noutbuk-rasm" />

                            <div className="info">
                                <h2 style={{ color: 'white' }}>{user.name}</h2>
                                <img src={user.url} alt="" />
                                <p>Ekran: {user.inch} dynamic</p>
                                <p>Xotira: {user.memory}</p>
                                <p>SSD: {user.ssd} GB</p>
                                <p>GPU: {user.gpu}</p>
                                <p>Sikl: {user.cycle}</p>
                                <h2 style={{ color: 'red' }}>Narx: {user.price}</h2>

                               
                                <button 
                                    onClick={() => handleEditPrompt(user)}
                                    style={{ padding: '5px 15px', marginTop: '10px', cursor: 'pointer', width:'100px', height:'30px', backgroundColor:'blue', color:'white', border:'none', borderRadius:'5px' }}
                                >
                                    Edit
                                </button>

                                <button
                                
                                onClick={() => handleDelete(user.id)}
                                 style={{ padding: '5px 15px', marginTop: '10px', cursor: 'pointer', width:'100px', height:'30px', backgroundColor:'blue', color:'white', border:'none', borderRadius:'5px', marginLeft:'30px' }}
                                >
                                    Delete
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            </div>
        </>
    )
}

export default Home1