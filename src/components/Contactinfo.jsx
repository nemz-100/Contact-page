

export default function Contactinfo() {
  return (
    <div className="text-white space-y-8">
      <div>
        <h1 className=" flex justify-center text-4xl font-bold mb-2">Contact Us</h1>
        <p className=" flex justify-center text-xl">Katy Fard</p>
      </div>

      <div className="space-y-4">
        <div className="flex gap-4">
          <span className=" font-semibold w-32 text-right">Email Address</span>
          <span>wp@katyfard.com</span>
        </div>
        <div className="flex gap-4">
          <span className="font-semibold w-32 text-right">Phone Number</span>
          <span>+0987654321</span>
        </div>
        <div className="flex gap-4">
          <span className="font-semibold w-32 text-right">Address</span>
          <span>Georgia, Batumi </span>
        </div>
      </div>


      <div className="pt-10">
        <div className="w-64 h-32 bg-gray-300 rounded-2xl overflow-hidden border-4 border-white shadow-lg">
          
        </div>
      </div>
    </div>
  )
}
