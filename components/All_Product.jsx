import React, { useContext } from 'react'
import DataContext from './../context/DataContext';
import Product from './Product'
import VideoPlayer from './VideoPlayer';
import TrendingSlider from './TrendingSlider';
// import vid from './vid.mp4';


const All_Product = () => {
  const {products} = useContext(DataContext)
  return (
    <>
    <VideoPlayer src="https://www.shutterstock.com/shutterstock/videos/3539830055/preview/stock-footage-men-s-clothing-and-t-shirts-for-shopping-and-sales.webm" />

     <Product items= {products}/>
     <TrendingSlider/>
    </>
  )
}

export default All_Product;
