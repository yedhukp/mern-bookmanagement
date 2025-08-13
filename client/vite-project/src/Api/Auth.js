const BASE_URL = "http://localhost:5000"

export const registrUser = async (userData) =>{
    const res = await fetch(`${BASE_URL}/register`,{
        method: "POST",
        headers: {"Content-type":"application/json"},
        body: JSON.stringify(userData)
    })
console.log("hello");


    //check if response is ok
    if(!res.ok){
        throw new Error(`Server respond with ${res.status}`);
    }

    const data = await res.json()
    console.log("Respond from server:",data);
    return data
}

export const loginUser = async (credentials)=>{
    const res = await fetch(`${BASE_URL}/login`,{
        method: "POST",
        headers: {"Content-type": "application/json"},
        credentials : "include",//importent for cookie
        body: JSON.stringify(credentials)
    })
    return res.json()
}