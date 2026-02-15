import { useState } from 'react'
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'
import axios from"axios"
import * as XLSX from "xlsx";


function App() {
 const[msg,setmsg]=useState("")
 const[status,setstatus]=useState(false)
 const[emailList,setEmailList]=useState([])

 function handelmsg(evt){
     setmsg(evt.target.value)
 }
 function handelfile(event){
      const file=event.target.files[0]
     const reader=new FileReader()
     reader.onload=function(event){
        const data=event.target.result
        const workbook=XLSX.read(data,{type:'binary'})
        const sheetName=workbook.SheetNames[0]
        const worksheet=workbook.Sheets[sheetName]
        const emailList=XLSX.utils.sheet_to_json(worksheet,{header:'A'})
        const totalemail=emailList.map(function(item){return item.A})
        setEmailList(totalemail)
        
       
     }

     reader.readAsBinaryString(file);
 }
 function send(){
  setstatus(true)
      axios.post("http://localhost:5000/sendmail",{msg:msg,emailList:emailList}).then(function(data){
        if(data.data==true){
           alert("Email send successfully")
           setstatus(false)
        }
        else{
          alert("Failed")
        }
      })
 }

  return (
    <div>
        <div className='bg-blue-950 text-white text-center'>
            <h1 className='text-2xl font-medium px-5 py-3'>BULKMAIL</h1>
        </div>
           <div className='bg-blue-800 text-white text-center'>
            <h1 className=' font-medium px-5 py-3'>We can help your bussiness with sending multiple emails at once</h1>
        </div>
         <div className='bg-blue-600 text-white text-center'>
            <h1 className=' font-medium px-5 py-3'>Drage and Drop</h1>
        </div>
        
        <div className='bg-blue-400 flex flex-col items-center text-black px-5 py-3 '>
          <textarea onChange={handelmsg} value={msg} className='w-[80%] h-52 py-7 px-4 outline-none border-black rounded-2xl mt-20' placeholder='Enter the email text...' name="" id=""></textarea>
          
          <div>
            <input onChange={handelfile} type="file" name="" id="" className='border-4 border-dashed py-4 px-7 mt-5 mb-5' />
          </div>
          <p>TOTAL EMAILS IN THE FILES:{emailList.length}</p>
          <button onClick={send} className='py-2 px-4 mt-2 rounded-lg bg-black text-white w-fit'>{status ? "sending..":"send"}</button>
         </div>
          <div className='bg-blue-300 text-white text-center p-8'>
         
        </div>
          <div className='bg-blue-200 text-white text-center p-8'>
           
        </div>
        
      
      
    </div>
  )
}

export default App
