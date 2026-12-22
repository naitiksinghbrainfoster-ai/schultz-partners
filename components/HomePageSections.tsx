import Header from "./sections/Header";
import HeroSection from "./sections/HeroSection";
import HomeServicesOverviewSection from "./sections/HomeServicesOverviewSection";
import HomeJobPostsSection from "./sections/HomeJobPostsSection";
import SharpestWorkSection from "./sections/SharpestWorkSection";
import BusinessConsultingSection from "./sections/BusinessConsultingSection";
import RecruitmentSection from "./sections/RecruitmentSection";
import HomeCareerServicesSection from "./sections/HomeCareerServicesSection";
import StatsSection from "./sections/StatsSection";
import ReferencesSection from "./sections/ReferencesSection";
import GoogleReviewsSection from "./sections/GoogleReviewsSection";
import EditorialValuesSection from "./sections/EditorialValuesSection";
import ContactSection from "./sections/ContactSection";
import HomeOfficeLocationsSection from "./sections/HomeOfficeLocationsSection";
import HomePartnerContactSection from "./sections/HomePartnerContactSection";
import Footer from "./sections/Footer";
import type { JobPost } from "@/lib/job-listings";

export default function HomePageSections({
  content,
  jobPosts,
}: {
  content: Record<string, string>;
  jobPosts: JobPost[];
}) {
  return (
    <>
      <Header content={content} />
      <HeroSection content={content} />
      <HomeServicesOverviewSection content={content} />
      <RecruitmentSection content={content} />
      <HomeCareerServicesSection />
      <BusinessConsultingSection content={content} />
      <SharpestWorkSection content={content} />
      <ReferencesSection content={content} />
      <EditorialValuesSection content={content} />
      <GoogleReviewsSection />
      <HomeJobPostsSection jobs={jobPosts} />
      <HomePartnerContactSection />
      <HomeOfficeLocationsSection />
      <StatsSection />
      <ContactSection content={content} />
      <Footer content={content} isHomepage />
    </>
  );
}
