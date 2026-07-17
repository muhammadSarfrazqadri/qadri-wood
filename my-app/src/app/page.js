import Image from "next/image";
import HeroSlider from "../../components/Hero";
import Categories from "../../components/Categories";
import FeaturedProducts from "../../components/FeaturedProducts";
import TrendingProducts from "../../components/TrendingProducts";
import CustomFurnitureBanner from "../../components/CustomFurnitureBanner";
import FeaturesAndReviews from "../../components/FeaturesAndReviews";

export default function Home() {
  return (
    <>
   <HeroSlider />
    <Categories />
    <FeaturedProducts />
    <TrendingProducts />
    <CustomFurnitureBanner />
    <FeaturesAndReviews />
    </>
  );
}
