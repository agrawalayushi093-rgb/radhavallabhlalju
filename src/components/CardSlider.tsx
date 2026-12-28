import {Children,useState,type ReactNode} from 'react';
import {ChevronLeft,ChevronRight} from 'lucide-react';
import {Swiper,SwiperSlide} from 'swiper/react';
import {A11y,Autoplay,Pagination} from 'swiper/modules';
import type {Swiper as SwiperType} from 'swiper';
import 'swiper/css';
import 'swiper/css/pagination';
import {useLang} from './Language';

export function CardSlider({children,label,delay=5500,desktopSlides=4,className='',loop=false}:{children:ReactNode;label:string;delay?:number;desktopSlides?:number;className?:string;loop?:boolean}){
  const {tr}=useLang();
  const [swiper,setSwiper]=useState<SwiperType>();
  const items=Children.toArray(children);

  return <div className={`card-slider ${className}`} role="region" aria-roledescription="carousel" aria-label={label}>
    <button type="button" className="slider-side-btn prev" aria-label={tr('पिछला कार्ड','Previous slide')} onClick={()=>swiper?.slidePrev()}><ChevronLeft size={22}/></button>
    <Swiper
      onSwiper={setSwiper}
      modules={[A11y,Autoplay,Pagination]}
      spaceBetween={14}
      slidesPerView={1.12}
      grabCursor
      loop={loop}
      rewind={!loop}
      watchOverflow
      autoplay={{delay,disableOnInteraction:false,pauseOnMouseEnter:true}}
      pagination={{clickable:true}}
      breakpoints={{
        640:{slidesPerView:2,spaceBetween:16},
        960:{slidesPerView:desktopSlides>=3?3:2,spaceBetween:18},
        1200:{slidesPerView:desktopSlides,spaceBetween:desktopSlides>=5?18:22},
      }}
    >
      {items.map((child,i)=><SwiperSlide key={i}>{child}</SwiperSlide>)}
    </Swiper>
    <button type="button" className="slider-side-btn next" aria-label={tr('अगला कार्ड','Next slide')} onClick={()=>swiper?.slideNext()}><ChevronRight size={22}/></button>
  </div>;
}
