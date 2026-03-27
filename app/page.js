import { homePageQuery } from "@/sanity/lib/queries";
import { client } from "@/sanity/lib/sanity";
import HeroSection from "@/components/home/HeroSection";
import TestimonialsSection from "@/components/home/TestimonialsSection";
import ServicesSection from "@/components/home/ServicesSection";
import PortfolioSection from "@/components/home/PortfolioSection";
import BlogSection from "@/components/home/BlogSection";


export default async function Home() {
  const data = await client.fetch(homePageQuery)

  const { pageSettings, services, portfolio, testimonials, blogs } = data
  const home = pageSettings?.homePage

  // console.log('Home Page Data:', home) // Debugging log to check fetched data
  return (
    <main className="pt-16">
      <HeroSection hero={home} />
      <PortfolioSection portfolio={portfolio} />
      <ServicesSection services={services} />
      <TestimonialsSection testimonials={testimonials} />
      <BlogSection blogs={blogs} />
    </main>
  );
}
