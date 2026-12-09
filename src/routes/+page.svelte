<script lang="ts">
  import Navbar from "$lib/components/Navbar.svelte";
  import Hero from "$lib/components/Hero.svelte";
  import AboutSection from "$lib/components/AboutSection.svelte";
  import ExperienceSection from "$lib/components/ExperienceSection.svelte";
  import ProjectsSection from "$lib/components/ProjectsSection.svelte";
  import CertificationsSection from "$lib/components/CertificationsSection.svelte";
  import ContactSection from "$lib/components/ContactSection.svelte";
  import Footer from "$lib/components/Footer.svelte";
</script>

<Navbar />
<main>
  <Hero />
  <AboutSection />
  <ExperienceSection />
  <ProjectsSection />
  <CertificationsSection />
  <ContactSection />
</main>
<Footer />
