import { useState } from "react";

const Home = () => {
    const [data,setdata] = useState(0)
  return (
    <>
      <div>{data}</div>
      <button onClick={()=>setdata(data+1)} className="bg-blue-500 px-5 py-2 rounded-3xl mx-auto">click me </button>
     
    </>
  );
};

export default Home;
