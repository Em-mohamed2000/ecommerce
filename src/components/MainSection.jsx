import person from '../assets/person.svg';
import vector from '../assets/vector.png';
import versage from '../assets/versage.svg'
import zara from '../assets/zara.svg';
import prada from '../assets/prada.svg'
import gucci from '../assets/gucci.svg';
import calvin from '../assets/calvin.svg';
export default function MainSection() {
  return (
    <div>
      <div className='w-full lg:h-[655px] bg-[#F0F0F0] flex items-center justify-center'>
     <div className='container w-[1240px] h-full flex flex-col lg:flex-row items-center justify-center gap-10'>
      <div className='flex flex-col gap-4 justify-start '>
        <div>
        <p className='  lg:max-w-[585px] text-[53px]  lg:text-[62px] pl-5 lg:pl-0 font-black uppercase font-Inter leading-16'>
          FIND CLOTHES THAT MATCHES YOUR STYLE
        </p>
        </div>
        <div className='flex flex-row items-center justify-between'>
        <p className='text-[16px] max-w-[500px] lg:max-w-[550px] pl-5 lg:pl-0'>Browse through our diverse range of meticulously crafted garments, designed
           to bring out your individuality and cater to your sense of style.</p>
            
           </div>
           <div className='flex items-center justify-center lg:justify-start'>
           <button className=' w-[450px] lg:w-[210px] h-[52px] bg-black text-white rounded-[62px] cursor-pointer
            hover:bg-white hover:text-black font-[500px]
           ransition duration-900 ease-in-out '>Shop Now</button>
           </div>
              <div className='flex flex-row flex-wrap lg:justify-between justify-center ml-[10px] lg:ml-0 items-center lg:w-[596px]'>
        <div className='border-r-1 border-border pr-10'>
          <p className='text-[40px] font-bold text-gray'>200+</p>
          <p  className='text-secend text-normal'>International Brands</p>
        </div>
          <div className='lg:border-r-1 border-border pr-10 ml-6 lg:ml-0'>
          <p className='text-[40px] font-bold'>2,000+</p>
          <p  className='text-secend text-normal'>High-Quality Products</p>
        </div>
        <div>
           <p className='text-[40px] font-bold'>30,000+</p>
           <p  className='text-secend text-normal'>Happy Customers</p>
        </div>
      </div>
      </div>


      <div className='h-full lg:w-full flex flex-row items-start   relative'>
        <img className=' h-[56px] w-[56px] object-contain absolute top-70 left-20 ' src={vector}  />
        <img className=' h-[655px] w-[524px] object-cover ' src={person} />
           <img className=' h-25 w-25 object-contain absolute top-[70px] right-[40px]  ' src={vector} />
      </div>


     </div>
      </div>
      <div className='w-full h-[122px] bg-black flex items-center justify-center'>
        <div className='container w-[1240px] h-full flex flex-wrap lg:flex-nowrap flex-row items-center py-3 justify-center  gap-3 lg:justify-between'>
            <img  src={versage} />
            <img  src={zara} />
             <img  src={gucci} />
              <img  src={prada} />
               <img  src={calvin} />

        </div>
      </div>
    </div>
  )
}
