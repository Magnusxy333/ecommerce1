import { motion } from "framer-motion"
import { SlideRight } from '../../utilities/animation';
import { SlideTop } from '../../utilities/animation';
import Slider from "react-slick";
import blader from '../../../public/images/banners/blader.png';
import toster from '../../../public/images/banners/liquidificador03_1.png';
import '../../index.css'

  const HeroSlide = [
  {
    id: 1,
    img: blader,
    subtitle: "super blader",
    title: "Hyper performance",
    title2: "multiple functions",
    description:
    "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Odit magnam o,labore corporis dolorem. Similique?"
  },
  {
    id: 2,
    img: toster,
    subtitle: "super blader",
    title: "Hyper performance",
    title2: "multiple functions",
    description:
    "Lorem ipsum, dolor sit amet consectetur adipisicing elit. Odit magnam o,labore corporis dolorem. Similique?"
  }
]

export function Hero() {

  var settings = {
    dots: false,
    arrows: false,
    infinite: true,
    speed: 800,
    slidesToShow: 1,
    // autoplay:true,
    slidesToScroll: 1,
    autoplaySpeed: 4000,
    cssEase: "ease-in-out",
    pauseOnHover: false,
    pauseOnFocus: true,
  };

  return(
    
      <>
      <div className="container">
        <div className="overflow-hidden rounded-3xl min-h-[550px]
        sm:min-h-[650px] hero-bg-color">
          <div className="container pb-8 sm:pb-0">
            {/* Hero section */}
              <Slider {...settings}>
                {
                  HeroSlide.map((data) => (
                    <div key={data.id}>
                      <div className="grid grid-cols-1 sm:grid-cols-2">
                        {/* Text content section */}
                          <div className="flex flex-col justify-center
                          gap-4 sm:pl-3 pt-12 sm:pt-0 text-center
                          sm:text-left order-2 sm:order-1 relative z-10">

                            <motion.h1
                            variants={SlideRight(0.2)}
                            initial="hidden"
                            animate="visible"
                            className="text-2xl sm:text-6xl
                            lg:text-2xl font-bold">
                              {data.subtitle}
                            </motion.h1>
                            <motion.h1
                            variants={SlideRight(0.4)}
                            initial="hidden"
                            animate="visible" 
                            className="text-5xl sm:text-6xl
                            lg:text-7xl font-bold">
                              {data.title}
                            </motion.h1>
                            <motion.h1
                            variants={SlideRight(0.6)}
                            initial="hidden"
                            animate="visible" 
                            className="text-5xl uppercase text-white
                            sm:text-[80px] md:text-[100px] xl:text-[130px] font-bold" >
                              {data.title2}
                            </motion.h1>
                            <div
                            >
                              <motion.button 
                              variants={SlideTop(0.05)}
                              initial="hidden"
                              animate="visible" 
                              className="text-3xl cursor-pointer hover:scale-105
                              duration-300 py-4 px-12 rounded-full
                              relative z-10 bg-red-800">
                                See item
                              </motion.button>

                              <motion.button
                              variants={SlideTop(0.1)}
                              initial="hidden"
                              animate="visible" 
                              className="text-3xl cursor-pointer hover:scale-105
                              duration-300 py-4 px-12 rounded-full
                              relative z-10 bg-red-800 mb-7 ml-8">
                                Similar products
                              </motion.button>
                            </div>
                          </div>
                          {/* Img section */}
                          <div className="order-1 sm:order-2">
                            <div>
                              <motion.img 
                                initial={{ opacity: 0, x: 200 }}
                                animate={{ opacity: 1, x: 0 }} 
                                transition={{ type: "spreing", stiffness: 100, delay: 0.2 }}
                                src={data.img} 
                                alt="" 
                                className="w-[300px] h-[300px] sm:h-[450px]
                                sm:scale-105 lg:scale-100 object contain
                                mx-auto drop-shadow-[-8px_4px_6px rgba(0,0,0,.4)] relative z-40"
                              />
                            </div>
                          </div>
                      </div>                    
                    </div>
                  ))}
              </Slider>
          </div>
        </div>
      </div>

      </>
  )
}